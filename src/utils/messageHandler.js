/**
 * Erweiterte Error-Meldungen mit User-freundlichen Beschreibungen
 */

import { ERROR_MESSAGES } from '../constants/api';

// Detaillierte Error-Mappings basierend auf HTTP-Status-Codes
const HTTP_ERROR_MESSAGES = {
  400: {
    title: 'Ungültige Eingabe',
    message: 'Bitte überprüfe deine Eingaben und versuche es erneut.',
  },
  401: {
    title: 'Authentifizierung erforderlich',
    message: 'Deine Anmeldedaten sind ungültig oder abgelaufen.',
  },
  403: {
    title: 'Zugriff verweigert',
    message: 'Du hast keine Berechtigung für diese Aktion.',
  },
  404: {
    title: 'Nicht gefunden',
    message: 'Die angeforderte Ressource existiert nicht.',
  },
  409: {
    title: 'Konflikt',
    message: 'Diese Ressource existiert bereits.',
  },
  500: {
    title: 'Server-Fehler',
    message: 'Es gab ein Problem auf dem Server. Bitte versuche es später erneut.',
  },
  503: {
    title: 'Service nicht verfügbar',
    message: 'Der Server ist gerade nicht erreichbar. Bitte versuche es in Kürze erneut.',
  },
};

// Error-Kontext Mappings
const BACKEND_ERROR_CODES = {
  USERNAME_ALREADY_EXISTS: {
    title: 'Benutzername vergeben',
    message: 'Dieser Benutzername ist bereits vergeben. Bitte wähle einen anderen.',
  },
  INVALID_CREDENTIALS: {
    title: 'Ungültige Anmeldedaten',
    message: 'Der Benutzername oder das Passwort ist falsch.',
  },
  INVALID_USERNAME: {
    title: 'Ungültiger Benutzername',
    message: 'Der Benutzername ist erforderlich und sollte mindestens 3 Zeichen lang sein.',
  },
  INVALID_PASSWORD: {
    title: 'Ungültiges Passwort',
    message: 'Das Passwort ist erforderlich.',
  },
  WEAK_PASSWORD: {
    title: 'Schwaches Passwort',
    message: 'Das Passwort muss mindestens 6 Zeichen lang sein.',
  },
  AUTHENTICATION_ERROR: {
    title: 'Authentifizierungsfehler',
    message: 'Es gab einen Fehler bei der Authentifizierung.',
  },
};

/**
 * Erweiterte Error-Message-Funktion mit besserer Fehleranalyse
 */
export const getDetailedErrorMessage = (error, operation = null) => {
  if (!error) {
    return {
      title: 'Fehler',
      message: ERROR_MESSAGES.UNKNOWN_ERROR,
      type: 'error',
    };
  }

  // Response vom Server mit Custom Error-Message
  if (error.response) {
    const status = error.response.status;
    const data = error.response.data;

    // Prüfe auf Backend Error-Code
    if (data?.error && BACKEND_ERROR_CODES[data.error]) {
      return {
        title: BACKEND_ERROR_CODES[data.error].title,
        message: data.message || BACKEND_ERROR_CODES[data.error].message,
        type: 'error',
      };
    }

    // Prüfe auf Custom Server-Message
    if (data?.message) {
      return {
        title: `Fehler (${status})`,
        message: data.message,
        type: 'error',
      };
    }

    // Fallback zu HTTP-Status-basiertem Error
    const httpError = HTTP_ERROR_MESSAGES[status];
    return {
      title: httpError?.title || `Server-Fehler (${status})`,
      message: httpError?.message || 'Ein unbekannter Fehler ist aufgetreten.',
      type: 'error',
    };
  }

  // Anfrage wurde gesendet, aber keine Response erhalten
  if (error.request) {
    return {
      title: 'Verbindungsfehler',
      message: 'Der Server ist nicht erreichbar. Bitte prüfe deine Internetverbindung.',
      type: 'error',
    };
  }

  // Fehler beim Aufbau der Anfrage
  if (error.message) {
    return {
      title: 'Fehler',
      message: error.message,
      type: 'error',
    };
  }

  return {
    title: 'Fehler',
    message: ERROR_MESSAGES.UNKNOWN_ERROR,
    type: 'error',
  };
};

/**
 * Erfolgs-Meldungen generieren
 */
export const getSuccessMessage = (operation) => {
  const messages = {
    login: {
      title: 'Erfolgreich angemeldet',
      message: 'Willkommen! Du wirst weitergeleitet...',
      type: 'success',
    },
    register: {
      title: 'Registrierung erfolgreich',
      message: 'Dein Konto wurde erstellt. Du wirst weitergeleitet...',
      type: 'success',
    },
    logout: {
      title: 'Erfolgreich abgemeldet',
      message: 'Bis bald!',
      type: 'success',
    },
    invoice_created: {
      title: 'Rechnung erstellt',
      message: 'Die Rechnung wurde erfolgreich gespeichert.',
      type: 'success',
    },
    invoice_deleted: {
      title: 'Rechnung gelöscht',
      message: 'Die Rechnung wurde erfolgreich entfernt.',
      type: 'success',
    },
  };

  return messages[operation] || {
    title: 'Erfolgreich',
    message: 'Die Operation war erfolgreich.',
    type: 'success',
  };
};

/**
 * Validierungs-Fehlermeldungen
 */
export const getValidationErrorMessage = (field) => {
  const messages = {
    username: 'Der Benutzername ist erforderlich und sollte mindestens 3 Zeichen lang sein.',
    password: 'Das Passwort ist erforderlich und sollte mindestens 6 Zeichen lang sein.',
    email: 'Bitte gib eine gültige E-Mail-Adresse ein.',
    vendor: 'Der Lieferant ist erforderlich.',
    product: 'Das Produkt ist erforderlich.',
    amount: 'Der Betrag ist erforderlich und muss größer als 0 sein.',
    date: 'Das Datum ist erforderlich.',
  };

  return messages[field] || 'Dieses Feld ist erforderlich.';
};

/**
 * Allgemeine Feldvalidierungs-Fehlermeldung
 */
export const getFieldValidationError = (fields) => {
  const emptyFields = Object.entries(fields)
    .filter(([, value]) => !value || (typeof value === 'string' && value.trim() === ''))
    .map(([key]) => {
      const fieldNames = {
        username: 'Benutzername',
        password: 'Passwort',
        vendor: 'Lieferant',
        product: 'Produkt',
        amount: 'Betrag',
        date: 'Datum',
      };
      return fieldNames[key] || key;
    });

  if (emptyFields.length === 1) {
    return {
      title: 'Erforderliches Feld leer',
      message: `Bitte fülle das Feld "${emptyFields[0]}" aus.`,
      type: 'warning',
    };
  }

  return {
    title: 'Erforderliche Felder leer',
    message: `Bitte fülle folgende Felder aus: ${emptyFields.join(', ')}`,
    type: 'warning',
  };
};
