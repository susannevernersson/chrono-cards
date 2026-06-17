import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Box, Stack } from '@mui/material';
import type { TimelineEvent } from '../types';
import { TimelineCard } from './TimelineCard';
import { moveItem } from '../lib/reorder';

type SortableTimelineProps = {
  events: TimelineEvent[];
  onChange?: (events: TimelineEvent[]) => void;
  reveal?: boolean;
  correctIds?: Set<string>;
};

type SortableItemProps = {
  event: TimelineEvent;
  index: number;
  total: number;
  canEdit: boolean;
  reveal?: boolean;
  correctness?: 'correct' | 'wrong';
  onMove: (from: number, to: number) => void;
};

function SortableItem({ event, index, total, canEdit, reveal, correctness, onMove }: SortableItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: event.id, disabled: !canEdit });

  return (
    <Box
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      sx={{
        touchAction: 'manipulation',
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      <TimelineCard
        event={event}
        index={index}
        total={total}
        reveal={reveal}
        correctness={correctness}
        onMoveUp={canEdit && index > 0 ? () => onMove(index, index - 1) : undefined}
        onMoveDown={canEdit && index < total - 1 ? () => onMove(index, index + 1) : undefined}
      />
    </Box>
  );
}

export function SortableTimeline({ events, onChange, reveal = false, correctIds }: SortableTimelineProps) {
  const canEdit = Boolean(onChange);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleMove = (from: number, to: number) => {
    onChange?.(moveItem(events, from, to));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    if (!onChange || !event.over || event.active.id === event.over.id) return;
    const oldIndex = events.findIndex((item) => item.id === event.active.id);
    const newIndex = events.findIndex((item) => item.id === event.over?.id);
    onChange(arrayMove(events, oldIndex, newIndex));
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={events.map((event) => event.id)} strategy={verticalListSortingStrategy}>
        <Stack spacing={1.5}>
          {events.map((event, index) => (
            <SortableItem
              key={event.id}
              event={event}
              index={index}
              total={events.length}
              canEdit={canEdit}
              reveal={reveal}
              correctness={reveal && correctIds ? (correctIds.has(event.id) ? 'correct' : 'wrong') : undefined}
              onMove={handleMove}
            />
          ))}
        </Stack>
      </SortableContext>
    </DndContext>
  );
}
