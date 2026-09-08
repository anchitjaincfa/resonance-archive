import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BUILD_YEAR: process.env.BUILD_YEAR ?? "2026",
  },
};

export default nextConfig;
