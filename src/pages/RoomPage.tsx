import { Button, Card, CardContent, Stack, Typography } from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';

export function RoomPage() {
  const { roomCode = '' } = useParams();
  const code = roomCode.toUpperCase();

  return (
    <AppShell>
      <Card variant="outlined">
        <CardContent>
          <Stack spacing={2} sx={{ maxWidth: 560 }}>
            <Typography variant="h2" sx={{ fontSize: 34 }}>
              Room {code}
            </Typography>
            <Typography color="text.secondary">Choose how you want to enter this room.</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <Button component={RouterLink} to={`/join/${code}`} variant="contained">
                Join as player
              </Button>
              <Button component={RouterLink} to="/host" variant="outlined">
                Open host screen
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </AppShell>
  );
}
