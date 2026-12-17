import type { MetadataRoute } from "next";
import { blogPageCount } from "@/lib/blog";
import { getAgencies, getPosts, getSitemapDocs } from "@/lib/cms";
import { showDates } from "@/content/posts";
import { absolute } from "@/lib/jsonld";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [agencies, posts, docs] = await Promise.all([getAgencies(), getPosts(), getSitemapDocs()]);
  // Last edit in Sanity for each agency, article and Studio page. Empty if Sanity is unreachable: entries then go out without dates.
  const updated = new Map((docs ?? []).map((d) => [`${d.type}:${d.slug}`, d.updated]));
  const lastModified = (key: string, fallback?: string) => {
    const date = updated.get(key) ?? fallback;
    return date ? { lastModified: date } : {};
  };
  // Studio pages marked "Hide from Google" are not in docs, so they are left out here.
  const pageSlugs = (docs ?? []).filter((d) => d.type === "page").map((d) => d.slug);

  const blogPages = blogPageCount(posts);
  const fixed = ["/", "/agencies", "/about", "/for-brands", "/for-agencies", "/get-matched", "/list-your-agency", "/blog", "/contact", "/contribute", "/privacy", "/terms"];
  const paged = Array.from({ length: blogPages - 1 }, (_, i) => `/blog/page/${i + 2}`);
  return [
    // The homepage keeps its trailing slash so it matches the page's canonical URL (https://dlife360.com/).
    ...[...fixed, ...paged].map((path) => ({ url: path === "/" ? `${absolute()}/` : absolute(path) })),
    ...pageSlugs.map((s) => ({ url: absolute(`/${s}`), ...lastModified(`page:${s}`) })),
    ...agencies.map((a) => ({ url: absolute(`/agencies/${a.slug}`), ...lastModified(`agency:${a.slug}`) })),
    ...posts.map((p) => ({ url: absolute(`/blog/${p.slug}`), ...lastModified(`post:${p.slug}`, showDates ? p.date : undefined) })),
  ];
}
