import type { NextConfig } from "next";
import { LEGACY_LESSON_MAP } from "./lib/legacy-lessons";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return Object.entries(LEGACY_LESSON_MAP).flatMap(([oldId, newId]) => [
      {
        source: `/lessons/${oldId}`,
        destination: `/lessons/${newId}`,
        permanent: true,
      },
      {
        source: `/en/lessons/${oldId}`,
        destination: `/en/lessons/${newId}`,
        permanent: true,
      },
    ]);
  },
};

export default nextConfig;
