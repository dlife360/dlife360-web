"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Cover } from "./Cover";
import type { CardPost } from "./PostCard";

export function FeaturedCarousel({ posts }: { posts: CardPost[] }) {
  const [index, setIndex] = useState(0);
  const go = (n: number) => setIndex((n + posts.length) % posts.length);
  const arrow = "inline-flex size-12 items-center justify-center rounded-xl";
  return (
    <div role="region" aria-roledescription="carousel" aria-label="Featured stories" className="flex h-full flex-col rounded-(--card-radius) bg-white p-5 shadow-card">
      {/* Slides share one grid cell, so the card never changes height between them. */}
      <div className="grid flex-1" aria-live="polite">
        {posts.map((p, i) => (
          <article key={p.slug} inert={i !== index} className={`relative col-start-1 row-start-1 flex flex-col gap-3 text-center lg:text-left transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`}>
            <div className="relative mb-2 h-[150px] overflow-hidden rounded-2xl">
              <Cover art={p.art} gradient={p.gradient} sizes="(min-width: 1024px) 360px, 90vw" preload={i === 0} />
            </div>
            <p className="flex flex-wrap items-center justify-center gap-2 lg:justify-start"><span className="t-small rounded-full bg-purple px-2.5 py-0.5 font-medium text-white">Featured</span><span className="t-small rounded-full bg-purple-10 px-2.5 py-0.5 font-medium text-purple">{p.category}</span></p>
            <h2 className="t-h3 lg:text-[28px] lg:leading-9">
              <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
            </h2>
            <p className="text-muted">{p.excerpt}</p>
          </article>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex">
          {posts.map((p, i) => (
            <button key={p.slug} type="button" aria-label={`Show story ${i + 1}`} aria-current={i === index} onClick={() => go(i)} className="flex h-11 min-w-6 items-center justify-center px-1">
              <span className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-purple" : "w-1.5 bg-dark/25"}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous story" onClick={() => go(index - 1)} className={`${arrow} bg-purple-10 text-purple`}><ArrowLeft className="size-4" aria-hidden /></button>
          <button type="button" aria-label="Next story" onClick={() => go(index + 1)} className={`${arrow} bg-purple text-white`}><ArrowRight className="size-4" aria-hidden /></button>
        </div>
      </div>
    </div>
  );
}
