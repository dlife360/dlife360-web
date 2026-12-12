"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { Art } from "@/components/ui/Art";
import type { ResolvedMedia } from "@/lib/media";

type Item = { problem: string; body: string; solution: string; detail: string; art: ResolvedMedia };

function Solution({ item, className }: { item: Item; className: string }) {
  return (
    <div className={`flex-col gap-4 ${className}`}>
      <div className="flex flex-col gap-2">
        <p className="t-h4 text-purple">Solution</p>
        <p className="t-h3">{item.solution}</p>
        <p className="text-muted">{item.detail}</p>
      </div>
      {/* Wide illustrations have empty space left and right of the artwork. On desktop they are shown at a fixed height,
          cropped to the middle, so the drawing is as big as the tall first one. On smaller screens the box keeps the image ratio. */}
      {item.art.width > item.art.height ? (
        <div className="relative mx-auto aspect-[1176/480] w-full max-w-[560px] lg:aspect-auto lg:h-[330px] lg:flex-none">
          <Art media={item.art} fill fit="cover" sizes="(min-width: 1024px) 840px, 100vw" />
        </div>
      ) : (
        <div className="relative mx-auto h-[320px] w-full max-w-[420px] lg:h-auto lg:min-h-[260px] lg:flex-1">
          <Art media={item.art} fill sizes="(min-width: 1024px) 640px, 100vw" />
        </div>
      )}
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
