import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray lockfile in the home directory would otherwise be picked as the workspace root.
  turbopack: { root: __dirname },
  async redirects() {
    return [{ source: "/blog", destination: "/writing", permanent: true }];
  },
};

export default nextConfig;
