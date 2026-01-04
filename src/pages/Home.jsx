import { Box, Button, Typography, AppBar, Toolbar, Container } from '@mui/material';
import { Link } from 'react-router-dom';
import LogoutIcon from '@mui/icons-material/Logout';
import ReceiptIcon from '@mui/icons-material/Receipt';
import AddInvoice from '../components/AddInvoice';
import { useEffect, useState } from 'react';
import Invoices from '../components/Invoices';
import { useInvoices } from '../hooks/useInvoices';
import { getDetailedErrorMessage, getSuccessMessage } from '../utils/messageHandler';
import { useNotification } from '../hooks/useNotification';
import { NotificationDisplay } from '../components/NotificationDisplay';
import { COLORS, SPACING, BORDER_RADIUS, TRANSITIONS } from '../constants/theme';
import { ROUTES } from '../constants/api';

const Home = () => {
  const { invoices, fetchInvoices, removeInvoice } = useInvoices();
  const { notification, closeNotification, showSuccess, showError } = useNotification();
  const [addInvoice, setAddInvoice] = useState(false);

  useEffect(() => {
    const loadInvoices = async () => {
      try {
        await fetchInvoices();
      } catch (err) {
        const errorDetails = getDetailedErrorMessage(err, 'invoice');
        showError(errorDetails);
      }
    };
    loadInvoices();
  }, [addInvoice]);

  const handleRemoveInvoice = async (id) => {
    try {
      await removeInvoice(id);
      const successMsg = getSuccessMessage('invoice_deleted');
      showSuccess(successMsg);
    } catch (err) {
      const errorDetails = getDetailedErrorMessage(err, 'invoice');
      showError(errorDetails);
    }
  };

  const toggleInvoice = () => {
    setAddInvoice(!addInvoice);
  };

  return (
    <>
      <Box sx={{ minHeight: '100vh', bgcolor: COLORS.bg.light }}>
        {/* Header */}
        <AppBar
          position="static"
          sx={{
            background: COLORS.primaryGradient,
            boxShadow: `0 4px 12px rgba(9, 132, 227, 0.3)`,
          }}
        >
          <Toolbar
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              px: SPACING.xl,
              py: SPACING.md,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: SPACING.sm }}>
              <ReceiptIcon sx={{ fontSize: 32, color: 'white' }} />
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: 'white',
                  letterSpacing: 0.5,
                }}
              >
                Invoice System
              </Typography>
            </Box>
            <Button
              component={Link}
              to={ROUTES.logout}
              startIcon={<LogoutIcon />}
              sx={{
                color: 'white',
                fontWeight: 700,
                textTransform: 'none',
                fontSize: '1rem',
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                px: SPACING.lg,
                py: 1,
                borderRadius: BORDER_RADIUS,
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.3)',
                  transform: 'translateY(-2px)',
                  transition: TRANSITIONS.default,
                },
              }}
            >
              Logout
            </Button>
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        <Container maxWidth="lg" sx={{ py: SPACING.xl }}>
          <Box
            sx={{
              bgcolor: 'white',
              p: SPACING.xl,
              borderRadius: BORDER_RADIUS + 1,
              boxShadow: 2,
            }}
          >
            <Typography
              variant="h4"
              sx={{ mb: 1, color: COLORS.text.primary, fontWeight: 700 }}
            >
              Meine Rechnungen
            </Typography>
            <Typography variant="body2" sx={{ mb: SPACING.xl, color: COLORS.text.secondary }}>
              Verwalte deine Rechnungen einfach und übersichtlich
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: SPACING.xl }}>
              <Button
                variant="contained"
                color="primary"
                sx={{
                  borderRadius: BORDER_RADIUS,
                  px: SPACING.xl,
                  py: 1.5,
                  fontWeight: 700,
                  fontSize: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                }}
                onClick={toggleInvoice}
              >
                + Rechnung hinzufügen
              </Button>
            </Box>

            {addInvoice && (
              <Box
                sx={{
                  mb: SPACING.xl,
                  p: SPACING.lg,
                  bgcolor: COLORS.bg.lighter,
                  borderRadius: BORDER_RADIUS,
                  border: `1px solid ${COLORS.border}`,
                }}
              >
                <AddInvoice setAddInvoice={setAddInvoice} />
              </Box>
            )}

            <Box sx={{ mt: SPACING.lg }}>
              {invoices.length > 0 ? (
                <Invoices invoices={invoices} removeInvoice={handleRemoveInvoice} />
              ) : (
                <Box sx={{ textAlign: 'center', py: SPACING.xl }}>
                  <Typography
                    variant="h6"
                    sx={{ color: COLORS.text.secondary, mb: SPACING.md }}
                  >
                    Keine Rechnungen vorhanden
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.light }}>
                    Erstelle deine erste Rechnung mit dem Button oben
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      <NotificationDisplay notification={notification} onClose={closeNotification} />
    </>
  );
};

export default Home;