import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: { inlineCss: true },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.scdn.co',
        pathname: '/image/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  compress: true,
};

export default nextConfig;
