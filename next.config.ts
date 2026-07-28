import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
    // Next.js 16 requires custom quality values to be allow-listed here
    qualities: [75, 85, 88, 90, 95],
  },
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
  // Allow local network IP access for testing on mobile devices
  allowedDevOrigins: ["localhost:3000", "10.201.128.93", "*.local"],
};

export default nextConfig;
