import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Link as MuiLink } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { loginUser } from '../services/api';
import { AuthCard } from '../components/AuthCard';
import { validateRequiredFields } from '../utils/errorHandler';
import { getDetailedErrorMessage, getSuccessMessage, getFieldValidationError } from '../utils/messageHandler';
import { useNotification } from '../hooks/useNotification';
import { NotificationDisplay } from '../components/NotificationDisplay';
import { SPACING, COLORS } from '../constants/theme';
import { ROUTES } from '../constants/api';

const Login = ({ setAuth }) => {
  const navigate = useNavigate();
  const { notification, closeNotification, showSuccess, showError, showWarning } = useNotification();
  
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    // Validierung
    if (!validateRequiredFields(form)) {
      const validationError = getFieldValidationError(form);
      showWarning(validationError);
      return;
    }

    setLoading(true);

    try {
      const token = await loginUser(form);
      
      // Erfolgreiche Anmeldung
      setAuth(token);
      const successMsg = getSuccessMessage('login');
      showSuccess(successMsg);
      
      // Navigiere nach kurzer Verzögerung zur Home-Seite
      setTimeout(() => navigate(ROUTES.home), 1500);
    } catch (err) {
      // Fehlerbehandlung mit detaillierter Meldung
      const errorDetails = getDetailedErrorMessage(err, 'login');
      showError(errorDetails);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthCard
        title="Login"
        onSubmit={handleLogin}
        loading={loading}
        submitText={loading ? 'Wird eingeloggt...' : 'Login'}
        footer={
          <Box sx={{ textAlign: 'center', mt: SPACING.md }}>
            <span style={{ color: COLORS.text.secondary }}>Noch kein Konto? </span>
            <MuiLink
              component={RouterLink}
              to={ROUTES.register}
              sx={{ color: COLORS.primary, fontWeight: 600, textDecoration: 'none' }}
            >
              Hier registrieren
            </MuiLink>
          </Box>
        }
      >
        <TextField
          fullWidth
          label="Username"
          name="username"
          value={form.username}
          onChange={handleChange}
          sx={{ mb: SPACING.md }}
          variant="outlined"
          disabled={loading}
          autoComplete="username"
        />

        <TextField
          fullWidth
          label="Passwort"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          sx={{ mb: SPACING.lg }}
          variant="outlined"
          disabled={loading}
          autoComplete="current-password"
        />
      </AuthCard>

      <NotificationDisplay notification={notification} onClose={closeNotification} />
    </>
  );
};

export default Login;
