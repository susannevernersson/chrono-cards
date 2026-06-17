import { ContentCopy, PlayArrow, Visibility } from '@mui/icons-material';
import { Box, Button, Card, CardContent, Chip, Grid, LinearProgress, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { QRCodeSVG } from 'qrcode.react';
import { useMemo, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { StatusBanner } from '../components/StatusBanner';
import { TimelineCard } from '../components/TimelineCard';
import { decks, getDeck } from '../data/decks';
import { useCreateRoom, useRevealRoom, useRoom, useStartRound } from '../lib/roomHooks';
import { chronologicalEvents } from '../lib/scoring';

export function HostPage() {
  const [selectedDeckId, setSelectedDeckId] = useState(decks[0].id);
  const [roomCode, setRoomCode] = useState<string>();
  const createRoom = useCreateRoom();
  const roomQuery = useRoom(roomCode);
  const room = roomQuery.data;
  const startRound = useStartRound(room?.code ?? '');
  const revealRoom = useRevealRoom(room?.code ?? '');
  const deck = getDeck(room?.deckId ?? selectedDeckId);
  const joinUrl = room ? `${window.location.origin}/#/join/${room.code}` : '';
  const submittedCount = room?.submissions.length ?? 0;
  const playerCount = room?.players.length ?? 0;
  const correctEvents = useMemo(() => chronologicalEvents(deck.events), [deck.events]);

  const handleCreateRoom = async () => {
    const created = await createRoom.mutateAsync({ deckId: selectedDeckId });
    setRoomCode(created.code);
  };

  return (
    <AppShell>
      {!room ? (
        <Card variant="outlined">
          <CardContent>
            <Stack spacing={2} sx={{ maxWidth: 520 }}>
              <Typography variant="h2" sx={{ fontSize: 34 }}>
                Create a host room
              </Typography>
              <TextField select label="Deck" value={selectedDeckId} onChange={(event) => setSelectedDeckId(event.target.value)}>
                {decks.map((deckOption) => (
                  <MenuItem key={deckOption.id} value={deckOption.id}>
                    {deckOption.title}
                  </MenuItem>
                ))}
              </TextField>
              <Button variant="contained" size="large" onClick={handleCreateRoom} disabled={createRoom.isPending} startIcon={<PlayArrow />}>
                Create room
              </Button>
            </Stack>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Card variant="outlined">
              <CardContent>
                <Stack spacing={2}>
                  <Box>
                    <Typography color="text.secondary" fontWeight={800}>
                      Room code
                    </Typography>
                    <Typography variant="h2" sx={{ fontSize: { xs: 58, md: 76 }, letterSpacing: 4 }}>
                      {room.code}
                    </Typography>
                  </Box>
                  <Box sx={{ bgcolor: 'background.default', p: 2, width: 'fit-content', borderRadius: 2 }}>
                    <QRCodeSVG value={joinUrl} size={180} />
                  </Box>
                  <Button variant="outlined" startIcon={<ContentCopy />} onClick={() => void navigator.clipboard.writeText(joinUrl)}>
                    Copy join URL
                  </Button>
                  <Typography sx={{ overflowWrap: 'anywhere' }}>{joinUrl}</Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={2}>
              <StatusBanner severity={room.status === 'revealed' ? 'success' : 'info'}>
                Status: <strong>{room.status}</strong>. {submittedCount} of {playerCount} players submitted.
              </StatusBanner>
              <Card variant="outlined">
                <CardContent>
                  <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={2}>
                    <Box>
                      <Typography variant="h2" sx={{ fontSize: 30 }}>
                        {deck.title}
                      </Typography>
                      <Typography color="text.secondary">{deck.description}</Typography>
                    </Box>
                    <Stack direction="row" spacing={1}>
                      <Button variant="contained" onClick={() => startRound.mutate()} disabled={room.status !== 'waiting'} startIcon={<PlayArrow />}>
                        Start
                      </Button>
                      <Button variant="outlined" onClick={() => revealRoom.mutate()} disabled={room.status === 'revealed'} startIcon={<Visibility />}>
                        Reveal
                      </Button>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h3" sx={{ fontSize: 24, mb: 2 }}>
                    Players
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    {room.players.length ? room.players.map((player) => {
                      const submitted = room.submissions.some((submission) => submission.playerId === player.id);
                      return <Chip key={player.id} color={submitted ? 'success' : 'default'} label={`${player.displayName}${submitted ? ' submitted' : ''}`} />;
                    }) : <Typography color="text.secondary">Waiting for players to join.</Typography>}
                  </Stack>
                  {playerCount > 0 ? <LinearProgress variant="determinate" value={(submittedCount / playerCount) * 100} sx={{ mt: 2 }} /> : null}
                </CardContent>
              </Card>
              {room.status === 'revealed' ? (
                <Stack spacing={1.5}>
                  <Typography variant="h3" sx={{ fontSize: 24 }}>
                    Correct timeline
                  </Typography>
                  {correctEvents.map((event, index) => (
                    <TimelineCard key={event.id} event={event} index={index} total={correctEvents.length} reveal />
                  ))}
                </Stack>
              ) : null}
            </Stack>
          </Grid>
        </Grid>
      )}
    </AppShell>
  );
}
