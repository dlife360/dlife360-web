import { authors, formatDate, getPost, posts } from "@/content/posts";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Article on the DLife 360 blog";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug)!;
  return ogImage({ eyebrow: post.category, title: post.title, detail: `${authors[post.author].name} · ${formatDate(post.date, true)}` });
}
