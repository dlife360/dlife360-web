import Link from "next/link";
import { Cover } from "./Cover";
import { LikeButton } from "@/components/LikeButton";
import { ShareButton } from "@/components/ShareButton";
import { authors, formatDate, type Post } from "@/content/posts";
import type { ResolvedMedia } from "@/lib/media";

export type CardPost = Post & { art: ResolvedMedia | null };

export function PostCard({ post, compact }: { post: CardPost; compact?: boolean }) {
  const author = authors[post.author];
  return (
    <article className="relative flex h-full flex-col gap-3 rounded-(--card-radius) bg-white p-3 shadow-card">
      <div className="relative flex h-[130px] items-end overflow-hidden rounded-xl">
        <Cover art={post.art?.src ? post.art : null} gradient={post.gradient} sizes="(min-width: 1024px) 320px, 90vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark/75" />
        <h3 className="relative p-4 text-[17px] font-semibold leading-6 text-white">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:-inset-[200px]">{post.title}</Link>
        </h3>
      </div>
      <div className="flex items-center justify-center gap-2.5 px-1 lg:justify-start">
        <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-dark text-[13px] font-semibold text-white">{author.initial}</span>
        <p className="t-small flex min-w-0 flex-col leading-5">
          {!compact && <span className="font-medium">{author.name}</span>}
          <span className="text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min{!compact && " read"}
          </span>
        </p>
      </div>
      {!compact && <p className="t-small line-clamp-2 flex-1 px-1 text-center text-muted lg:text-left">{post.excerpt}</p>}
      <div className="t-small mt-auto flex items-center justify-between px-1 text-muted">
        <span>{post.category}</span>
        <span className="flex items-center">
          <LikeButton count={post.likes} title={post.title} />
          <ShareButton path={`/blog/${post.slug}`} title={post.title} />
        </span>
      </div>
    </article>
  );
}
