'use client';
import { Box, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import type { SxProps, Theme } from '@mui/material/styles';

type Props = {
  children?: ReactNode;
  sx?: SxProps<Theme>;
};

export default function AuthFooterNote({
  children = 'Join our platform to securely manage your healthcare facility, collaborate with your team, and access tools that enhance patient care.',
  sx,
}: Props) {
  return (
    <Box mb={{ sm: 0, xl: 3 }} position="relative" zIndex={1}>
      <Typography
        sx={{
          color: '#6B7280',
          textAlign: 'center',
          maxWidth: '90%',
          mx: 'auto',
          lineHeight: 1.2,
          fontSize: 'clamp(9px,1vw,16px)',  // match Sign In
          ...sx,
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}
