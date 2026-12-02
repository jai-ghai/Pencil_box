import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Cap the srcset so a phone does not download a 1920px+ product photo.
    // The wordmark uses imageSizes (128/256), which this list does not change.
    deviceSizes: [640, 750, 828, 1080, 1200],
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com", pathname: "/**" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: "security",
    optimizePackageImports: ["antd", "@ant-design/icons"],
  },
  outputFileTracingIncludes: {
    "/*": ["src/lib/register-covers/*.jpg"],
  },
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
