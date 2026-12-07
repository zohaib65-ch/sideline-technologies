import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is deployed as a fully static export (matches the current
  // production setup). Remove `output` to run on a Node/Vercel server and
  // re-enable on-demand image optimization.
  output: "export",
  outputFileTracingRoot: __dirname,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
