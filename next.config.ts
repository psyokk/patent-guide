import type { NextConfig } from "next";

// GitHub Pages는 https://<user>.github.io/<repo>/ 경로에서 서비스되므로
// 배포 빌드에서만 PAGES_BASE_PATH(예: /patent-guide)를 붙인다.
const basePath = process.env.PAGES_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
