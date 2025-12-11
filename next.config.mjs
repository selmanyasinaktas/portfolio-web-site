import nextIntlPlugin from 'next-intl/plugin';

const createNextIntlPlugin = nextIntlPlugin();

const nextConfig = createNextIntlPlugin({
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '**', // Tüm yolları kapsar
      },
    ],
  },
});

export default nextConfig;
