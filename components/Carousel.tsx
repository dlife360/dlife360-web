"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** Native scroll-snap row with previous and next buttons. Works by swipe without them. */
export function Carousel({ label, header, children }: { label: string; header: ReactNode; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const stacked = Children.count(children) <= 3; // short lists stack on phones
  const [edge, setEdge] = useState({ start: true, end: false });

  function update() {
    const el = track.current!;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }
  function move(direction: 1 | -1) {
    const el = track.current!;
    const card = el.firstElementChild as HTMLElement;
    el.scrollBy({ left: direction * (card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0")) });
  }
  const arrow = "inline-flex size-11 items-center justify-center rounded-full bg-dark text-white disabled:bg-white disabled:text-dark/30";

  return (
    <div className="flex flex-col gap-(--header-gap)" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
        {header}
        <div className="hidden gap-2 md:flex">
          <button type="button" aria-label="Previous" disabled={edge.start} onClick={() => move(-1)} className={arrow}><ArrowLeft className="size-4" aria-hidden /></button>
          <button type="button" aria-label="Next" disabled={edge.end} onClick={() => move(1)} className={arrow}><ArrowRight className="size-4" aria-hidden /></button>
        </div>
      </div>
      <ul
        ref={track}
        onScroll={update}
        tabIndex={0}
        className={`no-scrollbar relative -mx-(--page-margin) flex snap-x snap-mandatory scroll-px-(--page-margin) gap-(--card-gap) overflow-x-auto scroll-smooth px-(--page-margin) py-1 *:w-[min(296px,82vw)] *:shrink-0 *:snap-start motion-reduce:scroll-auto ${stacked ? "max-md:flex-col max-md:*:!w-full" : ""}`}
      >
        {children}
      </ul>
      <div className={`-mt-4 justify-end gap-2 md:hidden ${stacked ? "hidden" : "flex"}`}>
        <button type="button" aria-label="Previous" disabled={edge.start} onClick={() => move(-1)} className={`${arrow} border border-line`}><ArrowLeft className="size-4" aria-hidden /></button>
        <button type="button" aria-label="Next" disabled={edge.end} onClick={() => move(1)} className={arrow}><ArrowRight className="size-4" aria-hidden /></button>
      </div>
    </div>
  );
}
