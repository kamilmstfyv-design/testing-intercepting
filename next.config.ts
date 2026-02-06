import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**', // Bu hissə bütün şəkillərə icazə verir
      },
    ],
  },
};

export default nextConfig;