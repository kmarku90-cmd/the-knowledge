
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [new URL("https://cdn.sanity.io/images/**")],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,

  async redirects() {
    return [
      {
        source: "/lajmet",
        destination: "/lajme",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
