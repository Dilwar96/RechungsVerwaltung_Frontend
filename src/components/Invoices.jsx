import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  TableContainer,
  Paper,
  Box,
} from '@mui/material';
import { COLORS, BORDER_RADIUS } from '../constants/theme';

const STATUS_CONFIG = {
  pending: { label: 'Ausstehend', bgcolor: '#fff3cd', color: '#856404' },
  completed: { label: 'Erledigt', bgcolor: '#d4edda', color: '#155724' },
};

const InvoiceTableRow = ({ invoice, onRemove }) => {
  const status = STATUS_CONFIG[invoice.action] || STATUS_CONFIG.pending;

  return (
    <TableRow
      sx={{
        '&:hover': { bgcolor: COLORS.bg.lighter },
        '&:last-child td, &:last-child th': { border: 0 },
      }}
    >
      <TableCell sx={{ fontWeight: 500 }}>{invoice.vendor}</TableCell>
      <TableCell sx={{ fontWeight: 500 }}>{invoice.product}</TableCell>
      <TableCell align="right" sx={{ fontWeight: 600, color: COLORS.secondary }}>
        €{parseFloat(invoice.amount).toFixed(2)}
      </TableCell>
      <TableCell sx={{ fontWeight: 500 }}>{invoice.date}</TableCell>
      <TableCell>
        <Box
          sx={{
            display: 'inline-block',
            px: 2,
            py: 0.5,
            bgcolor: status.bgcolor,
            color: status.color,
            borderRadius: BORDER_RADIUS,
            fontSize: '0.85rem',
            fontWeight: 600,
          }}
        >
          {status.label}
        </Box>
      </TableCell>
      <TableCell align="center">
        <Button
          variant="contained"
          color="success"
          size="small"
          onClick={() => onRemove(invoice.id)}
          sx={{ fontWeight: 600 }}
        >
          Erledigt
        </Button>
      </TableCell>
    </TableRow>
  );
};

const Invoices = ({ invoices, removeInvoice }) => {
  const hasInvoices = invoices && Array.isArray(invoices) && invoices.length > 0;

  return (
    <TableContainer component={Paper} sx={{ borderRadius: BORDER_RADIUS, boxShadow: 2 }}>
      <Table sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow sx={{ bgcolor: COLORS.primary }}>
            <TableCell sx={{ color: 'white', fontWeight: 700 }}>Lieferant</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 700 }}>Produkt</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 700 }} align="right">
              Betrag (€)
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 700 }}>Datum</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 700 }}>Status</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 700 }} align="center">
              Aktion
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {hasInvoices ? (
            invoices.map((invoice) => (
              <InvoiceTableRow
                key={invoice.id}
                invoice={invoice}
                onRemove={removeInvoice}
              />
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4 }}>
                <Typography sx={{ color: COLORS.text.light }}>
                  Noch keine Rechnungen vorhanden
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default Invoices;