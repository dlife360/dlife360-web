import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck, FileText, Mail, MailOpen, MapPin, UserCheck, Wallet } from "lucide-react";
import { AgencyCard } from "@/components/AgencyCard";
import { CategoryPills } from "@/components/home/CategoryPills";
import { SwipeRow } from "@/components/SwipeRow";
import { NewsSection } from "@/components/home/NewsSection";
import { ProblemSolution } from "@/components/home/ProblemSolution";
import { RotatingPill } from "@/components/home/RotatingPill";
import { Process } from "@/components/Process";
import { Art } from "@/components/ui/Art";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Avatar } from "@/components/ui/Avatar";
import { HomeCta } from "@/components/HomeCta";
import { heroPoints, problems } from "@/content/home";
import { formatDate, postTabsFor, showDates } from "@/content/posts";
import { getAgencies, getCopy, getPosts } from "@/lib/cms";
import type { CopyOf } from "@/content/copy";
import { site } from "@/content/site";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getCopy("homeCopy");
  return pageMeta({ title: c.seoTitle, description: c.seoDescription, path: "/", absoluteTitle: true });
}

const pointIcons = { FileText, CircleCheck, MailOpen };

/**
 * Icon list, one line per point, always left-aligned so the icons line up.
 * `centered` centres the list as a block below desktop (used under the centred hero heading).
 */
function Points({ items, centered }: { items: { Icon: typeof Mail; text: string }[]; centered?: boolean }) {
  return (
    <ul className={`flex max-w-full flex-col gap-3 text-left lg:mx-0 lg:gap-2 ${centered ? "mx-auto w-fit" : "w-full"}`}>
      {items.map(({ Icon, text }) => (
        <li key={text} className="t-point flex items-center gap-2 md:gap-3">
          <Icon className="size-4 shrink-0 md:size-5" aria-hidden />
          <span className="min-[360px]:whitespace-nowrap">{text}</span>
        </li>
      ))}
    </ul>
  );
}

// Illustrative only: the homepage never names real agencies in this card.
const exampleMatches = [{ name: "Example Agency A", place: "Kochi, Ernakulam" }, { name: "Example Agency B", place: "Kozhikode" }];

function Hero({ copy, agencyCount }: { copy: CopyOf<"homeCopy">; agencyCount: number }) {
  return (
    <section className="py-8 md:py-16">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_440px] xl:grid-cols-[1fr_520px]">
        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:gap-8 lg:text-left">
          <h1 className="t-display">
            <span className="whitespace-nowrap">{copy.heroLine}</span>
            <span className="mt-2 flex items-center justify-center gap-2 whitespace-nowrap md:gap-3 lg:justify-start">
              <RotatingPill />
              agencies
            </span>
          </h1>
          <Points centered items={heroPoints.map((p, i) => ({ Icon: pointIcons[p.icon], text: [copy.heroPoint1, copy.heroPoint2, copy.heroPoint3][i] }))} />
          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
            <ButtonLink href="/get-matched">Get matched</ButtonLink>
            <ButtonLink href="/agencies" variant="secondary" arrow>Browse {agencyCount} agencies</ButtonLink>
          </div>
        </div>

        {/* Illustration with two floating cards, laid out on a 520px square and scaled to fit. */}
        <div className="@container mx-auto w-full max-w-[520px]">
          <div className="relative aspect-[520/500] w-full">
            <div className="absolute left-0 top-0 w-[520px] origin-top-left [scale:calc(100cqw/520px)]">
              <div aria-hidden className="absolute left-[130px] top-[217px] size-[300px] rounded-full bg-purple/20 blur-[70px]" />
              <div className="absolute left-0 top-0 w-[484px]">
                <Art media={media("hero-desk")} priority sizes="(min-width: 1024px) 484px, 90vw" />
              </div>
              <div className="absolute left-0 top-[99px] flex w-[250px] flex-col gap-3 rounded-[20px] border border-line bg-white px-4 py-4 shadow-card lg:-left-[56px]">
                <p className="flex items-center justify-between font-semibold">
                  Performance brief
                  <span className="rounded-full bg-purple-10 px-2 py-0.5 text-[13px] font-medium text-purple">Matched</span>
                </p>
                <p className="flex gap-3 text-[13px]"><span>₹1–3L / month</span><span>1–3 months</span></p>
              </div>
              <div className="absolute left-[144px] top-[242px] flex w-[360px] flex-col gap-4 rounded-3xl border-[1.5px] border-white bg-white/80 px-6 py-4 shadow-[0_12px_32px_rgb(26_26_46/0.08),0_1px_2px_rgb(26_26_46/0.04)] backdrop-blur-md">
                <div className="border-b-2 border-dark pb-3">
                  <p className="text-[13px] font-medium text-purple">Sample shortlist</p>
                  <p className="text-[20px] font-semibold leading-7">Performance marketing</p>
                  <p className="text-[13px]">We&apos;ve matched you with 2 agencies</p>
                </div>
                {exampleMatches.map((a) => (
                  <div key={a.name} className="flex items-center gap-3">
                    <Avatar name={a.name} size="sm" className="!size-11" />
                    <p className="leading-6">
                      <span className="block font-semibold">{a.name}</span>
                      <span className="block text-[13px]">{a.place}</span>
                    </p>
                  </div>
                ))}
                <p className="flex items-center justify-end gap-1 text-[13px]">Compare both <ArrowRight className="size-4" aria-hidden /></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const paths = [
  {
    title: "Browse yourself", href: "/agencies", cta: "Browse agencies", art: "path-self-serve" as const, recommended: false,
    points: [
      { Icon: MapPin, text: "Filter by district and service" },
      { Icon: Wallet, text: "See services, team size and minimum budget" },
    ],
  },
  {
    title: "Let us shortlist", href: "/get-matched", cta: "Get matched", art: "path-guided" as const, recommended: true,
    points: [
      { Icon: FileText, text: "Share your brief, budget and timeline" },
      { Icon: UserCheck, text: "We review the agencies for you" },
      { Icon: MailOpen, text: "Two agencies in 5 working days" },
    ],
  },
];

export default async function Home() {
  const [agencies, posts, copy] = await Promise.all([getAgencies(), getPosts(), getCopy("homeCopy")]);
  const featured = agencies.filter((a) => a.featured);
  const news = posts
    .map((p) => ({
      slug: p.slug, title: p.title, category: p.category, label: p.label ?? p.category, lead: Boolean(p.homeLead),
      author: p.author.name, meta: [...(showDates ? [formatDate(p.date)] : []), `${p.minutes} min read`],
      art: p.cover ?? (p.image ? media(p.image) : null), gradient: p.gradient,
    }));

  return (
    <>
      <Hero copy={copy} agencyCount={agencies.length} />

      <section className="section bg-grey">
        <div className="wrap flex flex-col gap-(--header-gap)">
          <div className="flex flex-col items-center gap-2 text-center lg:flex-row lg:justify-between lg:text-left">
            <h2 className="t-section">{copy.vettedTitle}</h2>
            <Link href="/agencies" className="t-lead inline-flex min-h-11 items-center gap-1 font-medium text-blue">
              See all {agencies.length} agencies <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <SwipeRow label="Listed agencies" className="flex flex-col gap-2">
            {featured.map((a) => <li key={a.slug}><AgencyCard agency={a} /></li>)}
          </SwipeRow>
        </div>
      </section>

      <section className="section">
        <div className="wrap flex flex-col gap-(--header-gap) lg:gap-16">
          <SectionHeading title={copy.problemTitle} intro={copy.problemIntro} />
          <ProblemSolution items={problems.map((p) => ({ ...p, art: media(p.art) }))} />
        </div>
      </section>

      <Process />

      <section className="section">
        <div className="wrap flex flex-col gap-(--header-gap)">
          <SectionHeading title={copy.categoriesTitle} intro={copy.categoriesIntro} />
          <CategoryPills />
        </div>
      </section>

      <section className="section bg-grey">
        <div className="wrap flex flex-col gap-(--header-gap) lg:gap-10">
          <h2 className="t-section text-center">{copy.discoverTitle}</h2>
          <div className="grid items-center gap-(--card-gap) lg:grid-cols-2 lg:gap-8">
            {paths.map((p) => (
              <article key={p.title} className={`relative flex flex-col items-start gap-6 rounded-(--panel-radius) bg-white p-(--card-pad) lg:px-12 lg:pb-8 ${p.recommended ? "shadow-lift lg:pt-[72px]" : "border border-line lg:pt-12"}`}>
                {p.recommended && (
                  <p className="rounded-full bg-purple-10 px-3 py-1.5 text-[14px] font-medium text-purple lg:absolute lg:right-11 lg:top-5">Most brands choose this</p>
                )}
                <h3 className="t-h2 w-full text-center lg:text-left">{p.title}</h3>
                <Points items={p.points} />
                <div className="flex w-full items-end justify-center gap-4 lg:justify-between">
                  <ButtonLink href={p.href} arrow>{p.cta}</ButtonLink>
                  <div className="hidden w-[100px] shrink-0 md:block"><Art media={media(p.art)} sizes="110px" className="w-full" /></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {news.length > 0 && (
        <section className="section">
          <div className="wrap">
            <NewsSection title={copy.newsTitle} tabs={postTabsFor(posts)} items={news} />
          </div>
        </section>
      )}

      <HomeCta />
    </>
  );
}
