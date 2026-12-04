"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * Row of cards. Up to three cards simply stack on phones. Longer rows become a sideways swipe
 * on phones (next card peeks, with dots and arrows). Grid from tablet up; desktop columns come from `--cols`.
 */
export function SwipeRow({ children, label, as: Tag = "ul", className = "", listClassName = "", cols, dark }: {
  children: ReactNode; label: string; as?: "ul" | "ol" | "div"; className?: string; listClassName?: string; cols?: number; dark?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState(0);
  const count = Children.count(children);
  const slider = count > 3;

  const step = () => {
    const el = ref.current!;
    const first = el.firstElementChild as HTMLElement | null;
    return (first?.offsetWidth ?? el.clientWidth) + parseFloat(getComputedStyle(el).columnGap || "0");
  };
  const onScroll = () => {
    const el = ref.current!;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setIndex(atEnd ? count - 1 : Math.round(el.scrollLeft / step()));
  };
  const go = (i: number) => ref.current?.scrollTo({ left: Math.max(0, Math.min(count - 1, i)) * step(), behavior: "smooth" });
  const arrow = "inline-flex size-11 items-center justify-center rounded-full disabled:opacity-30";

  return (
    <div className={className}>
      <Tag
        ref={ref as never}
        onScroll={slider ? onScroll : undefined}
        aria-label={label}
        className={`${slider ? "swipe" : "stack"} ${listClassName}`}
        style={cols ? ({ "--cols": cols } as React.CSSProperties) : undefined}
      >
        {children}
      </Tag>
      {slider && (
        <div className="flex items-center justify-center gap-4 md:hidden">
          <button type="button" aria-label="Previous card" disabled={index === 0} onClick={() => go(index - 1)} className={`${arrow} border ${dark ? "border-white/25 text-white" : "border-line bg-white"}`}>
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          <p className={`min-w-14 text-center font-medium tabular-nums ${dark ? "text-white" : ""}`} aria-live="polite" aria-label={`Card ${index + 1} of ${count}`}>
            <span aria-hidden>{index + 1} / {count}</span>
          </p>
          <button type="button" aria-label="Next card" disabled={index === count - 1} onClick={() => go(index + 1)} className={`${arrow} ${dark ? "bg-white text-dark" : "bg-dark text-white"}`}>
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
