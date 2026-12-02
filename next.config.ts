import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export for Cloudflare Pages (build output goes to /out)
  output: "export",
  images: {
    // No image optimization server on a static host
    unoptimized: true,
  },
  reactCompiler: true,
  turbopack: {
    // Pin the project root (a package-lock.json in the home folder confuses detection)
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
