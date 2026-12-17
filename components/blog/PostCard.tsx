import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Cover } from "./Cover";
import { LikeButton } from "@/components/LikeButton";
import { ShareButton } from "@/components/ShareButton";
import { formatDate, showDates, type Post } from "@/content/posts";
import type { ResolvedMedia } from "@/lib/media";

export type CardPost = Post & { art: ResolvedMedia | null };

export function PostCard({ post, compact }: { post: CardPost; compact?: boolean }) {
  const author = post.author;
  return (
    <article className="relative flex h-full flex-col gap-3 rounded-(--card-radius) bg-white p-3 shadow-card">
      <div className="relative flex h-[130px] items-end overflow-hidden rounded-xl">
        <Cover art={post.art?.src ? post.art : null} gradient={post.gradient} sizes="(min-width: 1024px) 320px, 90vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark/75" />
        <h3 className="relative p-4 text-[17px] font-semibold leading-6 text-white">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:-inset-[200px]">{post.title}</Link>
        </h3>
      </div>
      <div className="flex items-center gap-3 px-1">
        <Avatar name={author.name} photo={author.photo} size="sm" />
        <div className="t-small flex min-w-0 flex-col gap-0.5 leading-5">
          <span className="truncate font-medium">{author.name}</span>
          <span className="flex flex-wrap items-center gap-x-3 text-muted">
            {showDates && <span className="flex items-center gap-1"><Calendar className="size-3.5 shrink-0" aria-hidden /><time dateTime={post.date}>{formatDate(post.date)}</time></span>}
            <span className="flex items-center gap-1"><Clock className="size-3.5 shrink-0" aria-hidden />{post.minutes} min read</span>
          </span>
        </div>
      </div>
      {!compact && <p className="t-small line-clamp-2 flex-1 px-1 text-left text-muted">{post.excerpt}</p>}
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
