"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/** Cloudflare Turnstile (when a site key is set) plus a hidden honeypot field. */
export function Spam({ onToken, honeypot }: { onToken: (token: string) => void; honeypot: React.RefObject<HTMLInputElement | null> }) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!siteKey || !ready || !box.current || !window.turnstile) return;
    const id = window.turnstile.render(box.current, {
      sitekey: siteKey,
      callback: onToken,
      "expired-callback": () => onToken(""),
    });
    return () => window.turnstile?.remove(id);
  }, [ready, onToken]);

  return (
    <>
      <div aria-hidden className="absolute -left-[9999px]">
        <label>Company URL<input ref={honeypot} type="text" name="company_url" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {siteKey && (
        <>
          {/* onLoad as well as onReady: when two forms on a page mount together, next/script only calls onLoad for the second one. */}
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onLoad={() => setReady(true)} onReady={() => setReady(true)} />
          <div ref={box} />
        </>
      )}
    </>
  );
}
