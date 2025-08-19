"use client";
import { useQuery, useMutation, QueryHookOptions, MutationHookOptions, OperationVariables } from '@apollo/client';
import { useLoading } from '@frontend/shared-ui';
import { useEffect } from 'react';

export function useQueryWithLoader<TData = any, TVariables extends OperationVariables = OperationVariables>(
  query: any,
  options?: QueryHookOptions<TData, TVariables>
) {
  const { setLoading } = useLoading();
  const result = useQuery<TData, TVariables>(query, options);

  useEffect(() => {
    setLoading(result.loading);
  }, [result.loading, setLoading]);

  return result;
}

export function useMutationWithLoader<TData = any, TVariables extends OperationVariables = OperationVariables>(
  mutation: any,
  options?: MutationHookOptions<TData, TVariables>
) {
  const { setLoading } = useLoading();
  
  const [mutateFunction, result] = useMutation<TData, TVariables>(mutation, {
    ...options,
    onCompleted: (data) => {
      setLoading(false);
      options?.onCompleted?.(data);
    },
    onError: (error) => {
      setLoading(false);
      options?.onError?.(error);
    }
  });

  const mutateWithLoader = async (variables?: TVariables) => {
    setLoading(true);
    try {
      return await mutateFunction({ variables });
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  return [mutateWithLoader, result] as const;
}