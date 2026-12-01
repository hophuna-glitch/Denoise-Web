import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

// STATIC_EXPORT=1 (do `npm run export` đặt): xuất web tĩnh ra thư mục out/ để đăng lên Cloudflare Pages.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStatic
    ? { output: "export", images: { unoptimized: true } }
    : { images: { localPatterns: [{ pathname: "/api/media/file/**" }] } }),
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      ".cjs": [".cts", ".cjs"],
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".mjs": [".mts", ".mjs"],
    };
    return webpackConfig;
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
