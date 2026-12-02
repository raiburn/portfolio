import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Only ship the Stylhero components a page actually uses.
  experimental: { optimizePackageImports: ["@stylhero/ui"] },
};

export default nextConfig;
