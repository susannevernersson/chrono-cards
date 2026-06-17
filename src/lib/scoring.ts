import type { ScoreResult, TimelineEvent } from '../types';

export function chronologicalEvents(events: TimelineEvent[]): TimelineEvent[] {
  return [...events].sort((a, b) => {
    const aDate = [a.year, a.month ?? 0, a.day ?? 0];
    const bDate = [b.year, b.month ?? 0, b.day ?? 0];
    return aDate[0] - bDate[0] || aDate[1] - bDate[1] || aDate[2] - bDate[2];
  });
}

export function scoreTimeline(events: TimelineEvent[], orderedEventIds: string[]): ScoreResult {
  const yearById = new Map(events.map((event) => [event.id, event.year]));
  const submitted = orderedEventIds.filter((id) => yearById.has(id));
  const totalPairs = (events.length * (events.length - 1)) / 2;
  let correctPairs = 0;

  for (let left = 0; left < submitted.length; left += 1) {
    for (let right = left + 1; right < submitted.length; right += 1) {
      const leftYear = yearById.get(submitted[left]);
      const rightYear = yearById.get(submitted[right]);
      if (leftYear !== undefined && rightYear !== undefined && leftYear <= rightYear) {
        correctPairs += 1;
      }
    }
  }

  const percent = totalPairs === 0 ? 100 : Math.round((correctPairs / totalPairs) * 100);

  return {
    correctPairs,
    totalPairs,
    percent,
    points: percent * 10,
  };
}

export function formatYear(year: number): string {
  return year < 0 ? `${Math.abs(year)} BCE` : `${year}`;
}
