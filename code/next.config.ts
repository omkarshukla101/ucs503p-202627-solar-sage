import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  // sharp's native libvips (.so) isn't picked up by output file tracing, so on
  // Vercel (linux-x64) image routes crash with ERR_DLOPEN_FAILED. Ship it explicitly.
  outputFileTracingIncludes: {
    "/api/**": [
      "./node_modules/@img/sharp-linux-x64/**/*",
      "./node_modules/@img/sharp-libvips-linux-x64/**/*",
    ],
  },
};

export default nextConfig;
