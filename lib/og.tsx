import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

export function ogImage({ eyebrow, title, detail }: { eyebrow: string; title: string; detail: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#1a1a2e", color: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
          <span>{site.name}</span>
          <span style={{ color: "#c4a6ff" }}>{eyebrow}</span>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 48 ? 62 : 76, lineHeight: 1.12, letterSpacing: -3 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 30, color: "rgba(255,255,255,0.7)" }}>{detail}</div>
      </div>
    ),
    ogSize,
  );
}
