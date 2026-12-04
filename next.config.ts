import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// Names of the files in public/images, so pages can show a placeholder for any image not supplied yet.
const imageDir = path.join(process.cwd(), "public/images");
const availableImages = fs.existsSync(imageDir) ? fs.readdirSync(imageDir).join(",") : "";

const nextConfig: NextConfig = {
  env: { AVAILABLE_IMAGES: availableImages },
  images: { formats: ["image/avif", "image/webp"] },
  experimental: {
    // Case study uploads: up to 3 PDFs of 10 MB each plus a 2 MB logo.
    serverActions: { bodySizeLimit: "34mb" },
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
