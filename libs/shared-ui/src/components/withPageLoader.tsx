"use client";
import React, { useState, useEffect } from 'react';
import { PageLoader } from './PageLoader';

interface WithPageLoaderOptions {
  initialDelay?: number;
  minLoadingTime?: number;
}

export function withPageLoader<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: WithPageLoaderOptions = {}
) {
  const { initialDelay = 500, minLoadingTime = 800 } = options;

  return function PageLoaderWrapper(props: P) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const startTime = Date.now();
      
      const timer = setTimeout(() => {
        const elapsed = Date.now() - startTime;
        const remainingTime = Math.max(0, minLoadingTime - elapsed);
        
        setTimeout(() => {
          setLoading(false);
        }, remainingTime);
      }, initialDelay);

      return () => clearTimeout(timer);
    }, []);

    return (
      <PageLoader loading={loading}>
        <WrappedComponent {...props} />
      </PageLoader>
    );
  };
}