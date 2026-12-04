import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap flex flex-col items-center gap-5 text-center">
        <p className="t-small font-medium text-purple">404</p>
        <h1 className="t-section">We couldn&apos;t find that page</h1>
        <p className="t-lead max-w-[520px] text-muted">The link may be old, or the page may have moved.</p>
        <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
          <ButtonLink href="/agencies">Browse agencies</ButtonLink>
          <ButtonLink href="/" variant="secondary">Back to home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
