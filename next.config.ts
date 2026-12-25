import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/webmail",
        destination: "https://mail.zoho.com",
        permanent: false,
      },
      {
        source: "/webmail/:path*",
        destination: "https://mail.zoho.com",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;