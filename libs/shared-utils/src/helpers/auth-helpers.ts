import { sessionAuthStorage, type PortalType } from './cookie-auth-storage';

export const logoutUser = (portal: PortalType) => {
  // Clear session storage
  sessionAuthStorage.clearCredentials(portal);
  
  // Redirect to login page
  const loginPath = '/auth/signin';
  window.location.href = loginPath;
};

export const isUserAuthenticated = (portal: PortalType): boolean => {
  return sessionAuthStorage.isAuthenticated(portal);
};

export const getCurrentUser = (portal: PortalType) => {
  return sessionAuthStorage.getUserInfo(portal);
};

export const getCurrentToken = (portal: PortalType) => {
  return sessionAuthStorage.getToken(portal);
};