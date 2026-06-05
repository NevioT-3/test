import { useMemo, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { CssBaseline, AppBar, Toolbar, IconButton, Typography, Box, Container, Button } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { ThemeProvider } from '@mui/material/styles';
import DashboardPage from './pages/DashboardPage';
import SearchPage from './pages/SearchPage';
import HistoryPage from './pages/HistoryPage';
import themeConfig from './theme';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const theme = useMemo(() => themeConfig(darkMode), [darkMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppBar position="sticky">
          <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h6">Piemonte Fuel Tracker</Typography>
              <Typography variant="body2">Monitoraggio prezzi carburanti in Piemonte</Typography>
            </Box>
            <Box>
              <Button color="inherit" component={NavLink} to="/" end>
                Dashboard
              </Button>
              <Button color="inherit" component={NavLink} to="/stations">
                Distributori
              </Button>
              <Button color="inherit" component={NavLink} to="/history">
                Storico
              </Button>
              <IconButton onClick={() => setDarkMode((prev) => !prev)} color="inherit">
                {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>

        <Container sx={{ mt: 4, mb: 4 }}>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/stations" element={<SearchPage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </Container>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
