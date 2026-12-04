import type { LucideIcon } from "lucide-react";

/** Short facts, each with its own icon. Replaces "a · b · c" strings. `stack` lists them in a column with the icons lined up. */
export function MetaList({ items, className = "", stack }: { items: { Icon: LucideIcon; text: string }[]; className?: string; stack?: boolean }) {
  return (
    <ul className={`t-small text-muted ${stack ? "flex w-fit flex-col gap-2 text-left" : "flex flex-wrap items-center gap-x-4 gap-y-1.5"} ${className}`}>
      {items.map(({ Icon, text }) => (
        <li key={text} className={`flex gap-1.5 ${stack ? "items-start" : "items-center"}`}>
          <Icon className={`size-4 shrink-0 text-purple ${stack ? "mt-0.5" : ""}`} aria-hidden />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
