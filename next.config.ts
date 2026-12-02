import BuilderDevTools from "@builder.io/dev-tools/next";
import type { NextConfig } from "next";

const baseConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.builder.io',
      },
      {
        protocol: 'https',
        hostname: 'api.builder.io',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: '**.bynder.com',
      },
      {
        protocol: 'https',
        hostname: '**.getbynder.com',
      },
    ],
  },
};

// Disabled: @builder.io/dev-tools webpack plugin (<=1.103.3) crashes with
// "createDevTools() requires a TypeScript instance" and hangs the dev server.
// Re-enable once fixed upstream.
const nextConfig: NextConfig = BuilderDevTools({ enabled: false })(baseConfig);

export default nextConfig;
