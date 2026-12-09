import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  sassOptions: {
    // Lets any module write `@use "abstracts" as *;` instead of long relative paths.
    loadPaths: [path.join(process.cwd(), "src/styles")],
  },

  async redirects() {
    return [
      // The app's entry point is the CIM module until a platform home exists.
      { source: "/", destination: "/cim", permanent: false },
      // Pre-refactor URLs.
      { source: "/prototype", destination: "/cim", permanent: true },
      { source: "/dashboard", destination: "/cim/dashboard", permanent: true },
    ];
  },
};

export default nextConfig;
