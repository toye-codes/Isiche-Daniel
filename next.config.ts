import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["ffmpeg-static"],

  turbopack: {
    root: process.cwd(),
  },
  outputFileTracingIncludes: {
    "/api/admin/audio-preview": ["./node_modules/ffmpeg-static/ffmpeg*"],
  },
};

export default nextConfig;
