import { Box, Container, Typography } from '@mui/material';
import type { PropsWithChildren } from 'react';

export function AppShell({ children }: PropsWithChildren) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        color: 'text.primary',
        backgroundImage:
          'linear-gradient(rgba(251,248,240,.9), rgba(251,248,240,.95)), radial-gradient(circle at 20% 25%, rgba(183,121,31,.18), transparent 26%), radial-gradient(circle at 80% 10%, rgba(15,118,110,.16), transparent 25%)',
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
        <Typography variant="h1" sx={{ fontSize: { xs: 42, md: 78 }, mb: 1 }}>
          Chrono Cards
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 720, mb: 3, fontSize: { xs: 16, md: 18 } }}>
          A room-friendly timeline game where players arrange historical events from earliest to latest.
        </Typography>
        {children}
      </Container>
    </Box>
  );
}
