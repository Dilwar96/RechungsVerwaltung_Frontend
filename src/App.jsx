import './App.css';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Logout from './pages/Logout';
import { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography } from '@mui/material';
import { COLORS, BORDER_RADIUS, SPACING } from './constants/theme';
import { AUTH_ROUTES, ROUTES } from './constants/api';

function App() {
  const [auth, setAuth] = useState(null);
  const location = useLocation();

  // Prüfe ob wir auf einer Auth-Seite sind
  const isAuthPage = AUTH_ROUTES.includes(location.pathname);
  const isHomePage = location.pathname === ROUTES.home;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: COLORS.bg.light }}>
      {/* Header für Auth-Seiten */}
      {isAuthPage && (
        <AppBar position="static" sx={{ bgcolor: 'white', boxShadow: 2 }}>
          <Toolbar sx={{ display: 'flex', justifyContent: 'center' }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: COLORS.primary,
                letterSpacing: 1,
              }}
            >
              Invoice Processing
            </Typography>
          </Toolbar>
        </AppBar>
      )}

      {/* Routes */}
      <Box sx={{ display: 'flex', justifyContent: 'center', p: SPACING.md }}>
        <Routes>
          <Route path={ROUTES.login} element={<Login setAuth={setAuth} />} />
          <Route path={ROUTES.register} element={<Register setAuth={setAuth} />} />
          <Route path={ROUTES.logout} element={<Logout setAuth={setAuth} />} />
          <Route path={ROUTES.home} element={auth ? <Home /> : <Navigate to={ROUTES.login} />} />
          <Route path="*" element={<Navigate to={auth ? ROUTES.home : ROUTES.login} />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;
