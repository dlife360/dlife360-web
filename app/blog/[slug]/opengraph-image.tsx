import { formatDate } from "@/content/posts";
import { getPost, getPosts } from "@/lib/cms";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Article on the DLife 360 blog";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = async () => (await getPosts()).map((p) => ({ slug: p.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = (await getPost((await params).slug))!;
  return ogImage({ eyebrow: post.category, title: post.title, detail: `${post.author.name} · ${formatDate(post.date, true)}` });
}
