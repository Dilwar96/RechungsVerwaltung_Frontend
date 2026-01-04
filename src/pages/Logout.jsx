import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { logoutUser } from "../services/api";

const Logout = ({ setAuth }) => {
  const navigate = useNavigate();

  useEffect(() => {
    logoutUser();
    setAuth(null);
    // Nach 1 Sekunde zur Login-Seite navigieren
    setTimeout(() => navigate('/login'), 1000);
  }, [setAuth, navigate]);

  return (
    <Box sx={{ mt: 4, textAlign: 'center' }}>
      <Typography variant="h5">Du bist ausgeloggt. Weiterleitung zur Login-Seite...</Typography>
    </Box>
  );
};

export default Logout;
