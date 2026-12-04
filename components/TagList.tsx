"use client";

import { useState } from "react";

/** Shows the first few tags; "+N more" reveals the rest in place. */
export function TagList({ tags, visible = 2, label = "Services", className = "" }: { tags: string[]; visible?: number; label?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const hidden = tags.length - visible;
  const shown = open || hidden <= 0 ? tags : tags.slice(0, visible);
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
      {shown.map((t) => (
        <li key={t} className="whitespace-nowrap rounded-full bg-white px-3 py-1 text-[13px] leading-5">{t}</li>
      ))}
      {hidden > 0 && (
        <li>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="relative whitespace-nowrap rounded-full bg-purple-10 px-3 py-1 text-[13px] font-medium leading-5 text-purple after:absolute after:-inset-y-2.5 after:inset-x-0 after:content-['']"
          >
            {open ? "Show less" : `+${hidden} more`}
          </button>
        </li>
      )}
    </ul>
  );
}
