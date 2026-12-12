import { Check, Minus, Plus } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import type { ReactNode } from "react";
import { Art } from "@/components/ui/Art";
import type { ResolvedMedia } from "@/lib/media";
import { JsonLd } from "@/lib/jsonld";

export function PageHero({ eyebrow, title, text, actions, note, art }: {
  eyebrow: string; title: string; text: string; actions: ReactNode; note: string; art: ResolvedMedia;
}) {
  return (
    <section className="py-8 md:py-16">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[600px_1fr]">
        <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:gap-6 lg:text-left">
          <p className="t-small rounded-full bg-purple-10 px-3.5 py-1 font-medium text-purple">{eyebrow}</p>
          <h1 className="t-display">{title}</h1>
          <p className="t-lead max-w-[540px] text-muted">{text}</p>
          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">{actions}</div>
          <ul className="t-small flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-muted lg:justify-start">
            {note.split(" · ").map((n) => <li key={n} className="flex items-center gap-1.5"><Check className="size-4 shrink-0 text-purple" aria-hidden />{n}</li>)}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-[520px] lg:mr-0"><Art media={art} priority sizes="(min-width: 1024px) 520px, 90vw" className="w-full" /></div>
      </div>
    </section>
  );
}

export function Band({ title, intro, grey, id, align = "left", children }: {
  title: string; intro?: string; grey?: boolean; id?: string; align?: "left" | "center"; children: ReactNode;
}) {
  return (
    <section id={id} className={`section ${grey ? "bg-grey" : ""}`}>
      <div className="wrap flex flex-col gap-(--header-gap)">
        <div className={`flex flex-col gap-3 text-center lg:gap-4 ${align === "left" ? "lg:text-left" : ""}`}>
          <h2 className="t-h2">{title}</h2>
          {intro && <p className="t-lead text-muted">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Key numbers first, then the quote. */
export function Proof({ quote, name, role, photo, stats }: {
  quote: string; name: string; role: string; photo?: ResolvedMedia; stats: { value: string; label: string }[];
}) {
  return (
    <section className="section bg-purple-10">
      <div className="wrap grid items-center gap-(--card-gap) lg:grid-cols-[1fr_680px] lg:gap-12">
        <dl className="grid grid-cols-2 gap-(--card-gap) lg:grid-cols-1 lg:gap-8">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end gap-1 rounded-(--card-radius) bg-white/70 p-4 text-center lg:bg-transparent lg:p-0 lg:text-left">
              <dt className="t-small text-muted lg:text-[16px]">{s.label}</dt>
              <dd className="text-[36px] font-semibold leading-tight text-purple lg:text-[56px]">{s.value}</dd>
            </div>
          ))}
        </dl>
        <figure className="flex flex-col items-center gap-5 rounded-(--card-radius) bg-white p-(--card-pad) text-center lg:items-start lg:p-10 lg:text-left">
          <span aria-hidden className="h-8 text-[56px] font-semibold leading-none text-purple">“</span>
          <blockquote className="t-h3">{quote}</blockquote>
          <figcaption className="flex flex-col items-center gap-3 lg:flex-row lg:gap-3.5">
            {photo?.src ? (
              <span className="relative size-12 overflow-hidden rounded-full"><Art media={photo} fill fit="cover" sizes="48px" className="!rounded-full" /></span>
            ) : (
              <Avatar name={name} size="md" />
            )}
            <span className="leading-5"><span className="block font-semibold">{name}</span><span className="t-small text-muted">{role}</span></span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** Card with an illustration on top and centred text. */
export function ArtCard({ title, art, filled, children }: {
  title: string; art: ResolvedMedia; filled?: boolean; children: ReactNode;
}) {
  return (
    <li className={`flex h-full flex-col items-center gap-3 rounded-(--card-radius) bg-white p-(--card-pad) text-center ${filled ? "" : "border border-line"}`}>
      <div className="mb-2 w-full overflow-hidden rounded-2xl bg-purple-10"><Art media={art} sizes="320px" className="w-full" /></div>
      <h3 className="t-h3">{title}</h3>
      {children}
    </li>
  );
}

export function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-1.5 text-center text-muted">
      {items.map((p) => <li key={p}>{p}</li>)}
    </ul>
  );
}

export type FaqItem = { q: string; a?: string };

/** Native accordion: one open at a time, works without JavaScript. Only answered questions go into structured data. */
export function Faq({ title, intro, action, items, name }: { title: string; intro: ReactNode; action: ReactNode; items: FaqItem[]; name: string }) {
  const answered = items.filter((i) => i.a);
  return (
    <section className="section bg-grey">
      <JsonLd
        data={{
          "@context": "https://schema.org", "@type": "FAQPage",
          mainEntity: answered.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
        }}
      />
      <div className="wrap grid gap-(--header-gap) lg:grid-cols-[400px_1fr] lg:gap-20">
        <div className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
          <h2 className="t-h2">{title}</h2>
          <p className="t-lead text-muted">{intro}</p>
          {action}
        </div>
        <div className="flex flex-col gap-3">
          {items.map((i, n) => (
            <details key={i.q} name={name} open={n === 0} className="group rounded-2xl bg-white">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium lg:px-6 [&::-webkit-details-marker]:hidden">
                {i.q}
                <Plus className="size-5 shrink-0 group-open:hidden" aria-hidden />
                <Minus className="hidden size-5 shrink-0 text-purple group-open:block" aria-hidden />
              </summary>
              <p className="px-5 pb-5 text-muted lg:px-6">{i.a ?? "[Answer to come]"}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingCta({ title, text, action }: { title: string; text: string; action: ReactNode }) {
  return (
    <section className="py-12 lg:py-[72px]">
      <div className="wrap">
        <div className="flex flex-col items-center gap-5 rounded-(--panel-radius) bg-dark px-5 py-12 text-center text-white lg:py-16">
          <h2 className="t-h2">{title}</h2>
          <p className="t-lead text-white/70">{text}</p>
          {action}
        </div>
      </div>
    </section>
  );
}
