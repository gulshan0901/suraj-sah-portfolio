'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#ef3e42', light: '#ff6d6f' },
    secondary: { main: '#56d6c9' },
    background: { default: '#07090d', paper: '#11151c' },
    text: { primary: '#f7f8fa', secondary: '#a7b0be' },
  },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontFamily: 'Arial, ui-sans-serif, sans-serif', fontWeight: 800, letterSpacing: '-0.055em' },
    h2: { fontFamily: 'Arial, ui-sans-serif, sans-serif', fontWeight: 800, letterSpacing: '-0.04em' },
    h3: { fontFamily: 'Arial, ui-sans-serif, sans-serif', fontWeight: 700, letterSpacing: '-0.025em' },
    button: { fontWeight: 700, textTransform: 'none' },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 999, paddingInline: 22, minHeight: 48 } } },
    MuiLink: { defaultProps: { underline: 'hover' } },
  },
});

export default theme;
