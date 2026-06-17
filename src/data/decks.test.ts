import { describe, expect, it } from 'vitest';
import { decks } from './decks';

describe('deck data', () => {
  it('has valid ids and enough cards for v1 gameplay', () => {
    for (const deck of decks) {
      expect(deck.id).toMatch(/^[a-z0-9-]+$/);
      expect(deck.events.length).toBeGreaterThanOrEqual(6);
      expect(new Set(deck.events.map((event) => event.id)).size).toBe(deck.events.length);
    }
  });
});
