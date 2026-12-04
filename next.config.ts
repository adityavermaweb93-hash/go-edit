import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sdscraneservices.in",
      },
      {
        protocol: "https",
        hostname: "**.sdscraneservices.in",
      },
    ],
  },
};

export default nextConfig;
