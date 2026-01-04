import { useState } from 'react';

/**
 * Custom Hook für Auth-Verwaltung
 * Verwaltet Auth-State und bietet Login/Logout-Funktionen
 */
export const useAuth = () => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = (token) => {
    setAuth(token);
  };

  const logout = () => {
    setAuth(null);
  };

  const isAuthenticated = () => {
    return !!auth;
  };

  return {
    auth,
    setAuth,
    login,
    logout,
    isAuthenticated,
    loading,
    setLoading,
  };
};
