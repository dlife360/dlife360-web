import Link from "next/link";
import { AgencyLogo } from "@/components/ui/AgencyLogo";
import { ArrowUpRight, MapPin } from "lucide-react";
import { allTags, place, type Agency, type Tier } from "@/content/agencies";
import { TagList } from "./TagList";

const tierStyle: Record<Tier, string> = {
  Recommended: "bg-pink-10 text-[#a812cc] border-pink/25",
  Verified: "bg-[#e6f6ec] text-[#176f3d] border-[#176f3d]/20",
  Reviewed: "bg-blue-12 text-[#2449b8] border-blue/20",
  Listed: "bg-wash text-muted border-line",
};

const tierNote: Partial<Record<Tier, string>> = {
  Listed: "Profile put together by DLife360 from public information.",
  Verified: "Details sent by the agency and checked by our team.",
};

export function TierBadge({ tier }: { tier: Tier }) {
  // Every profile starts as Listed, so that label is not shown. Higher tiers still get a badge.
  if (tier === "Listed") return null;
  return (
    <span title={tierNote[tier]} className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 whitespace-nowrap text-[13px] font-medium leading-5 tracking-[-0.01em] ${tierStyle[tier]}`}>
      {tier}
    </span>
  );
}

export function AgencyCard({ agency, headingLevel: Heading = "h3" }: { agency: Agency; headingLevel?: "h2" | "h3" }) {
  const avatar = <AgencyLogo agency={agency} size="lg" />;
  return (
    <article className="relative flex h-full flex-col gap-5 rounded-(--card-radius) bg-white p-5 shadow-card transition hover:shadow-lift lg:gap-6 lg:p-6">
      {/* Centred on phones; avatar beside the name from tablet up. */}
      <div className="flex flex-col items-center gap-3 text-center md:flex-row md:gap-4 md:text-left">
        {avatar}
        <div className="flex min-w-0 flex-col items-center gap-1.5 md:flex-1 md:items-stretch md:gap-1">
          <Heading className="t-h4">
            <Link href={`/agencies/${agency.slug}`} className="after:absolute after:inset-0 after:rounded-(--card-radius)">{agency.name}</Link>
          </Heading>
          <div className="flex flex-col items-center gap-2 md:items-start md:gap-1.5">
            <p className="inline-flex items-center gap-1 rounded-full bg-purple-10 px-2.5 py-0.5 text-[13px] font-medium leading-5 text-purple">
              <MapPin className="size-3.5 shrink-0" aria-hidden />
              {place(agency)}
            </p>
            <TierBadge tier={agency.tier} />
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 rounded-2xl bg-grey p-4 text-center md:text-left">
        <p className="text-muted lg:min-h-[72px]">{agency.summary}</p>
        <hr className="border-line" />
        <TagList tags={allTags(agency)} className="justify-center md:justify-start" />
      </div>
    </article>
  );
}

export function AgencyMiniCard({ agency }: { agency: Agency }) {
  return (
    <article className="relative flex h-full flex-col gap-3 rounded-(--card-radius) bg-white p-5 text-center shadow-card transition hover:shadow-lift lg:text-left">
      <div className="flex items-center justify-between">
        <AgencyLogo agency={agency} size="sm" />
        <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-grey"><ArrowUpRight className="size-4" /></span>
      </div>
      <h3 className="t-h4">
        <Link href={`/agencies/${agency.slug}`} className="after:absolute after:inset-0">{agency.name}</Link>
      </h3>
      <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
        <p className="inline-flex items-center gap-1 rounded-full bg-purple-10 px-2.5 py-0.5 text-[13px] font-medium leading-5 text-purple"><MapPin className="size-3.5" aria-hidden />{agency.city}</p>
        <TierBadge tier={agency.tier} />
      </div>
      <p className="flex-1 text-muted">{agency.summary}</p>
      <ul aria-label="Services" className="flex flex-wrap justify-center gap-2 border-t border-line pt-3 lg:justify-start">
        {allTags(agency).slice(0, 3).map((t) => <li key={t} className="whitespace-nowrap rounded-full bg-grey px-3 py-1 text-[13px] leading-5">{t}</li>)}
        {allTags(agency).length > 3 && <li className="whitespace-nowrap rounded-full bg-purple-10 px-3 py-1 text-[13px] font-medium leading-5 text-purple">+{allTags(agency).length - 3}</li>}
      </ul>
    </article>
  );
}
