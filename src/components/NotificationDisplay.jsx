import { Snackbar, Alert, Box } from '@mui/material';

/**
 * Notification Display Komponente
 */
export const NotificationDisplay = ({ notification, onClose }) => {
  if (!notification) return null;

  const getSeverity = (type) => {
    const severityMap = {
      success: 'success',
      error: 'error',
      warning: 'warning',
      info: 'info',
    };
    return severityMap[type] || 'info';
  };

  return (
    <Snackbar
      open={notification.open}
      autoHideDuration={notification.duration || 4000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert
        onClose={onClose}
        severity={getSeverity(notification.type)}
        sx={{
          width: '100%',
          maxWidth: 500,
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        <Box>
          {notification.title && (
            <Box sx={{ fontWeight: 700, mb: 0.5 }}>
              {notification.title}
            </Box>
          )}
          <Box sx={{ fontSize: '0.95rem' }}>
            {notification.message}
          </Box>
        </Box>
      </Alert>
    </Snackbar>
  );
};
