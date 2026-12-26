import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/Terms%20&%20Conditions.pdf", destination: "/terms-and-conditions.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
