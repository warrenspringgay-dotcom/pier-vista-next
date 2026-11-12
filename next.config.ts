import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "fishandchipsredcar.co.uk" }],
      destination: "https://www.fishandchipsredcar.co.uk/:path*",
      permanent: true,
    }];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
