import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/content/site";
import { getCopy } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getCopy("contactCopy");
  return pageMeta({ title: c.seoTitle, description: c.seoDescription, path: "/contact" });
}

export default async function ContactPage() {
  const copy = await getCopy("contactCopy");
  const items = [
    ["Email", <a key="e" href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center">{site.email}</a>],
    ["WhatsApp", <a key="w" href={site.whatsappUrl} className="inline-flex min-h-11 items-center">{site.whatsapp}</a>],
    ...site.offices.map((o) => [`Office, ${o.name}`, o.address] as const),
    ["Hours", copy.hours],
  ] as const;
  return (
    <section className="section bg-grey">
      <div className="wrap grid items-start gap-8 lg:grid-cols-[480px_1fr] lg:gap-20">
        <div className="flex flex-col gap-4 text-center lg:text-left">
          <p className="t-small font-medium text-purple">{copy.eyebrow}</p>
          <h1 className="t-section">{copy.title}</h1>
          <p className="t-lead text-muted">{copy.lead}</p>
          <dl className="mt-2">
            {items.map(([k, v]) => <div key={k} className="border-t border-line py-4"><dt className="t-small text-muted">{k}</dt><dd className="t-lead font-medium">{v}</dd></div>)}
          </dl>
        </div>
        <div className="rounded-(--card-radius) bg-white p-(--card-pad) lg:p-10"><ContactForm /></div>
      </div>
    </section>
  );
}
