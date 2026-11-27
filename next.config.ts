import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
  serverExternalPackages: ["ffmpeg-static"],

  turbopack: {
    root: process.cwd(),
  },
  outputFileTracingIncludes: {
    "/api/admin/audio-preview": ["./node_modules/ffmpeg-static/ffmpeg*"],
  },
};

export default nextConfig;
