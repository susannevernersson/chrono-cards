import { Alert } from '@mui/material';
import type { ReactNode } from 'react';

type StatusBannerProps = {
  children: ReactNode;
  severity?: 'info' | 'success' | 'warning' | 'error';
};

export function StatusBanner({ children, severity = 'info' }: StatusBannerProps) {
  return (
    <Alert severity={severity} role="status" aria-live="polite" sx={{ mb: 2 }}>
      {children}
    </Alert>
  );
}
