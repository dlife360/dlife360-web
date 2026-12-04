import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact us",
  description: "Questions about matches, listings or partnerships? Email DLife 360 in Kochi. We usually reply within one working day.",
  path: "/contact",
});

export default function ContactPage() {
  const items = [
    ["Email", <a key="e" href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center">{site.email}</a>],
    ["WhatsApp", site.whatsapp],
    ["Office", `${site.city}, ${site.region}, ${site.country}`],
    ["Hours", "Mon to Sat, 9:30 am to 6:30 pm"],
  ] as const;
  return (
    <section className="section bg-grey">
      <div className="wrap grid items-start gap-8 lg:grid-cols-[480px_1fr] lg:gap-20">
        <div className="flex flex-col gap-4 text-center lg:text-left">
          <p className="t-small font-medium text-purple">Contact us</p>
          <h1 className="t-section">Let&apos;s talk</h1>
          <p className="t-lead text-muted">Questions about matches, listings or partnerships? We usually reply within one working day.</p>
          <dl className="mt-2">
            {items.map(([k, v]) => <div key={k} className="border-t border-line py-4"><dt className="t-small text-muted">{k}</dt><dd className="t-lead font-medium">{v}</dd></div>)}
          </dl>
        </div>
        <div className="rounded-(--card-radius) bg-white p-(--card-pad) lg:p-10"><ContactForm /></div>
      </div>
    </section>
  );
}
