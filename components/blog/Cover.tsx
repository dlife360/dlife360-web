import { Art } from "@/components/ui/Art";
import type { ResolvedMedia } from "@/lib/media";

/** Fills its (positioned) parent with the article photo, or the design's colour gradient when there is none. */
export function Cover({ art, gradient, sizes, preload }: { art: ResolvedMedia | null; gradient: [string, string]; sizes: string; preload?: boolean }) {
  return art?.src ? (
    <Art media={art} fill fit="cover" sizes={sizes} priority={preload} />
  ) : (
    <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${gradient[0]}, ${gradient[1]})` }} />
  );
}
