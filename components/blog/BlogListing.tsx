"use client";

import { useState, type ReactNode } from "react";
import { FeaturedCarousel } from "./FeaturedCarousel";
import { PostCard, type CardPost } from "./PostCard";
import { Pagination } from "@/components/Pagination";
import { postTabsFor } from "@/content/posts";

const grid = "grid gap-(--card-gap) md:grid-cols-2";

export function BlogListing({ heading, featured, pagePosts, allPosts, page, pages }: {
  heading: ReactNode; featured: CardPost[]; pagePosts: CardPost[]; allPosts: CardPost[]; page: number; pages: number;
}) {
  const tabs = postTabsFor(allPosts);
  const [tab, setTab] = useState("Latest");
  const latest = tab === "Latest";
  const top = pagePosts.slice(0, 4);
  const more = pagePosts.slice(4);
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="flex min-w-0 flex-col items-center gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
        {heading}
        <div role="group" aria-label="Article categories" className="no-scrollbar flex max-w-full gap-2 overflow-x-auto p-1">
          {tabs.map((t) => (
            <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)} className={`min-h-11 shrink-0 rounded-full px-4 font-medium ${t === tab ? "bg-purple-10 text-purple" : "bg-wash text-muted"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {allPosts.length === 0 ? (
        <p className="py-16 text-center text-muted">New articles are on the way. Check back soon.</p>
      ) : latest ? (
        <>
          <div className="grid gap-(--card-gap) lg:grid-cols-3">
            {featured.length > 0 && <div className="min-w-0"><FeaturedCarousel posts={featured} /></div>}
            <ul className={`${grid} ${featured.length ? "lg:col-span-2" : "lg:col-span-3 lg:grid-cols-4"}`}>
              {top.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
            </ul>
          </div>
          {more.length > 0 && (
            <section className="flex flex-col gap-4 pt-6">
              <h2 className="t-h3 text-center lg:text-left">More stories</h2>
              <ul className={`${grid} lg:grid-cols-4`}>{more.map((p) => <li key={p.slug}><PostCard post={p} compact /></li>)}</ul>
            </section>
          )}
          <div className="flex justify-center pt-2">
            <Pagination page={page} pages={pages} hrefFor={(n) => (n === 1 ? "/blog" : `/blog/page/${n}`)} />
          </div>
        </>
      ) : (
        <>
          <ul className={`${grid} lg:grid-cols-4`}>
            {allPosts.filter((p) => p.category === tab).map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
          </ul>
          {!allPosts.some((p) => p.category === tab) && <p className="py-16 text-center text-muted">No stories in {tab} yet.</p>}
        </>
      )}
    </div>
  );
}
