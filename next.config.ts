import type { NextConfig } from "next";

// Static export (tasteskill: a Next.js build is checked as its built page, out/index.html).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
