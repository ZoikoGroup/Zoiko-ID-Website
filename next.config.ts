import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // REMOVED for static hosting: cacheComponents and partialPrefetching.
  // They rely on a Next.js server, which a static export does not have.
};

export default nextConfig;
