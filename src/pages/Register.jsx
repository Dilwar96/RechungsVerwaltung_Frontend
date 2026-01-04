import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Link as MuiLink } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { registerUser, loginUser } from '../services/api';
import { AuthCard } from '../components/AuthCard';
import { validateRequiredFields } from '../utils/errorHandler';
import { getDetailedErrorMessage, getSuccessMessage, getFieldValidationError } from '../utils/messageHandler';
import { useNotification } from '../hooks/useNotification';
import { NotificationDisplay } from '../components/NotificationDisplay';
import { SPACING, COLORS } from '../constants/theme';
import { ROUTES } from '../constants/api';

const Register = ({ setAuth }) => {
  const navigate = useNavigate();
  const { notification, closeNotification, showSuccess, showError, showWarning } = useNotification();
  
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    // Validierung
    if (!validateRequiredFields(form)) {
      const validationError = getFieldValidationError(form);
      showWarning(validationError);
      return;
    }

    setLoading(true);

    try {
      // Registrieren
      await registerUser(form);
      
      // Auto-Login nach erfolgreicher Registrierung
      const token = await loginUser(form);
      setAuth(token);
      
      // Erfolgreiche Registrierung
      const successMsg = getSuccessMessage('register');
      showSuccess(successMsg);
      
      // Navigiere nach kurzer Verzögerung zur Home-Seite
      setTimeout(() => navigate(ROUTES.home), 1500);
    } catch (err) {
      // Fehlerbehandlung mit detaillierter Meldung
      const errorDetails = getDetailedErrorMessage(err, 'register');
      showError(errorDetails);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthCard
        title="Registrieren"
        onSubmit={handleRegister}
        loading={loading}
        submitText={loading ? 'Wird registriert...' : 'Registrieren'}
        footer={
          <Box sx={{ textAlign: 'center', mt: SPACING.md }}>
            <span style={{ color: COLORS.text.secondary }}>Bereits registriert? </span>
            <MuiLink
              component={RouterLink}
              to={ROUTES.login}
              sx={{ color: COLORS.primary, fontWeight: 600, textDecoration: 'none' }}
            >
              Hier anmelden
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
          helperText="Mindestens 3 Zeichen"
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
          autoComplete="new-password"
          helperText="Mindestens 6 Zeichen"
        />
      </AuthCard>

      <NotificationDisplay notification={notification} onClose={closeNotification} />
    </>
  );
};

export default Register;
