export type RoomStatus = 'waiting' | 'arranging' | 'revealed';

export type TimelineEvent = {
  id: string;
  title: string;
  year: number;
  month?: number;
  day?: number;
  era: string;
  hint: string;
  sourceLabel?: string;
};

export type Deck = {
  id: string;
  title: string;
  description: string;
  events: TimelineEvent[];
};

export type Player = {
  id: string;
  roomId: string;
  displayName: string;
  joinedAt: string;
  isActive: boolean;
};

export type Submission = {
  id: string;
  roomId: string;
  playerId: string;
  orderedEventIds: string[];
  submittedAt: string;
  score: ScoreResult;
};

export type Room = {
  id: string;
  code: string;
  deckId: string;
  status: RoomStatus;
  createdAt: string;
  startedAt?: string;
  revealedAt?: string;
  players: Player[];
  submissions: Submission[];
};

export type ScoreResult = {
  correctPairs: number;
  totalPairs: number;
  percent: number;
  points: number;
};
