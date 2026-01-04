/**
 * Utility-Funktionen für Error-Handling
 */

import { ERROR_MESSAGES } from '../constants/api';

export const getErrorMessage = (error) => {
  if (!error) {
    return ERROR_MESSAGES.UNKNOWN_ERROR;
  }

  // Response vom Server
  if (error.response) {
    return error.response.data?.message || `Server-Fehler: ${error.response.status}`;
  }

  // Anfrage wurde gesendet, aber keine Response erhalten
  if (error.request) {
    return ERROR_MESSAGES.SERVER_UNREACHABLE;
  }

  // Fehler beim Aufbau der Anfrage
  if (error.message) {
    return error.message;
  }

  return ERROR_MESSAGES.UNKNOWN_ERROR;
};

/**
 * Validiert dass alle erforderlichen Felder gefüllt sind
 */
export const validateRequiredFields = (fields) => {
  for (const [key, value] of Object.entries(fields)) {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      return false;
    }
  }
  return true;
};

/**
 * Konvertiert Fehler in ein standardisiertes Format
 */
export const formatError = (error) => {
  return {
    message: getErrorMessage(error),
    status: error.response?.status || null,
    data: error.response?.data || null,
  };
};
