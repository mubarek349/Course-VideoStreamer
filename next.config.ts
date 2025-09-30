import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['@prisma/client'],
  experimental: {
    // Remove deprecated serverComponentsExternalPackages
  },
};

export default nextConfig;
