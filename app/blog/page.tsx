import type { Metadata } from "next";
import { BlogPageView } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Brand news and marketing insights from Kerala",
  description: "What's moving brands, marketing and growth in Kerala right now, from the DLife 360 editorial team.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogPageView page={1} />;
}
