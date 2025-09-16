import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // output: 'export',
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

export default nextConfig;
