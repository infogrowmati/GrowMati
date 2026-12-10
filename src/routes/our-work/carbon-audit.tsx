import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/our-work/carbon-audit",
        destination: "/work/carbon-audit",
        permanent: true, // Triggers a clean 301 Permanent Redirect
      },
    ];
  },
};

export default nextConfig;
