import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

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

// Old WordPress addresses that had real content, so visitors and search engines land on the nearest new page
// after dlife360.com moves to this site. The theme demo pages (/shop, /product/*, /portfolio/*, /services/*) are
// not redirected on purpose and will show the normal "not found" page.
// NOT redirected yet, waiting on the team: /digital-marketing-strategist-kochi (a personal page for Aravind JS).
const oldSiteRedirects = [
  { source: "/blog-list", destination: "/blog" },
  { source: "/agency-partners", destination: "/for-agencies" },
  { source: "/services-creative", destination: "/" },
  // The five 2022 posts, which all lived at /YYYY/MM/DD/post-name/.
  { source: "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug", destination: "/blog" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return oldSiteRedirects.map((r) => ({ ...r, permanent: true }));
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
