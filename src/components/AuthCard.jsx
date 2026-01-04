import { Box, Button, TextField, Typography, Card, CardContent } from '@mui/material';
import { COLORS, BORDER_RADIUS, SPACING } from '../constants/theme';

export const AuthCard = ({
  title,
  children,
  onSubmit,
  loading = false,
  submitText = 'Senden',
  footer = null,
  error = '',
  sx = {},
}) => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <Card
        sx={{
          width: '100%',
          maxWidth: 400,
          boxShadow: 3,
          borderRadius: BORDER_RADIUS,
          ...sx,
        }}
      >
        <CardContent sx={{ p: SPACING.xl }}>
          <Typography
            variant="h4"
            sx={{
              mb: SPACING.lg,
              fontWeight: 700,
              textAlign: 'center',
              color: COLORS.text.primary,
            }}
          >
            {title}
          </Typography>

          {children}

          {error && (
            <Typography
              color="error"
              sx={{
                mb: SPACING.md,
                p: SPACING.sm,
                bgcolor: '#ffebee',
                borderRadius: BORDER_RADIUS,
                fontSize: '0.9rem',
              }}
            >
              {error}
            </Typography>
          )}

          <Button
            fullWidth
            variant="contained"
            onClick={onSubmit}
            disabled={loading}
            sx={{
              py: 1.5,
              fontWeight: 600,
              fontSize: '1rem',
              borderRadius: BORDER_RADIUS,
              mb: SPACING.md,
            }}
          >
            {submitText}
          </Button>

          {footer && <Box>{footer}</Box>}
        </CardContent>
      </Card>
    </Box>
  );
};
