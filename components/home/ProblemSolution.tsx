"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { Art } from "@/components/ui/Art";
import type { ResolvedMedia } from "@/lib/media";

type Item = { problem: string; body: string; solution: string; detail: string; art: ResolvedMedia };

/** Box for each drawing. Very wide ones follow their own ratio on a phone; the others get a fixed height. On desktop all but the tall first one are 330px high. */
function box({ width, height }: { width: number; height: number }) {
  const ratio = width / height;
  if (ratio < 0.95) return "h-[320px] max-w-[420px] lg:h-auto lg:min-h-[260px] lg:flex-1";
  if (ratio > 1.3) return "aspect-(--ar) max-w-[560px] lg:aspect-auto lg:h-[330px] lg:max-w-none lg:flex-none";
  return "h-[320px] max-w-[420px] lg:h-[330px] lg:max-w-none lg:flex-none";
}

function Solution({ item, className }: { item: Item; className: string }) {
  return (
    <div className={`flex-col gap-4 ${className}`}>
      <div className="flex flex-col gap-2">
        <p className="t-h4 text-purple">Solution</p>
        <p className="t-h3">{item.solution}</p>
        <p className="text-muted">{item.detail}</p>
      </div>
      {/* The drawings are trimmed to their artwork, so each one is shown as large as the box allows: tall on a phone,
          a fixed height on desktop. Wide ones may use more width than the tall first one. */}
      <div className={`relative mx-auto w-full ${box(item.art)}`} style={{ "--ar": `${item.art.width} / ${item.art.height}` } as React.CSSProperties}>
        <Art media={item.art} fill sizes="(min-width: 1024px) 840px, 100vw" />
      </div>
    </div>
  );
}

export function ProblemSolution({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-6 lg:min-h-[420px] lg:grid-cols-2 lg:items-stretch">
      <ul className="flex flex-col gap-2">
        {items.map((item, i) => {
          const open = i === active;
          return (
            <li key={item.problem} className={`rounded-2xl transition-colors ${open ? "bg-grey" : ""}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActive(i)}
                  className="t-h3 flex min-h-14 w-full items-center gap-4 p-4 text-left lg:p-6"
                >
                  <ChevronRight className={`size-5 shrink-0 text-muted transition-transform ${open ? "rotate-90 lg:hidden" : ""}`} aria-hidden />
                  {item.problem}
                </button>
              </h3>
              {open && (
                <div className="px-4 pb-5 lg:-mt-3 lg:px-6 lg:pb-6">
                  <p className="text-muted">{item.body}</p>
                  {/* On mobile and tablet the answer opens directly under the tapped item. */}
                  <Solution item={item} className="mt-5 flex lg:hidden" />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <Solution item={items[active]} className="hidden pt-4 lg:flex" />
    </div>
  );
}
