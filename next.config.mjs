/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Prefer WebP over AVIF so on-demand sharp encoding stays fast on CPU without stalling navigation
    formats: ['image/webp'],
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'puppy.instabizweb.com',
      },
    ],
  },
};

export default nextConfig;
