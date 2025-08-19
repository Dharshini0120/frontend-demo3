'use client';
import { useEffect } from 'react';

interface PerformanceOptimizerProps {
  preloadRoutes?: string[];
}

export const PerformanceOptimizer = ({ preloadRoutes = [] }: PerformanceOptimizerProps) => {
  useEffect(() => {
    // Preload critical routes
    preloadRoutes.forEach(route => {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = route;
      document.head.appendChild(link);
    });

    // Optimize images loading
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          img.src = img.dataset.src || '';
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));

    return () => {
      imageObserver.disconnect();
    };
  }, [preloadRoutes]);

  return null;
};