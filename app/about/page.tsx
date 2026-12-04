import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileText, Star } from "lucide-react";
import { Principles } from "@/components/about/Principles";
import { Roadmap } from "@/components/about/Roadmap";
import { Avatar } from "@/components/ui/Avatar";
import { Carousel } from "@/components/Carousel";
import { Process } from "@/components/Process";
import { Art } from "@/components/ui/Art";
import { ButtonLink } from "@/components/ui/Button";
import { WhyCompare } from "@/components/about/WhyCompare";
import { afterListing, checks, stats } from "@/content/about";
import { testimonials } from "@/content/testimonials";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About us: bridging brands and agencies in Kerala",
  description: "DLife 360 is Kerala's matchmaking platform for brands and digital marketing agencies. See how we vet agencies and where we're going.",
  path: "/about",
});

const afterIcons = { Star, FileText };

export default function AboutPage() {
  return (
    <>
      <section className="py-8 md:py-16">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_520px]">
          <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <h1 className="t-display">Bridging brands. <span className="block text-purple">Building agencies.</span></h1>
            <p className="t-lead max-w-[440px] text-muted">DLife 360 is Kerala&apos;s matchmaking platform for brands and digital marketing agencies, built so the right partnership is visible before the first conversation.</p>
            <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
              <ButtonLink href="/get-matched">Find your agency match</ButtonLink>
              <ButtonLink href="/list-your-agency" variant="secondary" arrow>List your agency</ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px] pb-24 pt-16 md:pb-28 lg:pb-16 lg:pt-20">
            <p className="absolute left-0 top-0 z-10 flex items-center gap-3 whitespace-nowrap rounded-2xl border border-line bg-white py-2.5 pl-4 pr-3 font-medium shadow-card">
              Agency application
              <span className="rounded-full bg-purple-10 px-2.5 py-1 text-[13px] leading-4 text-purple">Under review</span>
            </p>
            <div className="ml-[4%] w-[86%]"><Art media={media("about-hero")} priority sizes="(min-width: 1024px) 450px, 86vw" className="w-full" /></div>
            <div className="absolute bottom-0 right-0 w-[236px] rounded-3xl border border-white bg-white/85 p-4 shadow-lift backdrop-blur-md md:w-[280px] md:p-5">
              <p className="t-h4">Vetting checklist</p>
              <p className="t-small border-b border-line pb-3 text-muted">Dovetail Creative, Kochi</p>
              <ul className="mt-3 flex flex-col gap-2.5 text-[14px] md:text-[16px]">
                {["Business and registration", "Portfolio and case studies", "Client references"].map((c) => (
                  <li key={c} className="flex items-center gap-2.5"><span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-dark text-white"><Check className="size-3" aria-hidden /></span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-grey">
        <div className="wrap flex flex-col items-center gap-(--header-gap)">
          <div className="flex max-w-[720px] flex-col items-center gap-4 text-center">
            <h2 className="t-h2">Great agencies and ambitious brands kept missing each other</h2>
            <p className="t-lead max-w-[560px] text-muted">Finding an agency in Kerala meant referrals, guesswork and long email chains. We built one place where fit is clear from the start.</p>
          </div>
          <WhyCompare />
        </div>
      </section>

      <Process grey={false} />

      <section className="section bg-grey">
        <div className="wrap flex flex-col gap-(--header-gap)">
          <div className="grid gap-4 text-center lg:grid-cols-2 lg:gap-12 lg:text-left">
            <h2 className="t-h2">Built on years of working with Kerala&apos;s agencies and brands</h2>
            <p className="t-lead text-muted">We&apos;ve worked alongside Kerala&apos;s agencies and brands for years, and DLife 360 is built on that network and trust. What started as introductions between people we knew is now a directory that any brand in the state can use.</p>
          </div>
          <dl className="grid grid-cols-2 gap-(--card-gap) lg:grid-cols-4 lg:gap-5">
            {stats.map((s, i) => (
              <div key={s.label} className={`flex flex-col-reverse justify-end gap-2 rounded-(--card-radius) bg-white p-5 text-center shadow-card lg:min-h-[188px] lg:text-left lg:justify-between lg:p-6 ${i % 2 ? "lg:mt-8" : "lg:mb-8"}`}>
                <dt className="t-small text-muted lg:text-[16px]">{s.label}</dt>
                <dd className="text-[40px] font-medium leading-none tracking-[-0.05em] text-purple lg:text-[56px] lg:text-dark">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap flex flex-col gap-8">
          <div className="flex max-w-[640px] flex-col gap-3 text-center max-lg:mx-auto lg:text-left">
            <h2 className="t-h2">How we vet every agency</h2>
            <p className="t-lead text-muted">A listing on DLife 360 is earned. Every application goes through the same review.</p>
          </div>
          <div className="grid items-start gap-(--card-gap) lg:grid-cols-[648px_1fr] lg:gap-8">
            <div className="flex flex-col gap-5 rounded-(--card-radius) bg-grey p-(--card-pad) shadow-card">
              <h3 className="t-h3 text-center lg:text-left">Before an agency is listed</h3>
              <p className="flex items-center justify-between gap-4 rounded-2xl bg-dark px-5 py-4 text-white">
                <span className="font-medium md:text-[18px]">Every application, the same four checks</span>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-4 border-purple/60 text-[14px] font-semibold md:size-14">4/4</span>
              </p>
              <div className="flex flex-col gap-2.5">
                <p className="t-small text-muted">Checked at application</p>
                <ul className="flex flex-col gap-2.5">
                  {checks.map((c) => (
                    <li key={c} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 md:px-5 md:py-4">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-dark text-white"><Check className="size-3" aria-hidden /></span>
                      <span className="flex-1">{c}</span><span className="t-small shrink-0 rounded-full bg-grey px-2.5 py-0.5 text-muted">Required</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-col gap-5 rounded-(--card-radius) bg-grey p-(--card-pad) shadow-card">
              <h3 className="t-h3 text-center lg:text-left">After listing</h3>
              <ul className="flex flex-col gap-2.5">
                {afterListing.map((a) => {
                  const Icon = afterIcons[a.icon];
                  return (
                    <li key={a.title}>
                      <Link href={a.href} className="flex items-center gap-3 rounded-2xl bg-white p-4">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line"><Icon className="size-4" aria-hidden /></span>
                        <span className="flex-1"><span className="block font-medium">{a.title}</span><span className="t-small text-muted">{a.text}</span></span>
                        <ArrowRight className="size-4 shrink-0" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-grey">
        <div className="wrap flex flex-col gap-(--header-gap)">
          <div className="grid gap-4 text-center lg:grid-cols-2 lg:items-end lg:gap-12 lg:text-left">
            <h2 className="t-h2">Principles behind every match</h2>
            <p className="t-lead text-muted">Five ideas shape who we list, how we match and how we talk to both sides.</p>
          </div>
          <Principles art={media("about-principles")} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Carousel
            label="Client reviews"
            header={
              <div className="flex flex-col gap-3 text-center md:text-left">
                <h2 className="t-h2">What our clients say</h2>
                <p className="text-muted">Brands and partners on working with DLife 360 and its agency network.</p>
              </div>
            }
          >
            {testimonials.map((t) => (
              <li key={t.name} className="rounded-3xl border border-blue-12 bg-blue-12/40 p-6 md:!w-[400px]">
                <figure className="flex h-full flex-col items-center gap-4 text-center lg:items-start lg:text-left">
                  {t.photo && media(t.photo).src ? (
                    <div className="relative size-16 overflow-hidden rounded-full"><Art media={media(t.photo)} fill fit="cover" sizes="64px" className="!rounded-full" /></div>
                  ) : (
                    <Avatar name={t.name} size="lg" className="!size-16 !text-[22px]" />
                  )}
                  <blockquote className="flex-1">{t.quote}</blockquote>
                  <figcaption><span className="block font-semibold">{t.name}</span><span className="t-small text-muted">{t.role}</span></figcaption>
                </figure>
              </li>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="section bg-grey">
        <div className="wrap flex flex-col gap-(--header-gap)">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="t-h2">Where we are, and where we&apos;re going</h2>
            <p className="text-muted">The road from a Kerala directory to a South India network.</p>
          </div>
          <Roadmap />
        </div>
      </section>
    </>
  );
}
