import type { Metadata } from "next";
import Link from "next/link";
import { AgencyCard } from "@/components/AgencyCard";
import { DirectorySearch } from "@/components/agencies/DirectorySearch";
import { Pagination } from "@/components/Pagination";
import { getAgencies } from "@/lib/cms";
import { X } from "lucide-react";
import { categoryName, type CategorySlug } from "@/content/categories";
import { directoryHref, hasFilters, parseFilters, searchAgencies, type Filters } from "@/lib/directory";
import { absolute, JsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

function ResultsBar({ filters, total, all }: { filters: Filters; total: number; all: number }) {
  const active = [
    filters.q && { key: "q" as const, label: `“${filters.q}”` },
    filters.district && { key: "district" as const, label: filters.district },
    filters.category && { key: "category" as const, label: categoryName(filters.category as CategorySlug) },
    filters.tier && { key: "tier" as const, label: filters.tier },
  ].filter(Boolean) as { key: keyof Filters; label: string }[];
  return (
    <div className="flex flex-col gap-3 border-b border-line pb-4 md:flex-row md:items-center md:justify-between">
      <p role="status" className="t-lead">
        {active.length ? (
          <>Showing <strong className="font-semibold">{total}</strong> <span className="text-muted">of {all} agencies</span></>
        ) : (
          <>Showing all <strong className="font-semibold">{all}</strong> <span className="text-muted">agencies</span></>
        )}
      </p>
      {active.length > 0 && (
        <ul className="flex flex-wrap items-center gap-2" aria-label="Active filters">
          {active.map((f) => (
            <li key={f.key}>
              <Link
                href={directoryHref({ ...filters, [f.key]: "", page: 1 })}
                aria-label={`Remove filter: ${f.label}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-purple-10 pl-3.5 pr-2.5 text-[14px] font-medium text-purple"
              >
                {f.label}
                <X className="size-4" aria-hidden />
              </Link>
            </li>
          ))}
          <li>
            <Link href="/agencies" className="inline-flex min-h-11 items-center px-2 text-[14px] font-medium text-blue-ink underline underline-offset-4">
              Clear all
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
}

export async function generateMetadata({ searchParams }: PageProps<"/agencies">): Promise<Metadata> {
  const filters = parseFilters(await searchParams);
  return {
    ...pageMeta({
      title: "Browse verified agencies in Kerala",
      description: "Search vetted Kerala agencies by district, service category and tier, then compare their profiles side by side.",
      path: "/agencies",
    }),
    ...(hasFilters(filters) && { robots: { index: false, follow: true } }),
  };
}

export default async function AgenciesPage({ searchParams }: PageProps<"/agencies">) {
  const filters = parseFilters(await searchParams);
  const agencies = await getAgencies();
  const { items, total, pages, page } = searchAgencies(agencies, filters);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Agencies in Kerala",
          numberOfItems: agencies.length,
          itemListElement: agencies.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: absolute(`/agencies/${a.slug}`) })),
        }}
      />
      {/* Pinned under the header so search and filters stay in reach while scrolling. */}
      <section className="sticky top-(--nav-h) z-30 bg-grey py-3 md:py-6 lg:py-8">
        <div className="wrap">
          <h1 className="sr-only">Browse agencies in Kerala</h1>
          <DirectorySearch key={directoryHref(filters)} initial={filters} />
        </div>
      </section>

      <section className="section">
        <div className="wrap flex flex-col gap-5 md:gap-6">
          <ResultsBar filters={filters} total={total} all={agencies.length} />
          {items.length ? (
            <ul className="grid gap-(--card-gap) md:grid-cols-2 lg:grid-cols-3">
              {items.map((a) => <li key={a.slug}><AgencyCard agency={a} headingLevel="h2" /></li>)}
            </ul>
          ) : (
            <div className="rounded-(--card-radius) bg-grey p-10 text-center">
              <h2 className="t-h3">No agencies match those filters yet</h2>
              <p className="mt-2 text-muted">Try a wider district or category, or share your brief and we&apos;ll shortlist for you.</p>
              <Link href="/get-matched" className="mt-4 inline-flex whitespace-nowrap min-h-12 items-center rounded-full bg-dark px-6 font-medium text-white">Get matched</Link>
            </div>
          )}
          <div className="flex justify-center pt-2">
            <Pagination page={page} pages={pages} hrefFor={(n) => directoryHref({ ...filters, page: n })} />
          </div>
        </div>
      </section>
    </>
  );
}
