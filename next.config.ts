import { NextConfig } from "next";
// Importing the file to validate env during build
import "./src/env";

const nextConfig = {
  // Add transpilePackages to handle packages with TypeScript source
  transpilePackages: ["convex-helpers"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.clerk.com",
      },
    ],
  },
} satisfies NextConfig;

export default nextConfig;
