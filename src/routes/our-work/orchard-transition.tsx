import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/our-work/orchard-transition",
        destination: "/work/Orchard-transition",
        permanent: true, // Triggers a clean 301 Permanent Redirect
      },
    ];
  },
};

export default nextConfig;