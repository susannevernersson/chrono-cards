import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0f766e',
      dark: '#115e59',
    },
    secondary: {
      main: '#b7791f',
    },
    error: {
      main: '#be4b49',
    },
    success: {
      main: '#2f855a',
    },
    background: {
      default: '#fbf8f0',
      paper: '#ffffff',
    },
    text: {
      primary: '#1b1d24',
      secondary: '#646b78',
    },
  },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontWeight: 900,
      letterSpacing: 0,
      lineHeight: 0.95,
    },
    h2: {
      fontWeight: 850,
      letterSpacing: 0,
    },
    h3: {
      fontWeight: 850,
      letterSpacing: 0,
    },
    button: {
      fontWeight: 800,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});
