import Link from "next/link";
import { footerLinks, site } from "@/content/site";
import { LogoMark, Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-dark pb-10 pt-(--section-y) text-white">
      <div className="wrap flex flex-col gap-14 lg:gap-24">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:gap-x-16">
          <div className="flex flex-col gap-3">
            <a href={`mailto:${site.email}`} className="t-h4 flex min-h-11 w-fit items-center">{site.email}</a>
            <address className="not-italic text-white/70">
              {site.city}, {site.region}, {site.country}
            </address>
            <ul className="mt-2 flex flex-wrap gap-2" aria-label="Social media">
              {site.socials.map((s) => (
                <li key={s.name}>
                  {s.url ? (
                    <a href={s.url} rel="noopener noreferrer" target="_blank" className="t-small flex min-h-11 items-center rounded-full border border-white/20 px-4 text-white/80 hover:border-white/50 hover:text-white">{s.name}</a>
                  ) : (
                    <span className="t-small flex min-h-11 items-center rounded-full border border-white/15 px-4 text-white/60">{s.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="flex justify-between gap-x-12 border-t border-white/15 pt-6 md:justify-end md:gap-x-16 md:border-0 md:pt-0">
            {footerLinks.map((col, i) => (
              <ul key={i} className="flex flex-col last:items-end last:text-right lg:last:items-start lg:last:text-left">
                {col.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="flex min-h-11 items-center text-[16px] font-medium hover:text-white/70 lg:text-[18px]">{l.label}</Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>

        <div className="t-small flex flex-col gap-2 border-t border-white/15 pt-6 text-white/70 md:flex-row md:items-center md:justify-between">
          <p>© 2026 DLife 360. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link href="/terms" className="flex min-h-11 items-center underline underline-offset-4 hover:text-white">Terms of service</Link></li>
            <li><Link href="/privacy" className="flex min-h-11 items-center underline underline-offset-4 hover:text-white">Privacy policy</Link></li>
          </ul>
        </div>

        <div className="flex items-center justify-between gap-[3%] text-white/15" aria-hidden>
          <LogoMark inherit className="h-auto w-[12%]" />
          <Wordmark className="h-auto w-[84%]" />
        </div>
      </div>
    </footer>
  );
}
