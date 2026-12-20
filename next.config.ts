import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "1"; // npm run build:static -> thư mục out/ để tải lên public_html

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export" as const, trailingSlash: true, images: { unoptimized: true } } : {}),
  /* config options here */
  // Các tùy chọn này chưa hỗ trợ output: "export"
  ...(staticExport ? {} : { cacheComponents: true, partialPrefetching: true }),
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
