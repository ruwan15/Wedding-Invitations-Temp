import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/wedding-1",
  assetPrefix: "/wedding-1/",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;