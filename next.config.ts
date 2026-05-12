import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/apex-plumbing-demo",
  images: { unoptimized: true },
};

export default nextConfig;
