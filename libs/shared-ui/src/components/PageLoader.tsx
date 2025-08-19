"use client";
import React, { useEffect } from 'react';
import { useLoading } from './LoadingContext';

interface PageLoaderProps {
  loading?: boolean;
  children: React.ReactNode;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ loading = false, children }) => {
  const { setLoading } = useLoading();

  useEffect(() => {
    setLoading(loading);
    return () => setLoading(false);
  }, [loading, setLoading]);

  return <>{children}</>;
};