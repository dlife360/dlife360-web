import { MEDIA, type MediaKey } from "@/content/media";

const available = (process.env.AVAILABLE_IMAGES ?? "").split(",").filter(Boolean);

export type ResolvedMedia = {
  src: string | null;
  file: string;
  alt: string;
  width: number;
  height: number;
};

/** Looks for public/images/<key>.(svg|png|jpg|jpeg|webp). `src` is null until the file is supplied. */
export function media(key: MediaKey): ResolvedMedia {
  const item = MEDIA[key];
  const found = ["svg", "png", "jpg", "jpeg", "webp"]
    .map((ext) => `${key}.${ext}`)
    .find((name) => available.includes(name));
  return {
    src: found ? `/images/${found}` : null,
    file: `${key}.${item.ext}`,
    alt: item.alt,
    width: item.width,
    height: item.height,
  };
}
