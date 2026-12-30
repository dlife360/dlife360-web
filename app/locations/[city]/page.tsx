import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { AgencyCard } from "@/components/AgencyCard";
import { Pagination } from "@/components/Pagination";
import { Faq } from "@/components/marketing";
import { categories } from "@/content/categories";
import { locationCopy } from "@/content/locations";
import { getAgencies, getPosts } from "@/lib/cms";
import { absolute, breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { cities, MIN_SERVICE_AGENCIES, type CitySlug } from "@/lib/taxonomy";

const PER_PAGE = 24;

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(cities).map((city) => ({ city }));

async function inCity(slug: CitySlug) {
  const all = await getAgencies();
  return all.filter((a) => a.district === cities[slug].district).sort((a, b) => a.name.localeCompare(b.name));
}

export async function generateMetadata({ params }: PageProps<"/locations/[city]">): Promise<Metadata> {
  const slug = (await params).city as CitySlug;
  if (!cities[slug]) return {};
  const { name, district } = cities[slug];
  const count = (await inCity(slug)).length;
  return {
    ...pageMeta({
      title: `${count} Digital Marketing Agencies in ${name}, Compared`,
      description: `Compare ${count} digital marketing agencies in ${name} and ${district} by service, team size and minimum budget. Share your brief and get 2 matched agencies free.`,
      path: `/locations/${slug}`,
    }),
    // Draft under review: keep out of Google until the page is approved.
    robots: { index: false, follow: true },
  };
}

const chip = "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-white px-4 text-[14px] font-medium hover:border-purple hover:text-purple";

export default async function CityPage({ params, searchParams }: PageProps<"/locations/[city]">) {
  const slug = (await params).city as CitySlug;
  if (!cities[slug]) notFound();
  const { name, district } = cities[slug];
  const [agencies, posts] = await Promise.all([inCity(slug), getPosts()]);
  const copy = locationCopy[slug];

  const total = agencies.length;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Math.floor(Number((await searchParams).page)) || 1));
  const items = agencies.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const services = categories
    .map((c) => ({ ...c, count: agencies.filter((a) => a.categories.includes(c.slug)).length }))
    .filter((c) => c.count >= MIN_SERVICE_AGENCIES)
    .sort((a, b) => b.count - a.count);
  const top = services.slice(0, 3);
  const serviceHref = (s: string) => `/agencies?district=${district}&category=${s}`;
  const matchHref = `/get-matched?district=${district}`;

  const faqs = [
    { q: `How many digital marketing agencies are there in ${name}?`, a: `The DLife360 directory lists ${total} agencies in ${name} and the rest of ${district}.` },
    { q: `Which services do ${name} agencies offer most?`, a: `${top.map((s) => `${s.name} (${s.count})`).join(", ")}. These are the number of listed agencies that offer each one.` },
    { q: `How much does a digital marketing agency in ${name} cost?`, a: "It depends on the services, the scope of work and how much ad spend is involved. Ask each agency for its minimum monthly budget, and keep ad spend separate from the agency fee." },
    { q: `Should I hire an agency in ${name} or in Bengaluru?`, a: `A ${name} agency is easier to meet and likely to know the local market. An agency elsewhere can make sense for a specialised skill. Compare past work before location.` },
    { q: "How does DLife360 pick the two agencies it sends me?", a: "You share a short brief, and our team shortlists two agencies that fit it within 5 working days." },
    { q: "Is DLife360 free for businesses?", a: "Yes. Browsing the directory and getting matched are free for businesses." },
  ];

  const crumbs = [{ name: "Home", path: "/" }, { name: "Agencies", path: "/agencies" }, { name, path: `/locations/${slug}` }];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          { "@context": "https://schema.org", "@type": "CollectionPage", name: `Digital marketing agencies in ${name}`, url: absolute(`/locations/${slug}`), about: { "@type": "City", name } },
          { "@context": "https://schema.org", "@type": "ItemList", numberOfItems: total, itemListElement: items.map((a, i) => ({ "@type": "ListItem", position: (page - 1) * PER_PAGE + i + 1, name: a.name, url: absolute(`/agencies/${a.slug}`) })) },
        ]}
      />

      <section className="bg-purple-10/40 pb-8 pt-6 md:pb-12 md:pt-8">
        <div className="wrap flex flex-col gap-8 md:gap-10">
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_440px] lg:gap-12">
            <div className="flex flex-col items-start gap-5">
              <nav aria-label="Breadcrumb">
                <ol className="t-small flex gap-2 text-muted">
                  {crumbs.map((c, i) => (
                    <li key={c.path} className="flex gap-2">
                      {i > 0 && <span aria-hidden>›</span>}
                      {i < crumbs.length - 1 ? <Link href={c.path} className="hover:text-purple">{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                    </li>
                  ))}
                </ol>
              </nav>
              <h1 className="t-display">Digital marketing agencies in {name}</h1>
              <p className="t-lead max-w-[600px] text-muted">{copy.intro}</p>
              <Link href={matchHref} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-dark px-7 font-medium text-white hover:bg-purple md:w-auto">Get 2 matched agencies</Link>
            </div>
            <Image src={`/images/cities/${slug}-skyline.webp`} alt={`Illustration of the ${name} skyline`} width={1024} height={768} sizes="(min-width: 1024px) 440px, 90vw" quality={92} preload className="h-auto w-full rounded-(--card-radius) bg-white p-4 shadow-card" />
          </div>

          <dl className="grid grid-cols-2 gap-(--card-gap) lg:grid-cols-4">
            {[{ value: total, label: "agencies" }, ...top.map((s) => ({ value: s.count, label: `offer ${s.name === "SEO" ? s.name : s.name.toLowerCase()}` }))].map((f) => (
              <div key={f.label} className="flex flex-col-reverse rounded-(--card-radius) bg-white p-5 shadow-card lg:px-6">
                <dt className="t-small text-muted">{f.label}</dt>
                <dd className="text-[32px] font-semibold leading-tight text-purple lg:text-[40px]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" id="agencies">
        <div className="wrap flex flex-col gap-6">
          {/* Filter bar: layout only in this draft, not yet wired up. */}
          <div className="flex flex-wrap items-center gap-2 rounded-(--card-radius) bg-grey p-3">
            {["Service", "Team size", "Min budget"].map((f) => (
              <button key={f} type="button" className={chip}>{f}<ChevronDown className="size-4" aria-hidden /></button>
            ))}
            <span className="t-small ml-auto px-2 text-muted">Sorted A–Z</span>
          </div>
          <h2 className="t-h2">Digital marketing companies in {name} ({total})</h2>
          <ul className="grid gap-(--card-gap) md:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => <li key={a.slug}><AgencyCard agency={a} /></li>)}
          </ul>
          <div className="flex justify-center pt-2">
            <Pagination page={page} pages={pages} hrefFor={(n) => (n > 1 ? `/locations/${slug}?page=${n}` : `/locations/${slug}`)} />
          </div>

          <div className="flex flex-col gap-4 pt-6">
            <h2 className="t-h3">Browse {name} agencies by service</h2>
            <ul className="flex flex-wrap gap-2">
              {services.map((s) => <li key={s.slug}><Link href={serviceHref(s.slug)} className={chip}>{s.name} <span className="text-muted">({s.count})</span></Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-purple-10/40">
        <div className="wrap flex flex-col gap-(--header-gap)">
          <h2 className="t-h2">How to choose a digital marketing agency in {name}</h2>
          <ol className="grid gap-(--card-gap) md:grid-cols-2">
            {copy.choose.map((c, i) => (
              <li key={c.title} className="flex flex-col gap-2 rounded-(--card-radius) bg-white p-(--card-pad) shadow-card">
                <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-purple-10 font-semibold text-purple">{i + 1}</span>
                <h3 className="t-h3">{c.title}</h3>
                <p className="text-muted">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq
        name="city-faq"
        title={`Questions about agencies in ${name}`}
        intro="Counts update as agencies join the directory."
        action={<Link href="/contact" className="font-medium text-blue-ink underline underline-offset-4">Ask us something else</Link>}
        items={faqs}
      />

      <section className="section">
        <div className="wrap grid gap-(--header-gap) md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="t-h3">Other cities</h2>
            <ul className="flex flex-wrap gap-2">
              {[["Calicut", "Kozhikode"], ["Trivandrum", "Thiruvananthapuram"], ["Thrissur", "Thrissur"], ["Kannur", "Kannur"], ["Malappuram", "Malappuram"]].map(([label, d]) => (
                <li key={d}><Link href={`/agencies?district=${d}`} className={chip}>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="t-h3">From the blog</h2>
            <ul className="flex flex-col divide-y divide-line">
              {posts.slice(0, 3).map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="flex min-h-12 items-center py-2 hover:text-purple">{p.title}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-12 lg:pb-[72px]">
        <div className="wrap">
          <div className="flex flex-col items-center gap-5 rounded-(--panel-radius) bg-dark px-5 py-12 text-center text-white lg:py-16">
            <h2 className="t-h2">Not sure which agency fits? Get 2 matched, free.</h2>
            <p className="t-lead text-white/70">Tell us what you need in {name}. It takes about 5 minutes.</p>
            <Link href={matchHref} className="inline-flex min-h-12 items-center rounded-full bg-white px-7 font-medium text-dark">Share your brief</Link>
          </div>
        </div>
      </section>
    </>
  );
}
