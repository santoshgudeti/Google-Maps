/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Adding empty turbopack config to resolve the error
  // Original webpack config for mongoose compatibility
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals.push('mongoose');
    }
    return config;
  },
  // Empty turbopack config to silence the error
  turbopack: {},
}

export default nextConfig
