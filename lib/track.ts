/** Events for Google Tag Manager. Never add names, emails or phone numbers: Google Analytics forbids personal data. */
export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as Window & { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...params });
}
