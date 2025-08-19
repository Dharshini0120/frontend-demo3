export const formatDate = (date: Date) => date.toLocaleDateString();

// Export API utilities
export * from './api/api-client';
export * from './api/graphql-mutations';
export * from './config/api-config';

// Export auth storage
export { localAuthStorage as authStorage } from './helpers/local-auth-storage';
export { sessionAuthStorage } from './helpers/cookie-auth-storage';

// Export hooks
export { useAuthInit } from './hooks/use-auth-init';
export { useQueryWithLoader, useMutationWithLoader } from './hooks/use-graphql-with-loader';

// Export auth helpers
export * from './helpers/auth-helpers';

// Export components
export { RouteGuard } from './components/RouteGuard';
