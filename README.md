# Chrono Cards

Chrono Cards is a mobile-accessible timeline game for rooms, classrooms, and workshops. A host creates a room, players join from their phones, everyone arranges the same historical event cards from earliest to latest, and the host reveals the correct timeline and scores.

## Stack

- React + TypeScript + Vite
- Material UI
- Supabase for hosted rooms and realtime updates
- TanStack Query for room state
- dnd-kit plus explicit move buttons for accessible timeline ordering
- Vitest, React Testing Library, Playwright, and axe checks

## Setup

```bash
npm install
npm run dev
```

The app works locally without Supabase credentials by using local storage. To use hosted realtime rooms, create a Supabase project, run `supabase/schema.sql`, and add:

```bash
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

## Scripts

```bash
npm run dev       # local development
npm run build     # type-check and production build
npm run test      # unit/component tests
npm run test:e2e  # Playwright tests against the production preview
npm run lint      # lint TypeScript and React code
```

## Deployment

Deploy to Vercel as a Vite app. Add the Supabase environment variables in Vercel project settings before deploying hosted multiplayer rooms.

## Gameplay

1. Host opens `/host`, chooses a deck, and creates a room.
2. Players join with the room URL or room code on mobile.
3. Players arrange cards privately and submit.
4. Host sees live submission progress and reveals the correct timeline.
5. Scores use pairwise order accuracy, so partially correct timelines receive partial credit.
