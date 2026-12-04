"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck } from "lucide-react";
import { without, withUs } from "@/content/about";

// Scattered positions for the "without" chips (left offset in %, tilt in degrees).
const scatter = [
  { x: 2, r: -4 },
  { x: 22, r: 4 },
  { x: 0, r: -2 },
  { x: 30, r: 5 },
];

/**
 * "Without DLife 360" chips drift loosely; the "DLife 360 way" list checks in one by one
 * when the section scrolls into view. Static for people who prefer reduced motion.
 */
export function WhyCompare() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"static" | "waiting" | "playing">("static");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPhase("playing");
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    // Hide the list only once we know it can animate in.
    const id = requestAnimationFrame(() => {
      setPhase("waiting");
      observer.observe(el);
    });
    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="grid w-full max-w-[1000px] gap-(--card-gap) md:grid-cols-2">
      <div className="flex flex-col gap-6 overflow-hidden rounded-(--card-radius) bg-wash p-(--card-pad)">
        <div className="text-center md:text-left"><h3 className="t-h3 text-muted">Without DLife 360</h3><p className="text-muted">Unclear options and slow decisions</p></div>
        <ul className="flex flex-col gap-4 pb-2">
          {without.map((w, i) => (
            <li
              key={w}
              className={`w-fit rounded-xl bg-white px-4 py-2.5 font-medium shadow-card ${phase !== "static" ? "drift" : ""}`}
              style={{ marginLeft: `${scatter[i].x}%`, rotate: `${scatter[i].r}deg`, animationDelay: `${i * -1.3}s` }}
            >
              {w}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-6 rounded-(--card-radius) bg-gradient-to-b from-purple-10 to-purple-25 p-(--card-pad)">
        <div className="text-center md:text-left"><h3 className="t-h3">The <span className="text-purple">DLife 360</span> way</h3><p className="text-muted">One brief, a vetted shortlist, a clear decision</p></div>
        <ul className="flex flex-col gap-3 md:items-start md:gap-4">
          {withUs.map((w, i) => (
            <li
              key={w}
              className={`flex w-full items-center gap-3 rounded-xl bg-white px-4 py-3 text-left font-medium shadow-card transition md:w-fit md:py-2.5 duration-500 ease-out ${phase === "waiting" ? "translate-x-6 opacity-0" : "translate-x-0 opacity-100"}`}
              style={{ transitionDelay: phase === "playing" ? `${150 + i * 220}ms` : "0ms" }}
            >
              <CircleCheck className="size-6 shrink-0 md:size-5 fill-purple text-white" aria-hidden />
              {w}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
