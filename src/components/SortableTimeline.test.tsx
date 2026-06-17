import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { decks } from '../data/decks';
import { SortableTimeline } from './SortableTimeline';

describe('SortableTimeline', () => {
  it('moves cards with explicit accessible buttons', async () => {
    const user = userEvent.setup();
    const events = decks[0].events.slice(0, 3);
    const onChange = vi.fn();
    render(<SortableTimeline events={events} onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: /Move Julius Caesar is assassinated earlier/i }));

    expect(onChange).toHaveBeenCalledWith([events[1], events[0], events[2]]);
  });
});
