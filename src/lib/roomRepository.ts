import { createClient } from '@supabase/supabase-js';
import { decks, getDeck } from '../data/decks';
import type { Player, Room, RoomStatus, Submission } from '../types';
import { generateRoomCode } from './roomCode';
import { scoreTimeline } from './scoring';

type RoomRecord = {
  id: string;
  code: string;
  deck_id: string;
  status: RoomStatus;
  created_at: string;
  started_at?: string | null;
  revealed_at?: string | null;
};

type PlayerRecord = {
  id: string;
  room_id: string;
  display_name: string;
  joined_at: string;
  is_active: boolean;
};

type SubmissionRecord = {
  id: string;
  room_id: string;
  player_id: string;
  ordered_event_ids: string[];
  submitted_at: string;
  score: Submission['score'];
};

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;
const storageKey = 'chrono-cards-rooms';
const channelName = 'chrono-cards-local';

export type CreateRoomInput = {
  deckId: string;
};

export type JoinRoomInput = {
  roomCode: string;
  displayName: string;
};

export type SubmitTimelineInput = {
  roomCode: string;
  playerId: string;
  orderedEventIds: string[];
};

export type RoomRepository = {
  createRoom(input: CreateRoomInput): Promise<Room>;
  getRoom(roomCode: string): Promise<Room | null>;
  joinRoom(input: JoinRoomInput): Promise<{ room: Room; player: Player }>;
  startRound(roomCode: string): Promise<Room>;
  revealRoom(roomCode: string): Promise<Room>;
  submitTimeline(input: SubmitTimelineInput): Promise<Room>;
  subscribeToRoom(roomCode: string, onChange: (room: Room | null) => void): () => void;
};

function mapRoom(record: RoomRecord, players: PlayerRecord[], submissions: SubmissionRecord[]): Room {
  return {
    id: record.id,
    code: record.code,
    deckId: record.deck_id,
    status: record.status,
    createdAt: record.created_at,
    startedAt: record.started_at ?? undefined,
    revealedAt: record.revealed_at ?? undefined,
    players: players.map((player) => ({
      id: player.id,
      roomId: player.room_id,
      displayName: player.display_name,
      joinedAt: player.joined_at,
      isActive: player.is_active,
    })),
    submissions: submissions.map((submission) => ({
      id: submission.id,
      roomId: submission.room_id,
      playerId: submission.player_id,
      orderedEventIds: submission.ordered_event_ids,
      submittedAt: submission.submitted_at,
      score: submission.score,
    })),
  };
}

async function fetchSupabaseRoom(roomCode: string): Promise<Room | null> {
  if (!supabase) return null;
  const code = roomCode.toUpperCase();
  const { data: room, error: roomError } = await supabase.from('rooms').select('*').eq('code', code).maybeSingle();
  if (roomError) throw roomError;
  if (!room) return null;

  const [{ data: players, error: playersError }, { data: submissions, error: submissionsError }] = await Promise.all([
    supabase.from('players').select('*').eq('room_id', room.id).order('joined_at'),
    supabase.from('submissions').select('*').eq('room_id', room.id).order('submitted_at'),
  ]);
  if (playersError) throw playersError;
  if (submissionsError) throw submissionsError;

  return mapRoom(room as RoomRecord, (players ?? []) as PlayerRecord[], (submissions ?? []) as SubmissionRecord[]);
}

function readLocalRooms(): Room[] {
  const raw = localStorage.getItem(storageKey);
  return raw ? (JSON.parse(raw) as Room[]) : [];
}

function writeLocalRooms(rooms: Room[]): void {
  localStorage.setItem(storageKey, JSON.stringify(rooms));
  window.dispatchEvent(new CustomEvent(channelName));
}

function upsertLocalRoom(room: Room): Room {
  const rooms = readLocalRooms();
  const index = rooms.findIndex((candidate) => candidate.id === room.id);
  if (index >= 0) rooms[index] = room;
  else rooms.push(room);
  writeLocalRooms(rooms);
  return room;
}

function createId(prefix: string): string {
  return `${prefix}_${crypto.randomUUID()}`;
}

export const roomRepository: RoomRepository = {
  async createRoom({ deckId }) {
    const deck = getDeck(deckId);
    const now = new Date().toISOString();
    const code = generateRoomCode();

    if (supabase) {
      const { data, error } = await supabase
        .from('rooms')
        .insert({ code, deck_id: deck.id, status: 'waiting', created_at: now })
        .select('*')
        .single();
      if (error) throw error;
      return mapRoom(data as RoomRecord, [], []);
    }

    return upsertLocalRoom({
      id: createId('room'),
      code,
      deckId: deck.id,
      status: 'waiting',
      createdAt: now,
      players: [],
      submissions: [],
    });
  },

  async getRoom(roomCode) {
    if (supabase) return fetchSupabaseRoom(roomCode);
    return readLocalRooms().find((room) => room.code === roomCode.toUpperCase()) ?? null;
  },

  async joinRoom({ roomCode, displayName }) {
    const cleanName = displayName.trim().slice(0, 32);
    if (!cleanName) throw new Error('Enter a display name.');

    if (supabase) {
      const room = await fetchSupabaseRoom(roomCode);
      if (!room) throw new Error('Room not found.');
      const { data, error } = await supabase
        .from('players')
        .insert({
          room_id: room.id,
          display_name: cleanName,
          joined_at: new Date().toISOString(),
          is_active: true,
        })
        .select('*')
        .single();
      if (error) throw error;
      const nextRoom = await fetchSupabaseRoom(roomCode);
      return { room: nextRoom ?? room, player: {
        id: data.id,
        roomId: data.room_id,
        displayName: data.display_name,
        joinedAt: data.joined_at,
        isActive: data.is_active,
      } };
    }

    const room = await this.getRoom(roomCode);
    if (!room) throw new Error('Room not found.');
    const player: Player = {
      id: createId('player'),
      roomId: room.id,
      displayName: cleanName,
      joinedAt: new Date().toISOString(),
      isActive: true,
    };
    const nextRoom = upsertLocalRoom({ ...room, players: [...room.players, player] });
    return { room: nextRoom, player };
  },

  async startRound(roomCode) {
    if (supabase) {
      const room = await fetchSupabaseRoom(roomCode);
      if (!room) throw new Error('Room not found.');
      const { error } = await supabase
        .from('rooms')
        .update({ status: 'arranging', started_at: new Date().toISOString() })
        .eq('id', room.id);
      if (error) throw error;
      return (await fetchSupabaseRoom(roomCode)) ?? room;
    }
    const room = await this.getRoom(roomCode);
    if (!room) throw new Error('Room not found.');
    return upsertLocalRoom({ ...room, status: 'arranging', startedAt: new Date().toISOString() });
  },

  async revealRoom(roomCode) {
    if (supabase) {
      const room = await fetchSupabaseRoom(roomCode);
      if (!room) throw new Error('Room not found.');
      const { error } = await supabase
        .from('rooms')
        .update({ status: 'revealed', revealed_at: new Date().toISOString() })
        .eq('id', room.id);
      if (error) throw error;
      return (await fetchSupabaseRoom(roomCode)) ?? room;
    }
    const room = await this.getRoom(roomCode);
    if (!room) throw new Error('Room not found.');
    return upsertLocalRoom({ ...room, status: 'revealed', revealedAt: new Date().toISOString() });
  },

  async submitTimeline({ roomCode, playerId, orderedEventIds }) {
    const room = await this.getRoom(roomCode);
    if (!room) throw new Error('Room not found.');
    const deck = decks.find((candidate) => candidate.id === room.deckId) ?? decks[0];
    const score = scoreTimeline(deck.events, orderedEventIds);

    if (supabase) {
      const { error } = await supabase.from('submissions').upsert({
        room_id: room.id,
        player_id: playerId,
        ordered_event_ids: orderedEventIds,
        submitted_at: new Date().toISOString(),
        score,
      }, { onConflict: 'room_id,player_id' });
      if (error) throw error;
      return (await fetchSupabaseRoom(roomCode)) ?? room;
    }

    const submission: Submission = {
      id: createId('submission'),
      roomId: room.id,
      playerId,
      orderedEventIds,
      submittedAt: new Date().toISOString(),
      score,
    };
    const submissions = room.submissions.filter((candidate) => candidate.playerId !== playerId);
    return upsertLocalRoom({ ...room, submissions: [...submissions, submission] });
  },

  subscribeToRoom(roomCode, onChange) {
    let cancelled = false;
    const emit = () => {
      this.getRoom(roomCode).then((room) => {
        if (!cancelled) onChange(room);
      });
    };

    emit();

    if (supabase) {
      const roomChannel = supabase
        .channel(`room-${roomCode}`)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'rooms' }, emit)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'players' }, emit)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'submissions' }, emit)
        .subscribe();
      return () => {
        cancelled = true;
        void supabase.removeChannel(roomChannel);
      };
    }

    window.addEventListener(channelName, emit);
    window.addEventListener('storage', emit);
    return () => {
      cancelled = true;
      window.removeEventListener(channelName, emit);
      window.removeEventListener('storage', emit);
    };
  },
};
