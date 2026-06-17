import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { Box, Card, CardContent, Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import type { TimelineEvent } from '../types';
import { formatYear } from '../lib/scoring';

type TimelineCardProps = {
  event: TimelineEvent;
  index: number;
  total: number;
  reveal?: boolean;
  correctness?: 'correct' | 'wrong';
  onMoveUp?: () => void;
  onMoveDown?: () => void;
};

export function TimelineCard({ event, index, total, reveal = false, correctness, onMoveUp, onMoveDown }: TimelineCardProps) {
  return (
    <Card
      component="article"
      variant="outlined"
      aria-label={`${event.title}, timeline slot ${index + 1} of ${total}`}
      sx={{
        borderTop: 7,
        borderTopColor: correctness === 'correct' ? 'success.main' : correctness === 'wrong' ? 'error.main' : 'secondary.main',
        boxShadow: '0 14px 34px rgba(27, 29, 36, 0.12)',
      }}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 1 }}>
          <Chip size="small" color="secondary" label={event.era} />
          <Chip size="small" label={`#${index + 1}`} aria-hidden="true" />
        </Stack>
        <Typography variant="h6" component="h3" sx={{ fontWeight: 850, lineHeight: 1.18, mb: 1 }}>
          {event.title}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {event.hint}
        </Typography>
        {reveal ? (
          <Typography sx={{ color: 'primary.dark', fontWeight: 900, fontSize: 22, mb: 1 }}>
            {formatYear(event.year)}
          </Typography>
        ) : null}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: '48px 1fr 48px',
            gap: 1,
            alignItems: 'center',
          }}
        >
          <Tooltip title="Move earlier">
            <span>
              <IconButton aria-label={`Move ${event.title} earlier`} onClick={onMoveUp} disabled={!onMoveUp} size="large">
                <KeyboardArrowUp />
              </IconButton>
            </span>
          </Tooltip>
          <Typography textAlign="center" color="text.secondary" fontWeight={800}>
            slot {index + 1} / {total}
          </Typography>
          <Tooltip title="Move later">
            <span>
              <IconButton aria-label={`Move ${event.title} later`} onClick={onMoveDown} disabled={!onMoveDown} size="large">
                <KeyboardArrowDown />
              </IconButton>
            </span>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  );
}
