import { createTheme } from '@mui/material/styles';

const themeConfig = (darkMode: boolean) =>
  createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#0d47a1',
      },
      secondary: {
        main: '#fdd835',
      },
    },
    typography: {
      fontFamily: 'Inter, Roboto, sans-serif',
    },
  });

export default themeConfig;
