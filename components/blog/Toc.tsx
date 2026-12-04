"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

function useReading(items: Item[], targetId: string) {
  const [state, setState] = useState({ active: items[0]?.id, progress: 0 });
  useEffect(() => {
    const onScroll = () => {
      const body = document.getElementById(targetId);
      if (!body) return;
      const rect = body.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight / 2 - rect.top) / rect.height));
      let active = items[0]?.id;
      for (const { id } of items) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 180) active = id;
      setState({ active, progress });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items, targetId]);
  return state;
}

export function Toc({ items, targetId, minutes }: { items: Item[]; targetId: string; minutes?: number }) {
  const { active, progress } = useReading(items, targetId);
  const links = (onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void) => (
    <ol className="border-l border-line">
      {items.map((i) => (
        <li key={i.id}>
          <a href={`#${i.id}`} onClick={onClick} aria-current={active === i.id ? "location" : undefined}
            className={`t-small -ml-px flex min-h-11 items-center border-l-2 py-1 pl-3 ${active === i.id ? "border-purple font-medium text-purple" : "border-transparent text-muted"}`}>
            {i.label}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <>
      <details className="rounded-2xl bg-white p-4 shadow-card lg:hidden">
        <summary className="flex min-h-11 cursor-pointer items-center font-medium">On this page</summary>
        {links((e) => e.currentTarget.closest("details")!.removeAttribute("open"))}
      </details>
      <nav aria-label="On this page" className="sticky top-[calc(var(--nav-h)+24px)] hidden self-start rounded-2xl bg-white p-5 shadow-card lg:block">
        <p className="t-small mb-2 font-semibold">On this page</p>
        {links()}
        {minutes && (
          <div className="mt-3">
            <div className="h-1 overflow-hidden rounded-full bg-wash"><div className="h-full bg-purple" style={{ width: `${progress * 100}%` }} /></div>
            <p className="t-small mt-2 text-muted">{progress >= 0.99 ? "Finished" : `${Math.max(1, Math.ceil(minutes * (1 - progress)))} min left`}</p>
          </div>
        )}
      </nav>
    </>
  );
}
