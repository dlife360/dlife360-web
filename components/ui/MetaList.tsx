import type { LucideIcon } from "lucide-react";

/** Short facts shown side by side, each with its own icon. Replaces "a · b · c" strings. */
export function MetaList({ items, className = "" }: { items: { Icon: LucideIcon; text: string }[]; className?: string }) {
  return (
    <ul className={`t-small flex flex-wrap items-center gap-x-4 gap-y-1.5 text-muted ${className}`}>
      {items.map(({ Icon, text }) => (
        <li key={text} className="flex items-center gap-1.5">
          <Icon className="size-4 shrink-0 text-purple" aria-hidden />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
