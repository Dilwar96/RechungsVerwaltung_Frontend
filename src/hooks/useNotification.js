import { useState, useCallback } from 'react';

/**
 * Custom Hook für Notification/Toast Management
 * Mit Unterstützung für verschiedene Message-Typen
 */
export const useNotification = () => {
  const [notification, setNotification] = useState(null);

  const showNotification = useCallback((notificationData) => {
    // Wenn es ein Objekt mit title/message/type ist
    if (notificationData && typeof notificationData === 'object' && notificationData.message) {
      setNotification({
        open: true,
        ...notificationData,
        duration: notificationData.duration || 4000,
      });
    }
  }, []);

  const showSuccess = useCallback((successData) => {
    showNotification({
      ...successData,
      type: 'success',
    });
  }, [showNotification]);

  const showError = useCallback((errorData) => {
    showNotification({
      ...errorData,
      type: 'error',
    });
  }, [showNotification]);

  const showWarning = useCallback((warningData) => {
    showNotification({
      ...warningData,
      type: 'warning',
    });
  }, [showNotification]);

  const showInfo = useCallback((infoData) => {
    showNotification({
      ...infoData,
      type: 'info',
    });
  }, [showNotification]);

  const closeNotification = useCallback(() => {
    setNotification((prev) => prev ? { ...prev, open: false } : null);
  }, []);

  return {
    notification,
    showNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    closeNotification,
  };
};
