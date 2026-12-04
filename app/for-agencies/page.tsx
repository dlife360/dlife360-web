import type { Metadata } from "next";
import { Check, Clock, MapPin, Wallet } from "lucide-react";
import { ArtCard, Band, ClosingCta, Faq, PageHero, Points, Proof } from "@/components/marketing";
import { SwipeRow } from "@/components/SwipeRow";
import { ButtonLink } from "@/components/ui/Button";
import { MetaList } from "@/components/ui/MetaList";
import { sampleBriefs } from "@/content/briefs";
import { agencyFaqs } from "@/content/faqs";
import { plans } from "@/content/plans";
import { site } from "@/content/site";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "For agencies: list your agency in Kerala",
  description: "List your agency on DLife 360 and receive brand briefs that fit your services, budget and district. Free to list.",
  path: "/for-agencies",
});

const benefits = [
  { title: "A verified profile", text: "A profile page with your services, work and references, plus a badge once we verify you.", art: "agencies-get-1" },
  { title: "Briefs that fit", text: "We send you brand briefs that match your services, budget range and location.", art: "agencies-get-2" },
  { title: "Visibility across Kerala", text: "Appear in the directory, district pages and our blog spotlights.", art: "agencies-get-3" },
] as const;

const steps = [
  { title: "Apply", points: ["Tell us about your agency", "Add portfolio and references"], art: "agencies-step-1" },
  { title: "Get reviewed", points: ["We check registration and work", "We call one client reference"], art: "agencies-step-2" },
  { title: "Receive briefs", points: ["Your profile goes live", "Brands that fit reach you"], art: "agencies-step-3" },
] as const;

export default function ForAgenciesPage() {
  return (
    <>
      <PageHero
        eyebrow="For agencies"
        title="Get found by brands looking for you in Kerala"
        text="DLife 360 matches brands with vetted agencies. List your agency and receive briefs that fit your services, budget and district."
        actions={<><ButtonLink href="/list-your-agency">List your agency</ButtonLink><ButtonLink href="#how-it-works" variant="outline">See how it works</ButtonLink></>}
        note="Free to list · Reviewed in 5 working days"
        art={media("agencies-hero")}
      />

      <Band title="What you get" intro="Everything you need to win the right clients, without cold pitching." grey>
        <SwipeRow label="What you get" className="flex flex-col gap-2">
          {benefits.map((c) => (
            <ArtCard key={c.title} title={c.title} art={media(c.art)} filled>
              <p className="text-muted">{c.text}</p>
            </ArtCard>
          ))}
        </SwipeRow>
      </Band>

      <Band title="Briefs brands send us" intro="A sample of the requests agencies on DLife 360 receive. Details are illustrative.">
        <SwipeRow label="Sample briefs" className="flex flex-col gap-2">
          {sampleBriefs.map((b) => (
            <li key={b.title} className="flex flex-col items-center gap-3 rounded-(--card-radius) border border-line p-6 text-center lg:items-start lg:text-left">
              <p className="t-small font-medium text-purple">{b.sector}</p>
              <h3 className="t-h4">{b.title}</h3>
              <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">{b.tags.map((t) => <li key={t} className="t-small rounded-full bg-grey px-2.5 py-1">{t}</li>)}</ul>
              <MetaList className="mt-auto justify-center lg:justify-start" items={b.meta.split(" · ").map((text, i) => ({ text, Icon: [Wallet, Clock, MapPin][i] ?? MapPin }))} />
            </li>
          ))}
        </SwipeRow>
      </Band>

      <Proof
        quote="We stopped chasing cold leads. The briefs we get through DLife 360 already match our services and budget."
        name="Agency founder"
        role="Performance agency, Kochi"
        stats={[{ value: "140+", label: "agencies across Kerala in the directory" }, { value: "14", label: "districts covered, from Kasaragod to Trivandrum" }]}
      />

      <Band title="Simple plans" intro="Start free. Upgrade when you want priority in matches. Prices are placeholders." grey align="center">
        <ul className="mx-auto grid w-full max-w-[864px] items-start gap-(--card-gap) md:grid-cols-2">
          {plans.map((p) => (
            <li key={p.id} className={`flex flex-col gap-5 rounded-(--card-radius) p-(--card-pad) text-center lg:p-9 lg:text-left ${p.recommended ? "bg-dark text-white" : "bg-white"}`}>
              <h3 className="t-h3 flex items-center justify-center gap-2.5 lg:justify-start">
                {p.name}
                {p.recommended && <span className="t-small rounded-full bg-purple px-2.5 py-0.5 font-medium">Recommended</span>}
              </h3>
              <p className="flex items-end justify-center gap-2 lg:justify-start">
                <span className="text-[40px] font-semibold leading-none">{p.price}</span>
                <span className={`t-small ${p.recommended ? "text-white/70" : "text-muted"}`}>{p.period}</span>
              </p>
              <ul className="flex flex-col gap-3">
                {p.features.map((f) => <li key={f} className={`flex items-center justify-center gap-2 lg:justify-start ${p.recommended ? "text-white/85" : "text-muted"}`}><Check className="size-4 shrink-0" aria-hidden />{f}</li>)}
              </ul>
              <ButtonLink href={`/list-your-agency?plan=${p.id}`} variant={p.recommended ? "outline" : "primary"} className="md:!w-full">{p.cta}</ButtonLink>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="how-it-works" title="Getting started is easy">
        <SwipeRow as="ol" label="Getting started" className="flex flex-col gap-2">
          {steps.map((s) => (
            <ArtCard key={s.title} title={s.title} art={media(s.art)}>
              <Points items={s.points} />
            </ArtCard>
          ))}
        </SwipeRow>
      </Band>

      <Faq
        name="agency-faq"
        title="Questions agencies ask"
        intro={`Anything else? WhatsApp us at ${site.whatsapp}.`}
        action={<ButtonLink href="/list-your-agency">List your agency</ButtonLink>}
        items={agencyFaqs}
      />

      <ClosingCta
        title="Ready to meet brands that fit?"
        text="Apply in about 10 minutes. We review every agency within 5 working days."
        action={<ButtonLink href="/list-your-agency" variant="outline" className="!border-white">List your agency</ButtonLink>}
      />
    </>
  );
}
