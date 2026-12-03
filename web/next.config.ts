import type { NextConfig } from "next";

// Fully static export (out/). No server: security headers and redirects live in
// public/_headers and public/_redirects, which Cloudflare Pages applies.
const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
