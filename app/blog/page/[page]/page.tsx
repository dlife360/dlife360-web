import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPageCount, BlogPageView } from "@/lib/blog";
import { getPosts } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export const generateStaticParams = async () => Array.from({ length: blogPageCount(await getPosts()) - 1 }, (_, i) => ({ page: String(i + 2) }));

export async function generateMetadata({ params }: PageProps<"/blog/page/[page]">): Promise<Metadata> {
  const { page } = await params;
  return pageMeta({
    title: `Brand news, page ${page}`,
    description: `Page ${page} of brand, marketing and growth stories from DLife 360.`,
    path: `/blog/page/${page}`,
  });
}

export default async function BlogPagedPage({ params }: PageProps<"/blog/page/[page]">) {
  const page = Number((await params).page);
  if (!Number.isInteger(page) || page < 2 || page > blogPageCount(await getPosts())) notFound();
  return <BlogPageView page={page} />;
}
