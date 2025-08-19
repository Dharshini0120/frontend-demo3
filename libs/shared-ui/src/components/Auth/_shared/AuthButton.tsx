'use client';
import { Button, CircularProgress } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';

type Props = {
  text: string;
  loadingText?: string;
  loading?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  sx?: SxProps<Theme>;
};

export default function AuthButton({
  text,
  loadingText,
  loading,
  disabled,
  type = 'submit',
  fullWidth = true,
  sx,
}: Props) {
  return (
    <Button
      fullWidth={fullWidth}
      variant="contained"
      type={type}
      disabled={disabled || loading}
      sx={{
        backgroundColor: '#4285F4',
        fontWeight: 600,
        textTransform: 'none',
        borderRadius: '8px',
        py: { sm: 0.8, xl: 2 },                  // match Sign In
        fontSize: 'clamp(12px,1.5vw,14px)',      // match Sign In
        width: fullWidth ? '100%' : 'auto',
        maxWidth: '420px',
        mx: 'auto',
        '&:hover': { backgroundColor: '#3576e6' },
        ...sx,
      }}
    >
      {loading ? (
        <>
          {loadingText || text}
          <CircularProgress size={22} sx={{ color: '#fff', ml: 1 }} />
        </>
      ) : (
        text
      )}
    </Button>
  );
}
