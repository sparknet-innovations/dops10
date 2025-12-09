import { createTheme } from '@mui/material/styles';
import { red, lightBlue, amber } from '@mui/material/colors';

// Create a custom Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#005f59', // Dark Teal/Green, related to "Kichen and Dinning"
    },
    secondary: {
      main: amber[700], // Warm accent color
    },
    error: {
      main: red.A400,
    },
    background: {
      default: '#f4f6f8', // Light background for contrast
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: [
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
    h4: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
      },
    },
    MuiPaper: {
        styleOverrides: {
            root: {
                borderRadius: 12,
            }
        }
    }
  }
});

export default theme;