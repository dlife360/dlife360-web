"use client";

import Link from "next/link";
import { useState } from "react";
import { Calendar, Clock } from "lucide-react";
import { Cover } from "@/components/blog/Cover";
import { ShareButton } from "@/components/ShareButton";
import type { ResolvedMedia } from "@/lib/media";

export type NewsItem = {
  slug: string; title: string; category: string; label: string; author: string; meta: string[]; art: ResolvedMedia | null; gradient: [string, string]; lead: boolean;
};

/** Author on one line, date and read time on the next. */
function Meta({ author, parts, muted }: { author: string; parts: string[]; muted: string }) {
  return (
    <p className="t-small flex min-w-0 flex-col leading-5">
      <span className="font-medium">{author}</span>
      <span className={`flex flex-wrap items-center gap-x-3 ${muted}`}>
        {parts.map((part, i) => (
          <span key={part} className="flex items-center gap-1">{part.endsWith("min read") ? <Clock className="size-3.5" aria-hidden /> : <Calendar className="size-3.5" aria-hidden />}{part}</span>
        ))}
      </span>
    </p>
  );
}

export function NewsSection({ title, tabs, items }: { title: string; tabs: readonly string[]; items: NewsItem[] }) {
  const [tab, setTab] = useState("Latest");
  const shown = tab === "Latest" ? items : items.filter((p) => p.category === tab);
  const leads = tab === "Latest" ? shown.filter((p) => p.lead) : shown.slice(0, 2);
  const rest = shown.filter((p) => !leads.includes(p)).slice(0, 2);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex min-w-0 flex-col items-center gap-4 lg:flex-row lg:justify-between">
        <h2 className="t-section text-center lg:text-left">{title}</h2>
        <div role="group" aria-label="News categories" className="no-scrollbar flex max-w-full gap-2 overflow-x-auto p-1">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={t === tab}
              onClick={() => setTab(t)}
              className={`min-h-11 shrink-0 rounded-full px-4 font-medium transition ${t === tab ? "bg-purple-10 text-purple" : "text-muted hover:bg-grey"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      {shown.length === 0 && <p className="py-10 text-center text-muted">No stories in {tab} yet.</p>}
      {/* Phones and tablets: one card style for every story. */}
      <ul className="grid gap-(--card-gap) md:grid-cols-2 lg:hidden">
        {[...leads, ...rest].map((p) => (
          <li key={p.slug}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-(--card-radius) bg-white shadow-card">
              <div className="relative aspect-[16/9] w-full"><Cover art={p.art} gradient={p.gradient} sizes="(min-width: 768px) 50vw, 100vw" /></div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="t-small text-muted">{p.label}</p>
                <h3 className="font-medium leading-6 md:text-[18px] md:leading-6">
                  <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
                </h3>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3">
                  <Meta author={p.author} parts={p.meta} muted="text-muted" />
                  <ShareButton path={`/blog/${p.slug}`} title={p.title} />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <div className="hidden gap-(--card-gap) lg:grid lg:grid-cols-2">
        {leads.map((p) => (
          <article key={p.slug} className="relative h-[300px] overflow-hidden rounded-(--card-radius) shadow-card">
            <Cover art={p.art} gradient={p.gradient} sizes="(min-width: 1024px) 588px, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-b from-dark/20 via-dark/45 to-dark/90" />
            <div className="absolute inset-0 flex flex-col justify-end gap-3 p-(--card-pad) text-white">
              <h3 className="t-h3 lg:text-[32px] lg:leading-10">
                <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
              </h3>
              <div className="flex items-center justify-between gap-3 border-t border-white/25 pt-2">
                <Meta author={p.author} parts={p.meta} muted="text-white/75" />
                <ShareButton path={`/blog/${p.slug}`} title={p.title} />
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="hidden gap-(--card-gap) lg:grid lg:grid-cols-2">
        {rest.map((p) => (
          <article key={p.slug} className="relative flex flex-col gap-3 py-2 md:flex-row md:items-stretch md:gap-5">
            <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-2xl md:aspect-auto md:h-[136px] md:w-[204px]">
              <Cover art={p.art} gradient={p.gradient} sizes="204px" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 py-1 text-center md:text-left">
              <div className="flex flex-col gap-1">
                <p className="t-small text-muted">{p.label}</p>
                <h3 className="font-medium md:text-[18px] md:leading-6">
                  <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
                </h3>
              </div>
              <div className="flex items-center justify-center gap-2 md:justify-between">
                <Meta author={p.author} parts={p.meta} muted="text-muted" />
                <ShareButton path={`/blog/${p.slug}`} title={p.title} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
