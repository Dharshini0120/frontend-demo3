/* eslint-disable @typescript-eslint/no-require-imports */
// @ts-check

// Nx helpers
const { composePlugins, withNx } = require('@nx/next');
// Bundle analyzer (enable via ANALYZE=true)
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  nx: {
    svgr: false,
  },

  // Performance optimizations
  experimental: {
    // Safe to keep; helps trim bundle by auto-importing specific entry points
    optimizePackageImports: ['@mui/material', '@mui/icons-material', 'lucide-react'],
  },

  compiler: {
    // Remove console.* calls in production builds
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // NOTE: Do NOT set swcMinify — it’s always on in modern Next.js.
  // swcMinify: true, // ❌ causes "Unrecognized key(s)" warning

  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
  },

  // Gzip compression
  compress: true,

  // Bundle splitting tweaks
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
          mui: {
            test: /[\\/]node_modules[\\/]@mui[\\/]/,
            name: 'mui',
            chunks: 'all',
          },
        },
      };
    }
    return config;
  },
};

// Compose Nx + Bundle Analyzer cleanly and export once
module.exports = composePlugins(
  withNx,
  // Wrap the composed config with bundle analyzer when ANALYZE=true
  (config) => withBundleAnalyzer(config),
)(nextConfig);
