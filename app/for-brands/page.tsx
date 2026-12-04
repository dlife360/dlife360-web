import type { Metadata } from "next";
import { ArtCard, Band, ClosingCta, Faq, PageHero, Points, Proof } from "@/components/marketing";
import { CategoryPills } from "@/components/home/CategoryPills";
import { SwipeRow } from "@/components/SwipeRow";
import { Avatar } from "@/components/ui/Avatar";
import { MetaList } from "@/components/ui/MetaList";
import { Check, MapPin, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { brandFaqs } from "@/content/faqs";
import { site } from "@/content/site";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "For brands: get a shortlist of Kerala agencies",
  description: "Share your brief. We assess vetted agencies across Kerala and send you 2 that fit. Free for brands, with no obligation to hire.",
  path: "/for-brands",
});

const why = [
  { title: "Vetted agencies", text: "Every agency is reviewed for registration, portfolio and client references.", art: "brands-why-1" },
  { title: "A shortlist of 2", text: "No long lists. Two agencies that fit your goals, budget and district.", art: "brands-why-2" },
  { title: "Free for brands", text: "Submitting a brief costs nothing and you are never obliged to hire.", art: "brands-why-3" },
] as const;

const steps = [
  { title: "Share your brief", points: ["Goals, budget and timeline", "Takes about 5 minutes"], art: "brands-step-1" },
  { title: "We assess and match", points: ["We review vetted agencies", "Checking fit, capacity and track record"], art: "brands-step-2" },
  { title: "Meet your shortlist", points: ["2 agencies in 5 working days", "Meet both and choose"], art: "brands-step-3" },
] as const;

const brief = [["Budget", "₹1L to ₹2L"], ["Start", "In 2 weeks"], ["Location", "Kochi"], ["Language", "Malayalam, English"]];
const matches = [
  { name: "Dovetail Creative", meta: "Kochi · 12 people", services: "Performance marketing, Meta ads", fit: "Fit 92%" },
  { name: "Vantage Performance", meta: "Kozhikode · 20 people", services: "Performance marketing, SEO", fit: "Fit 88%" },
];

export default function ForBrandsPage() {
  return (
    <>
      <PageHero
        eyebrow="For brands"
        title="Find the right agency in Kerala, shortlisted for you"
        text="Share your brief. We assess vetted agencies across Kerala and send you 2 that fit, in 5 working days."
        actions={<><ButtonLink href="/get-matched">Get matched</ButtonLink><ButtonLink href="/agencies" variant="outline">Browse agencies</ButtonLink></>}
        note="Free for brands · No obligation to hire"
        art={media("brands-hero")}
      />

      <Band title="Why brands use DLife 360" intro="Skip the cold calls and endless proposals." grey>
        <SwipeRow label="Why brands use DLife 360" className="flex flex-col gap-2">
          {why.map((c) => (
            <ArtCard key={c.title} title={c.title} art={media(c.art)} filled>
              <p className="text-muted">{c.text}</p>
            </ArtCard>
          ))}
        </SwipeRow>
      </Band>

      <Band title="What a shortlist looks like" intro="An example of a brief and the two agencies we would send back.">
        <div className="grid gap-(--card-gap) lg:grid-cols-3">
          <article className="flex flex-col gap-4 rounded-(--card-radius) bg-grey p-(--card-pad) text-center lg:text-left">
            <p className="t-small font-medium text-purple">Your brief</p>
            <h3 className="t-h3">Meta ads for a new villa project</h3>
            <dl className="flex flex-col gap-3">
              {brief.map(([k, v]) => <div key={k} className="t-small flex justify-between gap-4"><dt className="text-muted">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}
            </dl>
          </article>
          {matches.map((m) => (
            <article key={m.name} className="flex flex-col items-center gap-4 rounded-(--card-radius) border border-line p-(--card-pad) text-center lg:items-start lg:text-left">
              <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-3.5">
                <Avatar name={m.name} size="lg" />
                <div><h3 className="t-h4">{m.name}</h3><MetaList className="mt-1 justify-center lg:justify-start" items={m.meta.split(" · ").map((text, i) => ({ text, Icon: [MapPin, Users][i] ?? MapPin }))} /></div>
              </div>
              <p className="text-muted">{m.services}</p>
              <p className="t-small rounded-full bg-purple-10 px-3 py-1 font-medium text-purple">{m.fit}</p>
              <MetaList stack items={[{ Icon: Check, text: "Verified" }, { Icon: Check, text: "Recommended for budgets of ₹1L+" }]} />
            </article>
          ))}
        </div>
      </Band>

      <Proof
        quote="We had two agencies to compare instead of twenty. Both understood our market from the first call."
        name="Marketing head"
        role="Real estate brand, Kochi"
        stats={[{ value: "2", label: "agencies in every shortlist, no long lists" }, { value: "5", label: "working days from brief to shortlist" }]}
      />

      <Band id="how-it-works" title="How it works" grey>
        <SwipeRow as="ol" label="How it works" className="flex flex-col gap-2">
          {steps.map((s) => (
            <ArtCard key={s.title} title={s.title} art={media(s.art)} filled>
              <Points items={s.points} />
            </ArtCard>
          ))}
        </SwipeRow>
      </Band>

      <Band title="Agencies across 16 categories" intro="From performance marketing to video production." align="center">
        <div className="flex flex-col items-center gap-8">
          <CategoryPills />
          <ButtonLink href="/agencies" variant="outline">Browse all agencies</ButtonLink>
        </div>
      </Band>

      <Faq
        name="brand-faq"
        title="Questions brands ask"
        intro={`Anything else? WhatsApp us at ${site.whatsapp}.`}
        action={<ButtonLink href="/get-matched">Get matched</ButtonLink>}
        items={brandFaqs}
      />

      <ClosingCta
        title="Tell us what you need"
        text="Get a shortlist of 2 vetted agencies in 5 working days."
        action={<ButtonLink href="/get-matched" variant="outline" className="!border-white">Get matched</ButtonLink>}
      />
    </>
  );
}
