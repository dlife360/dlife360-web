"use client";

import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Art } from "@/components/ui/Art";
import type { ResolvedMedia } from "@/lib/media";

type Item = { problem: string; body: string; solution: string; detail: string; art: ResolvedMedia };

/** Box for each drawing. Very wide ones follow their own ratio on a phone; the others get a fixed height. On desktop every drawing is 330px high, so they all look the same size. */
function box({ width, height }: { width: number; height: number }) {
  if (width / height > 1.3) return "aspect-(--ar) max-w-[560px] lg:aspect-auto lg:h-[330px] lg:max-w-none lg:flex-none";
  return "h-[320px] max-w-[420px] lg:h-[330px] lg:max-w-none lg:flex-none";
}

/** What the browser should pick: about 600px on desktop, and the real size of the box on a phone, so it never fetches more than it shows. */
const ART_SIZES = "(min-width: 1024px) 600px, (min-width: 480px) 560px, 360px";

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
        <Art media={item.art} fill sizes={ART_SIZES} />
      </div>
    </div>
  );
}

export function ProblemSolution({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  // Once the page has settled, fetch the other three drawings in the background so a tap shows its picture at once.
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setWarm(true), 1500);
    return () => window.clearTimeout(id);
  }, []);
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
      {warm && (
        <div aria-hidden className="hidden">
          {items.map((item, i) => i !== active && <Art key={item.problem} media={item.art} fill sizes={ART_SIZES} loading="eager" />)}
        </div>
      )}
    </div>
  );
}
