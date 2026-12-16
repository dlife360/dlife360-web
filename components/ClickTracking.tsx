"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/** One listener for every WhatsApp and "Apply for Verified" link, including links editors add in the Studio. */
export function ClickTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element | null)?.closest?.("a")?.getAttribute("href");
      if (!href) return;
      if (href.includes("wa.me/")) track("whatsapp_click", { location: window.location.pathname });
      else if (href.startsWith("/list-your-agency?plan=verified")) track("verified_apply_click");
    };
    // Capture phase, so the click is seen before the page changes.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
