import type { NextConfig } from "next";

const publicAssetCache = [
  {
    key: "Cache-Control",
    value: "public, max-age=86400, stale-while-revalidate=604800",
  },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  outputFileTracingRoot: __dirname,
  turbopack: { root: __dirname },
  async headers() {
    return [
      { source: "/assets/:path*", headers: publicAssetCache },
      { source: "/screenshots/:path*", headers: publicAssetCache },
      { source: "/:file(favicon\\.png|og-image\\.png)", headers: publicAssetCache },
    ];
  },
};

export default nextConfig;
