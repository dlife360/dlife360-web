import Link from "next/link";
import type { ReactNode } from "react";
import { Faq } from "@/components/marketing";
import { Art } from "@/components/ui/Art";
import { Avatar } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { toMedia, type PageSection } from "@/lib/cms";
import { safeHref } from "@/lib/safe-url";

/** Renders the sections an editor stacked up on a page in the Studio, using the site's own styles. */

type Span = { _key?: string; text?: string; marks?: string[] };
type Block = { _key: string; _type: string; style?: string; listItem?: "bullet" | "number"; children?: Span[]; markDefs?: { _key: string; href?: string }[] };

function Inline({ block }: { block: Block }) {
  return (
    <>
      {(block.children ?? []).map((c, i) => {
        let node: ReactNode = c.text;
        for (const mark of c.marks ?? []) {
          if (mark === "strong") node = <strong key={i}>{node}</strong>;
          else if (mark === "em") node = <em key={i}>{node}</em>;
          else {
            const href = safeHref(block.markDefs?.find((d) => d._key === mark)?.href);
            if (href) node = href.startsWith("/") ? <Link key={i} href={href} className="text-purple underline">{node}</Link> : <a key={i} href={href} className="text-purple underline" rel="noopener noreferrer">{node}</a>;
          }
        }
        return <span key={i}>{node}</span>;
      })}
    </>
  );
}

export function RichText({ body }: { body: unknown[] }) {
  const out: ReactNode[] = [];
  const blocks = body as Block[];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b._type !== "block") continue;
    if (b.listItem) {
      const kind = b.listItem;
      const items: Block[] = [];
      while (i < blocks.length && blocks[i].listItem === kind) items.push(blocks[i++]);
      i--;
      const List = kind === "number" ? "ol" : "ul";
      out.push(
        <List key={b._key} className={`flex flex-col gap-2 pl-6 text-muted ${kind === "number" ? "list-decimal" : "list-disc"}`}>
          {items.map((li) => <li key={li._key}><Inline block={li} /></li>)}
        </List>,
      );
    } else if (b.style === "h3") out.push(<h3 key={b._key} className="t-h3 pt-2"><Inline block={b} /></h3>);
    else out.push(<p key={b._key} className="text-[16px] leading-7 text-muted lg:text-[17px]"><Inline block={b} /></p>);
  }
  return <div className="flex flex-col gap-4">{out}</div>;
}

const Button = ({ label, href, variant = "primary" }: { label: string | null; href: string | null; variant?: "primary" | "outline" }) =>
  label && safeHref(href) ? <ButtonLink href={safeHref(href)!} variant={variant} className={variant === "outline" ? "!border-white" : ""}>{label}</ButtonLink> : null;

export function PageSections({ sections }: { sections: PageSection[] }) {
  return (
    <>
      {sections.map((s, i) => {
        const grey = i % 2 === 1 ? "bg-grey" : "";
        switch (s._type) {
          case "heroSection": {
            const art = toMedia(s.image, s.title);
            return (
              <section key={s._key} className="py-8 md:py-16">
                <div className={`wrap grid items-center gap-8 ${art ? "lg:grid-cols-[1fr_520px]" : ""}`}>
                  <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
                    <h1 className="t-display">{s.title}</h1>
                    {s.text && <p className="t-lead max-w-[540px] text-muted">{s.text}</p>}
                    <Button label={s.buttonLabel} href={s.buttonHref} />
                  </div>
                  {art && <div className="mx-auto w-full max-w-[520px]"><Art media={art} priority sizes="(min-width: 1024px) 520px, 90vw" className="w-full" /></div>}
                </div>
              </section>
            );
          }
          case "textSection":
            return (
              <section key={s._key} className={`section ${grey}`}>
                <div className="wrap flex max-w-[760px] flex-col gap-6">
                  {s.heading && <h2 className="t-h2 text-center lg:text-left">{s.heading}</h2>}
                  {s.body && <RichText body={s.body} />}
                </div>
              </section>
            );
          case "cardsSection":
            return (
              <section key={s._key} className={`section ${grey}`}>
                <div className="wrap flex flex-col gap-(--header-gap)">
                  {(s.heading || s.intro) && (
                    <div className="flex flex-col gap-3 text-center">
                      {s.heading && <h2 className="t-h2">{s.heading}</h2>}
                      {s.intro && <p className="t-lead text-muted">{s.intro}</p>}
                    </div>
                  )}
                  <ul className="grid gap-(--card-gap) md:grid-cols-2 lg:grid-cols-3">
                    {(s.cards ?? []).map((c) => {
                      const art = toMedia(c.image, c.title);
                      return (
                        <li key={c.title} className="flex flex-col items-center gap-4 rounded-(--card-radius) bg-white p-(--card-pad) text-center shadow-card">
                          {art && <div className="w-full overflow-hidden rounded-2xl"><Art media={art} sizes="(min-width: 1024px) 360px, 90vw" className="w-full" /></div>}
                          <h3 className="t-h3">{c.title}</h3>
                          {c.text && <p className="text-muted">{c.text}</p>}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </section>
            );
          case "imageTextSection": {
            const art = toMedia(s.image, s.heading ?? "");
            return (
              <section key={s._key} className={`section ${grey}`}>
                <div className={`wrap grid items-center gap-8 ${art ? "lg:grid-cols-2 lg:gap-12" : ""}`}>
                  <div className={`flex flex-col items-center gap-4 text-center lg:items-start lg:text-left ${s.imageSide === "left" ? "lg:order-2" : ""}`}>
                    {s.heading && <h2 className="t-h2">{s.heading}</h2>}
                    {s.text && <p className="t-lead whitespace-pre-line text-muted">{s.text}</p>}
                    <Button label={s.buttonLabel} href={s.buttonHref} />
                  </div>
                  {art && <div className="mx-auto w-full max-w-[560px]"><Art media={art} sizes="(min-width: 1024px) 560px, 90vw" className="w-full" /></div>}
                </div>
              </section>
            );
          }
          case "faqSection":
            return (
              <Faq key={s._key} name={`faq-${s._key}`} title={s.heading ?? "Frequently asked questions"} intro={s.intro ?? ""} action={null} items={(s.items ?? []).map((q) => ({ q: q.question, a: q.answer }))} />
            );
          case "testimonialsSection":
            return (
              <section key={s._key} className={`section ${grey}`}>
                <div className="wrap flex flex-col gap-(--header-gap)">
                  {s.heading && <h2 className="t-h2 text-center">{s.heading}</h2>}
                  <ul className="grid gap-(--card-gap) md:grid-cols-2 lg:grid-cols-3">
                    {(s.items ?? []).filter(Boolean).map((t) => {
                      const photo = toMedia(t.photo, t.name);
                      return (
                        <li key={t.name} className="rounded-3xl border border-blue-12 bg-blue-12/40 p-6">
                          <figure className="flex h-full flex-col items-center gap-4 text-center lg:items-start lg:text-left">
                            {photo ? <div className="relative size-16 overflow-hidden rounded-full"><Art media={photo} fill fit="cover" sizes="64px" className="!rounded-full" /></div> : <Avatar name={t.name} size="lg" className="!size-16 !text-[22px]" />}
                            <blockquote className="flex-1">{t.quote}</blockquote>
                            <figcaption><span className="block font-semibold">{t.name}</span><span className="t-small text-muted">{t.role}</span></figcaption>
                          </figure>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </section>
            );
          case "ctaSection":
            return (
              <section key={s._key} className="py-12 lg:py-[72px]">
                <div className="wrap">
                  <div className="flex flex-col items-center gap-5 rounded-(--panel-radius) bg-dark px-5 py-12 text-center text-white lg:py-16">
                    <h2 className="t-h2">{s.heading}</h2>
                    {s.text && <p className="t-lead text-white/70">{s.text}</p>}
                    <Button label={s.buttonLabel} href={s.buttonHref} variant="outline" />
                  </div>
                </div>
              </section>
            );
        }
      })}
    </>
  );
}
