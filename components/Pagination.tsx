import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Real links, so every page can be crawled. */
export function Pagination({ page, pages, hrefFor }: { page: number; pages: number; hrefFor: (page: number) => string }) {
  if (pages < 2) return null;
  const numbers = [...Array(pages)].map((_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  const cell = "inline-flex size-10 items-center md:size-11 justify-center rounded-full font-medium";
  const arrow = (target: number, label: string, Icon: typeof ChevronLeft) =>
    target >= 1 && target <= pages ? (
      <Link href={hrefFor(target)} aria-label={label} className={`${cell} hover:bg-white`}><Icon className="size-4" aria-hidden /></Link>
    ) : (
      <span aria-hidden className={`${cell} opacity-30`}><Icon className="size-4" /></span>
    );
  return (
    <nav aria-label="Pagination" className="mx-auto flex items-center gap-1 rounded-full bg-grey p-1">
      {arrow(page - 1, "Previous page", ChevronLeft)}
      {numbers.map((n, i) => (
        // On phones only the first, current and last pages show, so the bar never overflows.
        <span key={n} className={`flex items-center gap-1 ${n !== page && n !== 1 && n !== pages ? "max-sm:hidden" : ""}`}>
          {i > 0 && n - numbers[i - 1] > 1 && <span aria-hidden className={cell}>…</span>}
          <Link
            href={hrefFor(n)}
            aria-label={`Page ${n}`}
            aria-current={n === page ? "page" : undefined}
            className={`${cell} ${n === page ? "bg-dark text-white" : "hover:bg-white"}`}
          >
            {n}
          </Link>
        </span>
      ))}
      {arrow(page + 1, "Next page", ChevronRight)}
    </nav>
  );
}
