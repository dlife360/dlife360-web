import Image from "next/image";
import type { ResolvedMedia } from "@/lib/media";

type Props = {
  media: ResolvedMedia;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fit?: "contain" | "cover";
  /** Fill the parent (which must be positioned) instead of keeping the image's own ratio. */
  fill?: boolean;
  /** Illustrations are line art: a high quality stops the optimiser smearing the edges. */
  quality?: number;
};

export function Art({ media, className = "", sizes, priority, fit = "contain", fill, quality = 92 }: Props) {
  const fitClass = fit === "cover" ? "object-cover" : "object-contain";
  if (!media.src) {
    return (
      <div
        role="img"
        aria-label={media.alt}
        style={fill ? undefined : { aspectRatio: `${media.width} / ${media.height}` }}
        className={`flex items-center justify-center overflow-hidden rounded-2xl border border-dashed border-dark/20 bg-wash p-2 text-center text-[13px] leading-tight text-muted ${fill ? "absolute inset-0" : ""} ${className}`}
      >
        <span className="break-all">{media.file}</span>
      </div>
    );
  }
  return fill ? (
    <Image src={media.src} alt={media.alt} fill sizes={sizes} quality={quality} preload={priority} fetchPriority={priority ? "high" : undefined} className={`${fitClass} ${className}`} />
  ) : (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      sizes={sizes}
      quality={quality}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      className={`h-auto ${fitClass} ${className}`}
    />
  );
}
