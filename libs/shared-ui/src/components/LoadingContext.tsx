"use client";
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { PulseLoader } from 'react-spinners';
import { Box, Backdrop } from '@mui/material';

interface LoadingContextType {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  showPageLoader: () => void;
  hidePageLoader: () => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
};

interface LoadingProviderProps {
  children: ReactNode;
}

export const LoadingProvider: React.FC<LoadingProviderProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);

  const setLoading = (loading: boolean) => {
    setIsLoading(loading);
  };

  const showPageLoader = () => setIsLoading(true);
  const hidePageLoader = () => setIsLoading(false);

  return (
    <LoadingContext.Provider value={{ isLoading, setLoading, showPageLoader, hidePageLoader }}>
      {children}
      <Backdrop
        sx={{
          color: '#fff',
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: 'rgba(249, 251, 252, 0.8)'
        }}
        open={isLoading}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2
          }}
        >
          <PulseLoader color="#1976d2" size={30} />
        </Box>
      </Backdrop>
    </LoadingContext.Provider>
  );
};