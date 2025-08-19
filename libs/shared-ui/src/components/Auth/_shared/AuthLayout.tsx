'use client';
import React from 'react';
import { Box } from '@mui/material';

type AuthLayoutProps = {
  header?: React.ReactNode;
  children: React.ReactNode;      // main content (form)
  footer?: React.ReactNode;
  right?: React.ReactNode;        // right side panel (e.g., image)
};

export default function AuthLayout({ header, children, footer, right }: AuthLayoutProps) {
  return (
    <Box sx={{ display: 'flex', bgcolor: '#fff', position: 'relative', minHeight: '100vh' }}>
      {/* Subtle background overlay */}
      <Box
        sx={{
          position: 'absolute', inset: 0,
          backgroundImage: "url('/login_bg.svg')",
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.1, zIndex: 0,
        }}
      />
      {/* Left column */}
      <Box
        sx={{
          flex: 1.1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: 2, py: 1,
          position: 'relative', zIndex: 1,
        }}
      >
        {/* header slot */}
        {header ? <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>{header}</Box> : null}

        {/* main slot */}
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          {children}
        </Box>

        {/* footer slot */}
        {footer ? <Box sx={{ width: '100%' }}>{footer}</Box> : null}
      </Box>

      {/* Right slot */}
      {right ? (
        <Box
          sx={{
            display: { xs: 'none', lg: 'flex' },
            flex: 1,
            alignSelf: 'stretch',
            mt: '30px',
            mb: '30px',
            position: 'relative',
            borderRadius: '24px',
            overflow: 'hidden',
            zIndex: 1,
          }}
        >
          {right}
        </Box>
      ) : null}
    </Box>
  );
}
