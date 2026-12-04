import { ogImage, ogSize } from "@/lib/og";

export const alt = "DLife 360: find verified agencies in Kerala";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Kerala", title: "Discover Kerala's verified agencies", detail: "Brand-to-agency matchmaking directory" });
}
