import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Lets a production build run in a separate folder while `npm run dev` is running.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
