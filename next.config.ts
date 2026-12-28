import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ["127.0.0.1", "192.168.1.*"],
  async redirects() {
    return [
      { source: "/lab/andy", destination: "/lab/suro", permanent: true },
      { source: "/lab/mic-up", destination: "/lab/poised", permanent: true },
      {
        source: "/lab/figma-code-layers",
        destination: "/lab/educational-videos#figma-code-layers",
        permanent: true,
      },
      {
        source: "/lab/figma-skill",
        destination: "/lab/educational-videos#figma-skill",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
