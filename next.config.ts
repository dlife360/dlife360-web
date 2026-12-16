import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";
import { removedAgencySlugs, renamedAgencySlugs } from "./content/agency-slug-changes";

// Names of the files in public/images, so pages can show a placeholder for any image not supplied yet.
const imageDir = path.join(process.cwd(), "public/images");
const availableImages = fs.existsSync(imageDir) ? fs.readdirSync(imageDir).join(",") : "";

// Browser-side protections sent with every page. These stop the site being framed by other sites (clickjacking),
// stop browsers guessing file types, limit what is shared when visitors click away, and turn off unused features.
// A full script allow-list (CSP) is added once the spam-check widget and analytics are chosen.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Send the Vercel address to the real domain so only dlife360.com serves pages. /api is left out so that
  // webhooks still pointing at the old address keep working (they may not follow redirects).
  async redirects() {
    return [
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "dlife360-web\\.vercel\\.app" }],
        destination: "https://dlife360.com/:path",
        permanent: true,
      },
      // Deleted duplicate profiles and renamed slugs keep working for visitors and Google.
      ...Object.entries({ ...removedAgencySlugs, ...renamedAgencySlugs }).map(([from, to]) => ({
        source: `/agencies/${from}`,
        destination: `/agencies/${to}`,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  env: { AVAILABLE_IMAGES: availableImages },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 92], remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] },
  experimental: {
    // Matches the 4 MB upload cap in lib/forms/files.ts (Vercel rejects bodies over 4.5 MB anyway). A big limit would
    // only let one visitor tie up server memory with huge requests.
    serverActions: { bodySizeLimit: "5mb" },
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
