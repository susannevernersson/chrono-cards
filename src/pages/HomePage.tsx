import { Casino, Groups, PlayArrow } from '@mui/icons-material';
import { Box, Button, Card, CardContent, Grid, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';

export function HomePage() {
  const [roomCode, setRoomCode] = useState('');
  const navigate = useNavigate();

  const joinRoom = () => {
    const cleanCode = roomCode.trim().toUpperCase();
    if (cleanCode) navigate(`/join/${cleanCode}`);
  };

  return (
    <AppShell>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h2" sx={{ fontSize: { xs: 30, md: 44 }, mb: 2 }}>
                Host a timeline round
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 3 }}>
                Create a room, project the host screen, and invite players to join from their phones.
              </Typography>
              <Button component={RouterLink} to="/host" variant="contained" size="large" startIcon={<Groups />}>
                Create room
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card variant="outlined">
            <CardContent>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="h3" sx={{ fontSize: 24, mb: 1 }}>
                    Join with a code
                  </Typography>
                  <Typography color="text.secondary">Enter the room code shown on the host screen.</Typography>
                </Box>
                <TextField
                  label="Room code"
                  value={roomCode}
                  onChange={(event) => setRoomCode(event.target.value)}
                  inputProps={{ autoCapitalize: 'characters' }}
                />
                <Button variant="contained" size="large" onClick={joinRoom} startIcon={<PlayArrow />}>
                  Join
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 2 }}>
        {['Mobile-first player screens', 'Private timelines', 'Partial-credit scoring'].map((text) => (
          <Card key={text} variant="outlined" sx={{ flex: 1 }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Casino color="secondary" />
              <Typography fontWeight={800}>{text}</Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </AppShell>
  );
}
