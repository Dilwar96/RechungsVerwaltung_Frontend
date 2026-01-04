import { Box, Button, TextField, Typography, Card, CardContent } from '@mui/material';
import { useState } from 'react';
import { SaveInvoice } from '../services/api';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { validateRequiredFields } from '../utils/errorHandler';
import { getDetailedErrorMessage, getSuccessMessage, getFieldValidationError } from '../utils/messageHandler';
import { useNotification } from '../hooks/useNotification';
import { NotificationDisplay } from '../components/NotificationDisplay';

const DEFAULT_INVOICE = {
  vendor: '',
  product: '',
  amount: 0,
  date: '',
  action: 'pending',
};

const AddInvoice = ({ setAddInvoice }) => {
  const { notification, closeNotification, showSuccess, showError, showWarning } = useNotification();
  
  const [invoice, setInvoice] = useState(DEFAULT_INVOICE);
  const [loading, setLoading] = useState(false);

  const handleValueChange = (e) => {
    const { name, value } = e.target;
    setInvoice((prev) => ({
      ...prev,
      [name]: name === 'amount' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleAddInvoice = async () => {
    // Validierung
    if (!validateRequiredFields(invoice)) {
      const validationError = getFieldValidationError(invoice);
      showWarning(validationError);
      return;
    }

    setLoading(true);

    try {
      await SaveInvoice(invoice);
      
      // Erfolgreiche Speicherung
      const successMsg = getSuccessMessage('invoice_created');
      showSuccess(successMsg);
      
      // Reset Form nach kurzer Verzögerung
      setTimeout(() => {
        setInvoice(DEFAULT_INVOICE);
        setAddInvoice(false);
      }, 1000);
    } catch (err) {
      // Fehlerbehandlung
      const errorDetails = getDetailedErrorMessage(err, 'invoice');
      showError(errorDetails);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setInvoice(DEFAULT_INVOICE);
    setAddInvoice(false);
  };

  return (
    <>
      <Card sx={{ borderRadius: BORDER_RADIUS, boxShadow: 2, mb: SPACING.lg }}>
        <CardContent sx={{ p: SPACING.lg }}>
          <Typography
            variant="h6"
            sx={{ mb: SPACING.lg, fontWeight: 700, color: COLORS.text.primary }}
          >
            Neue Rechnung erstellen
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: SPACING.md,
              mb: SPACING.md,
            }}
          >
            <TextField
              fullWidth
              label="Lieferant"
              placeholder="z.B. Firma XYZ"
              onChange={handleValueChange}
              name="vendor"
              value={invoice.vendor}
              autoComplete="off"
              variant="outlined"
              disabled={loading}
            />
            <TextField
              fullWidth
              label="Produkt"
              placeholder="z.B. Beratung"
              onChange={handleValueChange}
              name="product"
              value={invoice.product}
              autoComplete="off"
              variant="outlined"
              disabled={loading}
            />
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: SPACING.md,
              mb: SPACING.lg,
            }}
          >
            <TextField
              fullWidth
              label="Betrag (Euro)"
              placeholder="0.00"
              type="number"
              onChange={handleValueChange}
              name="amount"
              value={invoice.amount}
              autoComplete="off"
              variant="outlined"
              disabled={loading}
              inputProps={{ step: '0.01', min: '0' }}
            />
            <TextField
              fullWidth
              label="Datum"
              type="date"
              onChange={handleValueChange}
              name="date"
              value={invoice.date}
              autoComplete="off"
              variant="outlined"
              disabled={loading}
              InputLabelProps={{ shrink: true }}
            />
          </Box>

          <Box sx={{ display: 'flex', gap: SPACING.md }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleAddInvoice}
              disabled={loading}
              sx={{ fontWeight: 600 }}
            >
              {loading ? 'Wird gespeichert...' : 'Rechnung erstellen'}
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={handleCancel}
              disabled={loading}
            >
              Abbrechen
            </Button>
          </Box>
        </CardContent>
      </Card>

      <NotificationDisplay notification={notification} onClose={closeNotification} />
    </>
  );
};

export default AddInvoice;