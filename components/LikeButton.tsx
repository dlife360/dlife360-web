"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

export function LikeButton({ count, title, className = "" }: { count: number; title: string; className?: string }) {
  const [liked, setLiked] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={`Like: ${title}`}
      onClick={() => setLiked(!liked)}
      className={`relative z-10 inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 ${className}`}
    >
      <Heart className={`size-4 ${liked ? "fill-purple text-purple" : ""}`} aria-hidden />
      {count > 0 && <span>{count + Number(liked)}</span>}
    </button>
  );
}
