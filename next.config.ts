import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "authjs.dev" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  serverExternalPackages: ["@auth/prisma-adapter", "@prisma/client", "bcryptjs"],
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
