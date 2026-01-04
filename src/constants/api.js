// API Configuration and Routes
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const API_ENDPOINTS = {
  // Auth
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    logout: '/api/auth/logout',
  },
  // Invoices
  invoices: {
    list: '/invoices',
    create: '/invoices',
    delete: (id) => `/invoices/${id}`,
  },
};

// Error Messages
export const ERROR_MESSAGES = {
  REQUIRED_FIELDS: 'Bitte fülle alle Felder aus',
  LOGIN_FAILED: 'Login fehlgeschlagen. Bitte prüfe deine Anmeldedaten.',
  REGISTER_FAILED: 'Registrierung fehlgeschlagen',
  SERVER_UNREACHABLE: 'Server nicht erreichbar. Prüfe, ob das Backend läuft (http://localhost:8080)',
  NETWORK_ERROR: 'Netzwerkfehler',
  UNKNOWN_ERROR: 'Ein unbekannter Fehler ist aufgetreten',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  REGISTER_SUCCESS: 'Registrierung erfolgreich! Bitte logge dich ein.',
  LOGIN_SUCCESS: 'Login erfolgreich',
  LOGOUT_SUCCESS: 'Erfolgreich abgemeldet',
};

// Routes
export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  logout: '/logout',
};

export const AUTH_ROUTES = [ROUTES.login, ROUTES.register];
