"use client";

import { useState } from "react";
import { Check, ExternalLink } from "lucide-react";

export function ShareButton({ path, title, className = "", label }: { path: string; title: string; className?: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = new URL(path, window.location.origin).toString();
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Sharing was cancelled or is blocked; nothing to do.
    }
  }
  return (
    <button type="button" onClick={share} aria-label={`Share: ${title}`} className={`relative z-10 inline-flex shrink-0 items-center justify-center gap-2 rounded-full ${label ? "min-h-11 min-w-28 px-4" : "size-11"} ${className}`}>
      {copied ? <Check className="size-5" aria-hidden /> : <ExternalLink className="size-5" aria-hidden />}
      {label && <span>{label}</span>}
      <span aria-live="polite" className="sr-only">{copied ? "Link copied" : ""}</span>
    </button>
  );
}
