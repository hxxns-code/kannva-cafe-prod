import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  experimental: {
    globalNotFound: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
