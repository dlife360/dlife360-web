import type { Metadata } from "next";
import { BlogPageView } from "@/lib/blog";
import { getCopy } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getCopy("blogCopy");
  return pageMeta({ title: c.seoTitle, description: c.seoDescription, path: "/blog" });
}

export default async function BlogPage() {
  return <BlogPageView page={1} />;
}
