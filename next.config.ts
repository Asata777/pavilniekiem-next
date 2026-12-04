import type { NextConfig } from 'next';
const config: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['192.168.31.79'],
  // turbopack: { rules: { '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' } } },
  // Reduce memory usage during build
  experimental: {
    optimizePackageImports: ['feather-icons-react'],
  },
  // Disable source maps in production to save memory
  productionBrowserSourceMaps: false,
  // Skip TypeScript type checking during build (do it in CI separately)
  typescript: {
    ignoreBuildErrors: true,
  },
};
export default config;
