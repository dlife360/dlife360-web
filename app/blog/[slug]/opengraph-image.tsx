import { readFile } from "node:fs/promises";
import path from "node:path";
import { formatDate, showDates } from "@/content/posts";
import { getPost, getPosts } from "@/lib/cms";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Article on the DLife 360 blog";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = async () => (await getPosts()).map((p) => ({ slug: p.slug }));

/** Articles with a designed banner (public/images/blog/<slug>.png, 1200 x 630) share that picture; the rest get the plain generated card. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const post = (await getPost(slug))!;
  const banner = await readFile(path.join(process.cwd(), "public/images/blog", `${path.basename(slug)}.png`)).catch(() => null);
  if (banner) return new Response(new Uint8Array(banner), { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" } });
  return ogImage({ eyebrow: post.category, title: post.title, detail: showDates ? `${post.author.name} · ${formatDate(post.date, true)}` : post.author.name });
}
