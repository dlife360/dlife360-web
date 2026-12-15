import { Toc } from "@/components/blog/Toc";
import { site } from "@/content/site";
import { RichText } from "@/components/PageSections";
import type { LegalContent } from "@/lib/cms";

export function LegalPage({ doc }: { doc: LegalContent }) {
  const toc = doc.sections.map((s, i) => ({ id: `section-${i + 1}`, label: `${i + 1}. ${s.heading}` }));
  return (
    <>
      <header className="bg-grey py-12 lg:py-24">
        <div className="wrap flex flex-col gap-4">
          <p className="t-small font-medium text-purple">Legal</p>
          <h1 className="t-section !text-left">{doc.title}</h1>
          <p className="t-lead max-w-[720px] text-muted">Last updated: {doc.updated}.{!doc.written && " Placeholder text, to be replaced with the final legal copy."}</p>
        </div>
      </header>
      <div className="py-10 lg:py-16">
        <div className="wrap grid gap-8 lg:grid-cols-[280px_minmax(0,760px)] lg:gap-24">
          <Toc items={toc} targetId="legal-body" />
          <div className="flex flex-col gap-10">
            <div id="legal-body" className="flex flex-col gap-10">
              {doc.sections.map((s, i) => (
                <section key={s.heading} id={`section-${i + 1}`} className="flex flex-col gap-3">
                  <h2 className="t-h3">{i + 1}. {s.heading}</h2>
                  {s.body?.length ? (
                    <RichText body={s.body} />
                  ) : (
                    [0, 1].map((n) => (
                    <p key={n} className="leading-7 text-muted">This section is placeholder copy for the legal team to replace. It explains, in plain language, what DLife 360 does, what information is involved and what choices users have. Keep paragraphs short and avoid jargon so brands and agencies can understand it quickly.</p>
                    ))
                  )}
                </section>
              ))}
            </div>
            <div className="rounded-(--card-radius) bg-purple-10 p-7">
              <h2 className="t-h4">Questions about this policy?</h2>
              <p className="mt-1 text-muted">Email <a href={`mailto:${site.email}`} className="underline">{site.email}</a> or WhatsApp us at <a href={site.whatsappUrl} className="underline">{site.whatsapp}</a>.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
