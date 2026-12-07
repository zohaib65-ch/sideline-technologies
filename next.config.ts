import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is deployed as a fully static export (matches the current
  // production setup). Remove `output` to run on a Node/Vercel server and
  // re-enable on-demand image optimization.
  output: "export",
  // Lets a check build run beside the dev server without sharing .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  outputFileTracingRoot: __dirname,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    // Each language has its own root layout, so the 404 page needs its own <html>.
    globalNotFound: true,
  },
};

export default nextConfig;
