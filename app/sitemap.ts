import type { MetadataRoute } from "next";
import { blogPageCount } from "@/lib/blog";
import { getAgencies, getPageSlugs, getPosts } from "@/lib/cms";
import { showDates } from "@/content/posts";
import { absolute } from "@/lib/jsonld";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [agencies, posts, pageSlugs] = await Promise.all([getAgencies(), getPosts(), getPageSlugs()]);
  const blogPages = blogPageCount(posts);
  const fixed = ["/", "/agencies", "/about", "/for-brands", "/for-agencies", "/get-matched", "/list-your-agency", "/blog", "/contact", "/contribute", "/privacy", "/terms"];
  const paged = Array.from({ length: blogPages - 1 }, (_, i) => `/blog/page/${i + 2}`);
  return [
    ...[...fixed, ...paged, ...pageSlugs.map((s) => `/${s}`)].map((path) => ({ url: absolute(path) })),
    ...agencies.map((a) => ({ url: absolute(`/agencies/${a.slug}`) })),
    ...posts.map((p) => ({ url: absolute(`/blog/${p.slug}`), ...(showDates && { lastModified: p.date }) })),
  ];
}
