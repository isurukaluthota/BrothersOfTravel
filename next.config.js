/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // ESLint 8 + eslint-config-next produces a circular JSON warning in the
    // Next.js build runner; run `npm run lint` for linting separately.
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
}

module.exports = nextConfig
