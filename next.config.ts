import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pins the workspace root to this repo — without it, Next.js can mistake
  // an unrelated pnpm-lock.yaml higher up the filesystem for the project root.
  outputFileTracingRoot: path.resolve(__dirname),
};

export default nextConfig;
