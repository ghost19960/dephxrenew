import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'dist',
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Required for static export, as Next.js's default image optimization requires a server.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
