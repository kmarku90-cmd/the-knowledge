
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
      {
        source: "/lajmet/technology-changing-our-lives",
        destination: "/teknologji/technology-changing-our-lives",
        permanent: true,
      },
      {
        source: "/lajmet/importance-of-continuous-learning",
        destination: "/edukim/importance-of-continuous-learning",
        permanent: true,
      },
      {
        source: "/lajmet/understanding-the-digital-economy",
        destination: "/ekonomi/understanding-the-digital-economy",
        permanent: true,
      },
      {
        source: "/lajmet/ideas-shaping-tomorrow",
        destination: "/shkence/ideas-shaping-tomorrow",
        permanent: true,
      },
    ];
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
