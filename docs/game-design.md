# Chrono Cards Game Design

## V1 Flow

Chrono Cards is a hosted timeline game. The host creates a room and shares a room code or URL. Each player joins on mobile with a display name, arranges the same set of event cards privately, submits their timeline, and waits for the host reveal.

## Round States

- `waiting`: room exists and players can join.
- `arranging`: host has started the round and players arrange cards.
- `revealed`: host has revealed scores and the correct timeline.

## Scoring

Scoring uses pairwise order accuracy. For every pair of submitted events, the score checks whether the earlier card appears before the later card. This makes scoring fairer than exact-slot scoring because one misplaced early card does not invalidate every later slot.

Points are `percent * 10`, so a perfect timeline is 1000 points.

## Content

Decks are versioned in repo data files. V1 ships with:

- World History
- Science & Tech
- Nordic Moments

Future deck fields can add source URLs, difficulty, locale, and category tags.

## Future Ideas

- Multiple rounds per room.
- Host-controlled timer.
- Team mode.
- Deck editor.
- Localization.
- Per-round leaderboard history.
