import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Development only: lets phones and tablets on the same Wi-Fi open the dev
  // server (http://192.168.x.x:3000) to test the site and Razorpay checkout.
  // Without this the page never finishes loading on those devices.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // The photos never change once published, so optimised copies are kept
    // for a month instead of being remade every few hours.
    minimumCacheTTL: 31 * 24 * 60 * 60,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Stops other sites showing this one inside a frame (clickjacking).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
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
