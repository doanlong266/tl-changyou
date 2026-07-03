import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i0.cy.com",
        pathname: "/tlhj/**",
      },
      {
        protocol: "https",
        hostname: "files2.changyou.com",
        pathname: "/vc/tlhj/**",
      },
    ],
  },
};

export default nextConfig;
