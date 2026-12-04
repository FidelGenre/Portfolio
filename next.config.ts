import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Only compile the icons actually imported instead of whole react-icons packs.
    optimizePackageImports: ["react-icons"],
  },
};

export default nextConfig;
