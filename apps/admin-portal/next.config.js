/* eslint-disable @typescript-eslint/no-require-imports */
// @ts-check

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { composePlugins, withNx } = require('@nx/next');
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
    optimizePackageImports: ['@mui/material', '@mui/icons-material', 'lucide-react'],
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // ❌ Remove: not a valid option in modern Next.js (SWC minify is always on)
  // swcMinify: true,

  // Optimize images
  images: {
    formats: ['image/webp', 'image/avif'],
  },

  // Enable gzip compression
  compress: true,

  // Optimize bundle splitting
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

// ✅ Compose Nx and Bundle Analyzer; export once
module.exports = composePlugins(
  withNx,
  (config) => withBundleAnalyzer(config)
)(nextConfig);
