import { Login, Send } from '@mui/icons-material';
import { Box, Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { SortableTimeline } from '../components/SortableTimeline';
import { StatusBanner } from '../components/StatusBanner';
import { TimelineCard } from '../components/TimelineCard';
import { getDeck } from '../data/decks';
import { useJoinRoom, useRoom, useSubmitTimeline } from '../lib/roomHooks';
import { shuffleItems } from '../lib/reorder';
import { chronologicalEvents } from '../lib/scoring';
import type { Player, TimelineEvent } from '../types';

function storedPlayerKey(roomCode: string) {
  return `chrono-cards-player-${roomCode}`;
}

export function JoinPage() {
  const { roomCode = '' } = useParams();
  const cleanRoomCode = roomCode.toUpperCase();
  const roomQuery = useRoom(cleanRoomCode);
  const room = roomQuery.data;
  const [displayName, setDisplayName] = useState('');
  const [player, setPlayer] = useState<Player | null>(() => {
    const raw = localStorage.getItem(storedPlayerKey(cleanRoomCode));
    return raw ? (JSON.parse(raw) as Player) : null;
  });
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const joinRoom = useJoinRoom();
  const submitTimeline = useSubmitTimeline(cleanRoomCode);
  const deck = getDeck(room?.deckId ?? 'world-history');
  const ownSubmission = room?.submissions.find((submission) => submission.playerId === player?.id);
  const correctEvents = useMemo(() => chronologicalEvents(deck.events), [deck.events]);
  const correctSlotIds = useMemo(() => {
    if (!room || room.status !== 'revealed') return undefined;
    const submitted = ownSubmission?.orderedEventIds ?? events.map((event) => event.id);
    return new Set(submitted.filter((id, index) => id === correctEvents[index]?.id));
  }, [correctEvents, events, ownSubmission, room]);

  const handleJoin = async () => {
    const result = await joinRoom.mutateAsync({ roomCode: cleanRoomCode, displayName });
    setPlayer(result.player);
    localStorage.setItem(storedPlayerKey(cleanRoomCode), JSON.stringify(result.player));
    setEvents(shuffleItems(getDeck(result.room.deckId).events));
  };

  const startArranging = () => {
    setEvents((current) => current.length ? current : shuffleItems(deck.events));
  };

  const handleSubmit = async () => {
    if (!player) return;
    await submitTimeline.mutateAsync({ playerId: player.id, orderedEventIds: events.map((event) => event.id) });
  };

  if (roomQuery.isLoading) {
    return (
      <AppShell>
        <StatusBanner>Loading room {cleanRoomCode}.</StatusBanner>
      </AppShell>
    );
  }

  if (!room) {
    return (
      <AppShell>
        <StatusBanner severity="error">Room {cleanRoomCode} was not found. Check the code on the host screen.</StatusBanner>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <Stack spacing={2}>
        <StatusBanner severity={room.status === 'revealed' ? 'success' : 'info'}>
          Room <strong>{room.code}</strong> is {room.status}. Deck: <strong>{deck.title}</strong>.
        </StatusBanner>

        {!player ? (
          <Card variant="outlined">
            <CardContent>
              <Stack spacing={2} sx={{ maxWidth: 520 }}>
                <Typography variant="h2" sx={{ fontSize: 32 }}>
                  Join the room
                </Typography>
                <TextField label="Display name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} autoComplete="nickname" />
                <Button variant="contained" size="large" onClick={handleJoin} disabled={joinRoom.isPending} startIcon={<Login />}>
                  Join
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ) : (
          <Card variant="outlined">
            <CardContent>
              <Stack spacing={1}>
                <Typography variant="h2" sx={{ fontSize: 30 }}>
                  Hi, {player.displayName}
                </Typography>
                <Typography color="text.secondary">Arrange the cards from earliest to latest. You can drag or use the move buttons.</Typography>
              </Stack>
            </CardContent>
          </Card>
        )}

        {player && events.length === 0 && room.status !== 'revealed' ? (
          <Button variant="contained" size="large" onClick={startArranging}>
            Load timeline cards
          </Button>
        ) : null}

        {player && events.length > 0 && !ownSubmission && room.status !== 'revealed' ? (
          <>
            <SortableTimeline events={events} onChange={setEvents} />
            <Button variant="contained" size="large" onClick={handleSubmit} disabled={submitTimeline.isPending} startIcon={<Send />}>
              Submit timeline
            </Button>
          </>
        ) : null}

        {ownSubmission && room.status !== 'revealed' ? (
          <StatusBanner severity="success">Timeline submitted. Watch the host screen for the reveal.</StatusBanner>
        ) : null}

        {room.status === 'revealed' ? (
          <Box>
            {ownSubmission ? (
              <StatusBanner severity="success">
                Your score: <strong>{ownSubmission.score.points}</strong> points ({ownSubmission.score.percent}% order accuracy).
              </StatusBanner>
            ) : (
              <StatusBanner severity="warning">The room has been revealed. Join the next round from the host screen.</StatusBanner>
            )}
            <Stack spacing={1.5}>
              {correctEvents.map((event, index) => (
                <TimelineCard
                  key={event.id}
                  event={event}
                  index={index}
                  total={correctEvents.length}
                  reveal
                  correctness={correctSlotIds?.has(event.id) ? 'correct' : 'wrong'}
                />
              ))}
            </Stack>
          </Box>
        ) : null}
      </Stack>
    </AppShell>
  );
}
