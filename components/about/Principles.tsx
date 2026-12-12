"use client";

import { useState } from "react";
import { Columns2, MapPin, TrendingUp, UserCheck, Users } from "lucide-react";
import { Art } from "@/components/ui/Art";
import type { AboutPrinciple } from "@/content/about";
import type { ResolvedMedia } from "@/lib/media";

const icons = { UserCheck, MapPin, Columns2, TrendingUp, Users };

export function Principles({ art, items: principles }: { art: ResolvedMedia; items: AboutPrinciple[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
      <ul className="flex flex-col gap-3 lg:gap-4">
        {principles.map((p, i) => {
          const Icon = icons[p.icon];
          const open = i === active;
          return (
            <li key={p.title} className={`overflow-hidden rounded-(--card-radius) border border-line bg-white transition ${open ? "shadow-card" : ""}`}>
              <button type="button" aria-expanded={open} onClick={() => setActive(i)} className="flex w-full gap-4 p-5 text-left lg:px-7 lg:py-6">
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl border border-line ${open ? "bg-purple text-white" : "bg-grey"}`}><Icon className="size-5" aria-hidden /></span>
                <span className="flex flex-1 flex-col gap-1">
                  <span className="t-h3">{p.title}</span>
                  {/* Description opens under the tapped item on small screens; always shown on desktop. */}
                  <span className={`text-muted ${open ? "block" : "hidden lg:block"}`}>{p.text}</span>
                  {open && <span className="mt-3 block h-[3px] overflow-hidden rounded bg-line"><span className="block h-full bg-purple" style={{ width: `${((i + 1) / principles.length) * 100}%` }} /></span>}
                </span>
              </button>
              {/* Phones and tablets: the illustration sits inside the open card. */}
              {open && <div className="px-5 pb-5 lg:hidden"><Art media={art} sizes="90vw" className="mx-auto w-full max-w-[420px]" /></div>}
            </li>
          );
        })}
      </ul>
      <div className="hidden overflow-hidden rounded-[28px] bg-white p-6 lg:sticky lg:top-[calc(var(--nav-h)+24px)] lg:block lg:self-start">
        <Art media={art} sizes="580px" className="mx-auto w-full max-w-[580px]" />
      </div>
    </div>
  );
}
