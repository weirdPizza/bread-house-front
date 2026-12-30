import { createTheme } from '@mui/material/styles';

const bakeryTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#C87D32',
      dark: '#A96523',
      light: '#F6ECE0',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FAF7F2',
      paper: '#FFFDFA',
    },
    text: {
      primary: '#2A2118',
      secondary: '#7A6C5D',
    },
    divider: '#EAE2D6',
  },
  typography: {
    fontFamily: [
      'Pretendard',
      '-apple-system',
      'BlinkMacSystemFont',
      'system-ui',
      'sans-serif',
    ].join(','),
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#FAF7F2',
          backgroundImage:
            'linear-gradient(to right, rgba(200, 125, 50, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(200, 125, 50, 0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFDFA',
          border: '1px solid #EAE2D6',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(42, 33, 24, 0.04)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: '12px',
          border: '1px solid #EAE2D6',
        },
      },
    },
  },
});

export default bakeryTheme;