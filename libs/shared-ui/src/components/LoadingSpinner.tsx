"use client";
import { Box } from '@mui/material';
import { PulseLoader } from 'react-spinners';

const LoadingSpinner = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f9fbfc'
      }}
    >
      <PulseLoader color="#1976d2" size={35} />
    </Box>
  );
};

export default LoadingSpinner;