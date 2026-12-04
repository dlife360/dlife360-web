"use client";

import Link from "next/link";
import { useState } from "react";
import { categoryIcons } from "@/components/CategoryIcon";
import { categories } from "@/content/categories";

const PHONE_LIMIT = 6;

/** All 16 categories from tablet up; the first few on phones, with a button for the rest. */
export function CategoryPills() {
  const [all, setAll] = useState(false);
  return (
    <div className="flex w-full max-w-[1200px] flex-col items-center gap-3">
      <ul id="category-pills" className="flex flex-wrap justify-center gap-2 lg:gap-3">
        {categories.map((c, i) => {
          const Icon = categoryIcons[c.icon];
          return (
            <li key={c.slug} className={!all && i >= PHONE_LIMIT ? "hidden md:block" : ""}>
              <Link
                href={`/agencies?category=${c.slug}`}
                className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-transparent bg-grey px-3 text-[clamp(13px,3.5vw,15px)] font-medium transition hover:border-purple-25 hover:text-purple md:min-h-12 md:gap-2.5 md:text-[16px] lg:px-6"
              >
                <Icon className="size-4 shrink-0 text-muted md:size-5" aria-hidden />
                {c.name}
              </Link>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        aria-expanded={all}
        aria-controls="category-pills"
        onClick={() => setAll(!all)}
        className="inline-flex min-h-11 items-center rounded-full px-4 font-medium text-purple md:hidden"
      >
        {all ? "Show fewer" : `See all ${categories.length} categories`}
      </button>
    </div>
  );
}
