import { describe, expect, it } from 'vitest';
import { decks } from '../data/decks';
import { chronologicalEvents, scoreTimeline } from './scoring';

describe('timeline scoring', () => {
  const events = decks[0].events;

  it('sorts events chronologically', () => {
    expect(chronologicalEvents(events).map((event) => event.id)).toEqual([
      'giza-pyramid',
      'caesar-assassinated',
      'magna-carta',
      'columbus-caribbean',
      'us-independence',
      'berlin-wall-falls',
    ]);
  });

  it('awards full points for a perfect timeline', () => {
    const ordered = chronologicalEvents(events).map((event) => event.id);
    expect(scoreTimeline(events, ordered)).toMatchObject({ percent: 100, points: 1000 });
  });

  it('awards partial credit for pairwise order accuracy', () => {
    const ordered = chronologicalEvents(events).map((event) => event.id);
    const nearMiss = [ordered[1], ordered[0], ...ordered.slice(2)];
    const result = scoreTimeline(events, nearMiss);
    expect(result.correctPairs).toBe(14);
    expect(result.totalPairs).toBe(15);
    expect(result.percent).toBe(93);
  });
});
