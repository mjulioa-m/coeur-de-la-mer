import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'b2ctrendy.vtexassets.com',
      },
      {
        protocol: 'https',
        hostname: 'surticosmeticosb2c.vtexassets.com',
      },
      {
        protocol: 'https',
        hostname: 'www.magnacosmetics.co',
      },
      {
        protocol: 'https',
        hostname: 'maquillajealestilocelestial.com',
      },
      {
        protocol: 'https',
        hostname: 'www.collarela.com',
      },
      {
        protocol: 'https',
        hostname: 'dcdn-us.mitiendanube.com',
      },
      {
        protocol: 'https',
        hostname: 'apulsovirtualshop.com',
      },
      {
        protocol: 'https',
        hostname: 'catalinavivas.com',
      },
    ],
  },
};

export default nextConfig;
