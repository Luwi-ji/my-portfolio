import type { NextConfig } from "next";

const repo = "my-portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath: `/${repo}`,
  assetPrefix: `/${repo}/`,
  pageExtensions: ["js", "jsx", "ts", "tsx"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
