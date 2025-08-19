"use client";
import { useState, useCallback } from 'react';
import { useLoading } from '../components/LoadingContext';

interface ApiState<T> {
  data: T | null;
  error: string | null;
}

export function useApiWithLoader<T>() {
  const { setLoading } = useLoading();
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    error: null,
  });

  const execute = useCallback(async (apiCall: () => Promise<T>) => {
    setLoading(true);
    setState({ data: null, error: null });
    
    try {
      const result = await apiCall();
      setState({ data: result, error: null });
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setState({ data: null, error: errorMessage });
      throw error;
    } finally {
      setLoading(false);
    }
  }, [setLoading]);

  return {
    ...state,
    execute,
  };
}