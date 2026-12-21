import Link from "next/link";
import { footerLinks, site } from "@/content/site";
import { LogoMark, Wordmark } from "./Logo";

const icons: Record<string, string> = {
  LinkedIn: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z",
  Instagram: "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm5.85-7.78a1.08 1.08 0 1 1-2.16 0 1.08 1.08 0 0 1 2.16 0zM12 3.6c2.4 0 2.69.01 3.64.05 2.44.11 3.58 1.27 3.7 3.7.04.95.05 1.23.05 3.65s-.01 2.69-.05 3.64c-.12 2.43-1.26 3.59-3.7 3.7-.95.04-1.23.05-3.64.05s-2.69-.01-3.64-.05c-2.44-.11-3.58-1.28-3.7-3.7C4.62 14.69 4.6 14.4 4.6 12s.02-2.69.06-3.64c.11-2.43 1.26-3.59 3.7-3.7C9.31 4.62 9.6 3.6 12 3.6zM12 2c-2.44 0-2.75.01-3.71.06C5.02 2.2 3.2 4.02 3.06 7.29 3.01 8.25 3 8.56 3 11s.01 2.75.06 3.71c.15 3.26 1.96 5.08 5.23 5.23.96.04 1.27.06 3.71.06s2.75-.01 3.71-.06c3.26-.15 5.08-1.96 5.23-5.23.04-.96.06-1.27.06-3.71s-.01-2.75-.06-3.71c-.15-3.26-1.96-5.08-5.23-5.23C14.75 2.01 14.44 2 12 2z",
  Facebook: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.5-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.25 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z",
};

function SocialIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden><path d={icons[name]} /></svg>;
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-dark pb-10 pt-(--section-y) text-white">
      <div className="wrap flex flex-col gap-14 lg:gap-24">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:gap-x-16">
          <div className="flex flex-col gap-3">
            <p className="max-w-[420px] text-white/70">DLife360 helps businesses in Kerala find the right marketing agency.</p>
            <a href={`mailto:${site.email}`} className="t-h4 flex min-h-11 w-fit items-center">{site.email}</a>
            <a href={site.whatsappUrl} className="flex min-h-11 w-fit items-center text-white/85 hover:text-white">WhatsApp {site.whatsapp}</a>
            <address className="not-italic text-white/70">Kakkanad, Kochi · J P Nagar, Bengaluru</address>
            <ul className="mt-2 flex flex-wrap gap-2" aria-label="Social media">
              {site.socials.filter((s) => s.url).map((s) => (
                <li key={s.name}>
                  <a href={s.url} rel="noopener noreferrer" target="_blank" aria-label={s.name} className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-white/50 hover:text-white">
                    <SocialIcon name={s.name} />
                  </a>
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
          <p>© 2026 {site.legalName}. All rights reserved.</p>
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
