# Agent Instructions

## Project

Chrono Cards is a React/TypeScript/Vite app using Material UI and Supabase. It should stay mobile-first, accessible, and room-friendly.

## Development Rules

- Prefer TypeScript domain utilities for game rules instead of embedding logic in components.
- Keep deck content in versioned files under `src/data`.
- Reordering must work with explicit buttons and keyboard, not only drag-and-drop.
- Do not use color as the only correctness signal.
- Keep player-facing mobile layouts readable with large tap targets.
- Keep Supabase optional in local development; the local-storage fallback should remain usable.

## Verification

Run these before handing off substantial changes:

```bash
npm run lint
npm run test
npm run build
```

For UI changes, also run:

```bash
npm run test:e2e
```

## Accessibility Expectations

- Use semantic headings and labels.
- Announce room status, submission, and reveal states with live regions.
- Preserve keyboard operation for timeline ordering.
- Test at mobile viewports before considering player-screen work complete.
