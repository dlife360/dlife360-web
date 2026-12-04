import type { MetadataRoute } from "next";
import { absolute } from "@/lib/jsonld";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments must not be indexed.
  const preview = process.env.VERCEL_ENV === "preview";
  return {
    rules: preview ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/" },
    sitemap: absolute("/sitemap.xml"),
  };
}
