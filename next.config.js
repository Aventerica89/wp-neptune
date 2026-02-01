/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // API route timeout for Claude API (can take 20-30s)
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb', // For base64 screenshot uploads
    },
  },

  // Webpack config for Node.js modules in API routes
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Allow fs module for file writing in API routes
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
