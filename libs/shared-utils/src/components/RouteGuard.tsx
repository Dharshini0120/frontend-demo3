"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { sessionAuthStorage, type PortalType } from '../helpers/cookie-auth-storage';

interface RouteGuardProps {
  children: React.ReactNode;
  portal: PortalType;
  requireAuth?: boolean;
  redirectTo?: string;
}

export const RouteGuard = ({ 
  children, 
  portal, 
  requireAuth = true, 
  redirectTo = '/auth/signin' 
}: RouteGuardProps) => {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setMounted(true);
    const authenticated = sessionAuthStorage.isAuthenticated(portal);
    setIsAuthenticated(authenticated);
    
    if (requireAuth && !authenticated) {
      router.replace(redirectTo);
    } else if (!requireAuth && authenticated) {
      router.replace('/dashboard');
    }
  }, [router, portal, requireAuth, redirectTo]);

  if (!mounted) {
    return null;
  }
  
  if (requireAuth && !isAuthenticated) return null;
  if (!requireAuth && isAuthenticated) return null;
  
  return <>{children}</>;
};