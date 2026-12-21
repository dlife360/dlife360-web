import type { Metadata } from "next";
import { Check, Clock, MapPin, Wallet } from "lucide-react";
import { ArtCard, Band, ClosingCta, Faq, PageHero, Points, Proof } from "@/components/marketing";
import { SwipeRow } from "@/components/SwipeRow";
import { ButtonLink } from "@/components/ui/Button";
import { MetaList } from "@/components/ui/MetaList";
import { sampleBriefs } from "@/content/briefs";
import { getAgencies, getCopy, getFaqs, getTestimonials } from "@/lib/cms";
import { plans } from "@/content/plans";
import { site } from "@/content/site";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getCopy("forAgenciesCopy");
  return pageMeta({ title: c.seoTitle, description: c.seoDescription, path: "/for-agencies" });
}

const benefits = [
  { title: "Your own profile page", text: "Your services, work and clients, plus a Verified badge once we've checked you.", art: "agencies-get-1" },
  { title: "Briefs that fit", text: "We send you brand briefs that match your services, budget range and location.", art: "agencies-get-2" },
  { title: "Visibility across Kerala", text: "Appear in the directory, district pages and our blog spotlights.", art: "agencies-get-3" },
] as const;

const steps = [
  { title: "Apply", points: ["Tell us about your agency", "Add your work and a client reference"], art: "agencies-step-1" },
  { title: "We review", points: ["We check your registration and work", "We call one client"], art: "agencies-step-2" },
  { title: "Start getting briefs", points: ["Your profile goes live", "Brands that fit can reach you"], art: "agencies-step-3" },
] as const;

export default async function ForAgenciesPage() {
  const [agencyFaqs, copy, listed] = await Promise.all([getFaqs("agencies"), getCopy("forAgenciesCopy"), getAgencies()]);
  const [proof] = await getTestimonials("for-agencies");
  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.heroTitle}
        text={copy.heroText}
        actions={<><ButtonLink href="/list-your-agency">List your agency</ButtonLink><ButtonLink href="/list-your-agency?claim=1" variant="outline">Already listed? Claim your profile</ButtonLink></>}
        note={copy.heroNote}
        art={media("agencies-hero")}
      />

      <Band title={copy.getTitle} intro={copy.getIntro} grey>
        <SwipeRow label="What you get" className="flex flex-col gap-2">
          {benefits.map((c) => (
            <ArtCard key={c.title} title={c.title} art={media(c.art)} filled>
              <p className="text-muted">{c.text}</p>
            </ArtCard>
          ))}
        </SwipeRow>
      </Band>

      <Band title={copy.briefsTitle} intro={copy.briefsIntro}>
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
        quote={proof?.quote ?? "We stopped chasing cold leads. The briefs we get through DLife360 already match our services and budget."}
        name={proof?.name ?? "Vishal"}
        role={proof?.role ?? "VP Sales, digital marketing agency, Kochi"}
        photo={proof?.photo}
        stats={[{ value: String(listed.length), label: "agencies across Kerala in the directory" }, { value: "14", label: "districts, from Kasaragod to Thiruvananthapuram" }]}
      />

      <Band title={copy.plansTitle} intro={copy.plansIntro} grey align="center">
        <ul className="mx-auto grid w-full max-w-[864px] items-start gap-(--card-gap) md:grid-cols-2">
          {plans.map((p) => (
            <li key={p.id} className={`flex flex-col gap-5 rounded-(--card-radius) p-(--card-pad) text-center lg:p-9 lg:text-left ${p.recommended ? "bg-dark text-white" : "bg-white"}`}>
              <h3 className="t-h3 flex items-center justify-center gap-2.5 lg:justify-start">
                {p.name}
                {p.recommended && <span className="t-small rounded-full bg-purple px-2.5 py-0.5 font-medium">Recommended</span>}
              </h3>
              <p className={`${p.recommended ? "text-white/70" : "text-muted"}`}>{p.tagline}</p>
              <ul className="flex flex-col gap-3">
                {p.features.map((f) => <li key={f} className={`flex items-center justify-center gap-2 lg:justify-start ${p.recommended ? "text-white/85" : "text-muted"}`}><Check className="size-4 shrink-0" aria-hidden />{f}</li>)}
              </ul>
              <ButtonLink href={`/list-your-agency?plan=${p.id}`} variant={p.recommended ? "outline" : "primary"} className="md:!w-full">{p.cta}</ButtonLink>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="how-it-works" title={copy.howTitle}>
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
        title={copy.faqTitle}
        intro={`Anything else? WhatsApp us on ${site.whatsapp} (Mon to Sat, 9:30 am to 6:30 pm IST).`}
        action={<ButtonLink href="/list-your-agency">List your agency</ButtonLink>}
        items={agencyFaqs}
      />

      <ClosingCta
        title={copy.ctaTitle}
        text={copy.ctaText}
        action={<ButtonLink href="/list-your-agency" variant="outline" className="!border-white">List your agency</ButtonLink>}
      />
    </>
  );
}
