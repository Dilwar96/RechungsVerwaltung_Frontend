import { useState, useCallback } from 'react';
import { getAllInvoice, deleteInvoice } from '../services/api';

/**
 * Custom Hook für Invoice-Verwaltung
 * Verwaltet Invoice-List und Update-Funktionen
 */
export const useInvoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchInvoices = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getAllInvoice();
      setInvoices(response.data || []);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Fehler beim Laden der Rechnungen';
      setError(errorMessage);
      setInvoices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const removeInvoice = useCallback(
    async (id) => {
      try {
        await deleteInvoice(id);
        setInvoices((prevInvoices) => prevInvoices.filter((invoice) => invoice.id !== id));
      } catch (err) {
        const errorMessage = err.response?.data?.message || 'Fehler beim Löschen der Rechnung';
        setError(errorMessage);
      }
    },
    []
  );

  return {
    invoices,
    setInvoices,
    loading,
    error,
    fetchInvoices,
    removeInvoice,
  };
};
