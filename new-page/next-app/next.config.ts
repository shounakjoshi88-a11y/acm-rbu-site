import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // hide the Next.js dev badge in the corner while running `npm run dev`
  devIndicators: false,
  // `npm run build` writes a plain static site to out/
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
