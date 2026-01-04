import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../constants/api';

// Erstelle Axios-Instanz mit Standard-Konfiguration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Auth Endpoints
 */

export const registerUser = async (payload) => {
  try {
    const res = await apiClient.post(API_ENDPOINTS.auth.register, payload);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (payload) => {
  try {
    const res = await apiClient.post(API_ENDPOINTS.auth.login, payload);
    // Extrahiere Token aus Response
    return res.data.token || res.data;
  } catch (error) {
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    await apiClient.post(API_ENDPOINTS.auth.logout);
  } catch (error) {
    // Logout ist idempotent, Fehler können ignoriert werden
  }
};

/**
 * Invoice Endpoints
 */

export const SaveInvoice = async (payload) => {
  try {
    return await apiClient.post(API_ENDPOINTS.invoices.create, payload);
  } catch (error) {
    throw error;
  }
};

export const getAllInvoice = async () => {
  try {
    return await apiClient.get(API_ENDPOINTS.invoices.list);
  } catch (error) {
    throw error;
  }
};

export const deleteInvoice = async (id) => {
  try {
    return await apiClient.delete(API_ENDPOINTS.invoices.delete(id));
  } catch (error) {
    throw error;
  }
};