
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/our-work/data-mrv-engine",
        destination: "/work/data-mrv-engine",
        permanent: true, // Triggers a clean 301 Permanent Redirect
      },
    ];
  },
};

export default nextConfig;