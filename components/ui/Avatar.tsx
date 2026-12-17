import { initials } from "@/content/agencies";
import { Art } from "@/components/ui/Art";
import type { ResolvedMedia } from "@/lib/media";

const tones = [
  "bg-purple-10 text-purple",
  "bg-blue-12 text-blue-ink",
  "bg-pink-10 text-[#9a1fba]",
  "bg-[#e3f4ee] text-[#17724f]",
  "bg-[#fdf0d9] text-[#8a5a00]",
] as const;

const sizes = {
  sm: "size-10 text-[14px]",
  md: "size-12 text-[16px]",
  lg: "size-13 text-[18px]",
  xl: "size-20 text-[28px]",
} as const;

/** Default profile picture everywhere: the person's or company's initials on a soft colour that stays the same for that name. */
export function Avatar({ name, size = "md", className = "", photo }: { name: string; size?: keyof typeof sizes; className?: string; photo?: ResolvedMedia }) {
  if (photo?.src) {
    return (
      <span aria-hidden className={`relative shrink-0 overflow-hidden rounded-full ${sizes[size]} ${className}`}>
        <Art media={{ ...photo, alt: "" }} fill fit="cover" sizes="80px" className="!rounded-full" />
      </span>
    );
  }
  const tone = tones[[...name].reduce((n, c) => n + c.charCodeAt(0), 0) % tones.length];
  return (
    <span aria-hidden className={`flex shrink-0 select-none items-center justify-center rounded-full font-semibold leading-none ${sizes[size]} ${tone} ${className}`}>
      {initials(name).toUpperCase()}
    </span>
  );
}
