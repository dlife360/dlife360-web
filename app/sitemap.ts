import type { MetadataRoute } from "next";
import { agencies } from "@/content/agencies";
import { posts } from "@/content/posts";
import { blogPages } from "@/lib/blog";
import { absolute } from "@/lib/jsonld";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["/", "/agencies", "/about", "/for-brands", "/for-agencies", "/get-matched", "/list-your-agency", "/blog", "/contact", "/contribute", "/privacy", "/terms"];
  const paged = Array.from({ length: blogPages - 1 }, (_, i) => `/blog/page/${i + 2}`);
  return [
    ...[...fixed, ...paged].map((path) => ({ url: absolute(path) })),
    ...agencies.map((a) => ({ url: absolute(`/agencies/${a.slug}`) })),
    ...posts.map((p) => ({ url: absolute(`/blog/${p.slug}`), lastModified: p.date })),
  ];
}
