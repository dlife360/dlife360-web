import type { Metadata } from "next";
import { blogPages, BlogPageView } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => Array.from({ length: blogPages - 1 }, (_, i) => ({ page: String(i + 2) }));

export async function generateMetadata({ params }: PageProps<"/blog/page/[page]">): Promise<Metadata> {
  const { page } = await params;
  return pageMeta({
    title: `Brand news, page ${page}`,
    description: `Page ${page} of brand, marketing and growth stories from DLife 360.`,
    path: `/blog/page/${page}`,
  });
}

export default async function BlogPagedPage({ params }: PageProps<"/blog/page/[page]">) {
  return <BlogPageView page={Number((await params).page)} />;
}
