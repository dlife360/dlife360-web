import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { AgencyLogo } from "@/components/ui/AgencyLogo";
import { Avatar } from "@/components/ui/Avatar";
import { ArrowRight, ArrowUpRight, Building, Calendar, House, MapPin, Sparkles, Star, Stethoscope, Store, TrendingUp, Users } from "lucide-react";
import { AgencyMiniCard, TierBadge } from "@/components/AgencyCard";
import { Art } from "@/components/ui/Art";
import { SwipeRow } from "@/components/SwipeRow";
import { place, type Agency } from "@/content/agencies";
import { safeHref } from "@/lib/safe-url";
import { getAgencies, getAgency, getAgencyTestimonials, getHiddenAgencyRedirect } from "@/lib/cms";
import { categories, categoryName } from "@/content/categories";
import { categoryIcons } from "@/components/CategoryIcon";
import { absolute, breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const generateStaticParams = async () => (await getAgencies()).map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: PageProps<"/agencies/[slug]">): Promise<Metadata> {
  const agency = await getAgency((await params).slug);
  if (!agency) return {};
  const meta = pageMeta({
    title: agency.seoTitle ?? `${agency.name}, ${agency.city} agency profile`,
    description: agency.seoDescription ?? agency.profile?.tagline ?? `${agency.summary} Based in ${place(agency)}.`,
    path: `/agencies/${agency.slug}`,
  });
  // The social image comes from opengraph-image.tsx in this folder.
  delete meta.openGraph?.images;
  delete meta.twitter?.images;
  return meta;
}

const industryIcons = { Store, House, Building, Stethoscope };

function Sidebar({ agency }: { agency: Agency }) {
  return (
    <aside aria-label={`Contact ${agency.name}`} className="flex flex-col gap-6 md:grid md:grid-cols-2 lg:sticky lg:top-[calc(var(--nav-h)+24px)] lg:flex lg:self-start">
      <div className="flex flex-col gap-4 rounded-(--card-radius) border border-line p-6 text-center shadow-card lg:text-left">
        <h2 className="t-h3">Work with {agency.name}</h2>
        <p className="t-small text-muted">Send them your brief and they&apos;ll reply within 2 working days.</p>
        <Link href={`/get-matched?agency=${agency.slug}`} className="flex whitespace-nowrap min-h-12 items-center justify-center rounded-full bg-dark px-6 font-medium text-white hover:bg-purple">Send your brief</Link>
        <p className="t-small text-center text-muted">Takes about 5 minutes</p>
      </div>
      <div className="flex flex-col items-center gap-3 rounded-(--card-radius) bg-purple-10 p-6 text-center lg:items-start lg:text-left">
        <h2 className="t-h3">Not sure this is the one?</h2>
        <p className="t-small text-muted">We&apos;ll shortlist two agencies for you in 5 working days.</p>
        <Link href="/get-matched" className="inline-flex min-h-11 items-center gap-2 font-medium text-blue-ink">Get matched <ArrowRight className="size-4" aria-hidden /></Link>
        <div className="w-full overflow-hidden rounded-2xl bg-white"><Art media={media("agency-shortlist")} sizes="320px" className="w-full" /></div>
      </div>
    </aside>
  );
}

export default async function AgencyPage({ params }: PageProps<"/agencies/[slug]">) {
  const { slug } = await params;
  const agency = await getAgency(slug);
  if (!agency) {
    // Withdrawn or duplicate listings keep their old address working with a permanent redirect.
    const to = await getHiddenAgencyRedirect(slug);
    if (to) permanentRedirect(to);
    notFound();
  }
  const p = agency.profile;
  const [agencies, quotes] = await Promise.all([getAgencies(), getAgencyTestimonials(agency.slug)]);

  const sameCity = (a: Agency) => a.city === agency.city;
  const others = agencies.filter((a) => a.slug !== agency.slug).sort((a, b) => Number(sameCity(b)) - Number(sameCity(a))).slice(0, 3);
  const moreTitle = others.every(sameCity) ? `More agencies in ${agency.city}` : "More agencies in Kerala";

  const website = safeHref(agency.website);
  const facts: [string, React.ReactNode][] = p
    ? [
        ["Website", <a key="w" href={`https://${p.website}`} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 break-all text-blue">{p.website}<ArrowUpRight className="size-4" aria-hidden /></a>],
        ...(agency.district ? [["District", agency.district] as [string, React.ReactNode]] : []), ["Budget per project", p.budget], ["Client size", p.clientSize], ["Languages", p.languages], ["Serves", p.serves],
      ]
    : [
        ...(agency.district ? [["District", agency.district] as [string, React.ReactNode]] : []), ["City", agency.city],
        ...(agency.tier !== "Listed" ? [["Tier", agency.tier] as [string, React.ReactNode]] : []),
        ...(agency.founded ? [["Founded", String(agency.founded)] as [string, React.ReactNode]] : []),
        ...(agency.budget ? [["Budget per project", agency.budget] as [string, React.ReactNode]] : []),
        ...(website
          ? [["Website", <a key="w" href={website} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 break-all text-blue">{website.replace(/^https?:\/\/(www\.)?/, "")}<ArrowUpRight className="size-4" aria-hidden /></a>] as [string, React.ReactNode]]
          : []),
      ];

  const tabs = [
    { id: "about", label: "About" }, { id: "services", label: "Services" },
    ...(quotes.length ? [{ id: "testimonials", label: "Testimonials" }] : []),
    ...(agency.faqs ? [{ id: "faq", label: "FAQ" }] : []),
    ...(p ? [{ id: "industries", label: "Industries" }, { id: "clients", label: "Clients" }, { id: "reviews", label: "Reviews" }, { id: "stories", label: "Success stories" }] : []),
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Browse agencies", path: "/agencies" }, { name: agency.name, path: `/agencies/${agency.slug}` }]),
          {
            "@context": "https://schema.org", "@type": "ProfessionalService", name: agency.name,
            description: p?.tagline ?? agency.summary, url: absolute(`/agencies/${agency.slug}`),
            address: { "@type": "PostalAddress", addressLocality: agency.city, addressRegion: "Kerala", addressCountry: "IN" },
            areaServed: "Kerala", knowsAbout: agency.categories.map(categoryName),
          },
          ...(agency.faqs ? [{
            "@context": "https://schema.org", "@type": "FAQPage",
            mainEntity: agency.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }] : []),
        ]}
      />

      <header className="bg-grey pb-8 pt-2 lg:pb-10">
        <div className="wrap flex flex-col gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="t-small flex flex-nowrap items-center gap-x-2 text-muted">
              <li className="shrink-0"><Link href="/" className="inline-flex min-h-11 items-center">Home</Link></li>
              <li aria-hidden className="shrink-0">/</li>
              <li className="shrink-0"><Link href="/agencies" className="inline-flex min-h-11 items-center">Browse agencies</Link></li>
              <li aria-hidden className="shrink-0">/</li>
              <li aria-current="page" className="min-w-0 truncate text-dark">{agency.name}</li>
            </ol>
          </nav>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
            <AgencyLogo agency={agency} size="xl" />
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h1 className="t-h1">{agency.name}</h1>
                <TierBadge tier={agency.tier} />
              </div>
              {p && (
                <p className="flex items-center gap-2">
                  <span aria-hidden className="flex gap-0.5 text-[#f5a623]">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-current" />)}</span>
                  <span className="font-semibold"><span className="sr-only">Rated </span>{p.rating.average}</span>
                  <a href="#reviews" className="inline-flex min-h-11 items-center text-purple">{p.rating.count} reviews</a>
                </p>
              )}
              <p className="t-lead text-muted">{p?.tagline ?? agency.summary}</p>
              {agency.tier === "Listed" && (
                <p className="t-small max-w-[640px] text-muted">
                  This profile was put together by DLife360 from public information. Work here?{" "}
                  <Link href={`/list-your-agency?claim=${encodeURIComponent(agency.name)}`} className="inline-flex min-h-11 items-center font-medium text-blue-ink underline underline-offset-4">Claim this profile</Link>{" "}
                  to update it, or <Link href="/contact" className="inline-flex min-h-11 items-center font-medium text-blue-ink underline underline-offset-4">ask us to remove it</Link>.
                </p>
              )}
            </div>
          </div>
          <ul className="t-small flex flex-wrap items-center gap-x-4 gap-y-2">
            <li className="inline-flex items-center gap-2 rounded-full bg-purple-10 px-3 py-1 font-medium text-purple"><MapPin className="size-4" aria-hidden />{place(agency)}</li>
            {p && <li className="flex items-center gap-2"><Users className="size-4" aria-hidden />{p.teamSize}</li>}
            {p && <li className="flex items-center gap-2"><Calendar className="size-4" aria-hidden />Since {p.since}</li>}
          </ul>
        </div>
      </header>

      <nav aria-label="Profile sections" className="sticky top-(--nav-h) z-30 border-b border-line bg-white lg:hidden">
        <ul className="wrap no-scrollbar flex gap-2 overflow-x-auto py-1">
          {tabs.map((t) => <li key={t.id} className="shrink-0"><a href={`#${t.id}`} className="inline-flex min-h-11 items-center rounded-full px-3 font-medium">{t.label}</a></li>)}
        </ul>
      </nav>

      <section className="pt-8 lg:pt-12">
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex min-w-0 flex-col gap-10 [&>section]:scroll-mt-16 lg:gap-12">
            <section id="about" className="flex flex-col gap-4 rounded-(--card-radius) bg-grey p-(--card-pad)">
              <h2 className="t-h2 lg:text-[32px] lg:leading-10">About {agency.name}</h2>
              {(p?.about ?? agency.about ?? agency.summary).split(/\n\s*\n/).map((para) => <p key={para.slice(0, 40)} className="text-muted">{para.trim()}</p>)}
              <dl className="grid grid-cols-2 items-start gap-x-4 gap-y-5 border-t border-line pt-6 md:grid-cols-3">
                {facts.map(([k, v]) => <div key={k} className={k === "Website" ? "col-span-full" : ""}><dt className="t-small text-muted">{k}</dt><dd className="mt-0.5 font-medium">{v}</dd></div>)}
              </dl>
            </section>

            <section id="services" className="flex flex-col gap-4">
              <h2 className="t-h2 lg:text-[32px] lg:leading-10">Services</h2>
              {agency.serviceDetails && !p ? (
                <ul className="grid gap-3 md:grid-cols-2">
                  {agency.serviceDetails.map((s) => {
                    const cat = categories.find((c) => c.name.toLowerCase() === s.name.toLowerCase());
                    const Icon = cat ? categoryIcons[cat.icon] : Sparkles;
                    return (
                      <li key={s.name} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4">
                        <div className="flex items-center gap-3">
                          <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-purple-10 text-purple"><Icon className="size-5" /></span>
                          <h3 className="font-medium">{s.name}</h3>
                        </div>
                        <p className="t-small text-muted">{s.text}</p>
                      </li>
                    );
                  })}
                </ul>
              ) : (
              <ul className="grid gap-3 md:grid-cols-2">
                {(p?.services ?? agency.categories.map((c) => ({ name: categoryName(c), tags: [] as string[], more: undefined }))).map((s) => {
                  const cat = categories.find((c) => c.name === s.name);
                  const Icon = cat ? categoryIcons[cat.icon] : Sparkles;
                  return (
                    <li key={s.name} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4">
                      <div className="flex items-center gap-3">
                        <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-purple-10 text-purple"><Icon className="size-5" /></span>
                        <h3 className="font-medium">{s.name}</h3>
                      </div>
                      {s.tags.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                          {s.tags.map((t, i) => <li key={i} className="t-small rounded-full bg-grey px-3 py-0.5 text-muted">{t}</li>)}
                          {s.more && <li className="t-small rounded-full bg-purple-10 px-3 py-0.5 text-purple">+{s.more}</li>}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
              )}
            </section>

            {quotes.length > 0 && (
              <section id="testimonials" className="flex flex-col gap-4">
                <h2 className="t-h2 lg:text-[32px] lg:leading-10">What clients say about {agency.name}</h2>
                <ul className="grid gap-3 md:grid-cols-2">
                  {quotes.map((t) => (
                    <li key={t.name + t.quote.slice(0, 20)} className="rounded-3xl border border-blue-12 bg-blue-12/40 p-6">
                      <figure className="flex h-full flex-col gap-4">
                        <blockquote className="flex-1">“{t.quote}”</blockquote>
                        <figcaption className="flex items-center gap-3">
                          {t.photo?.src ? (
                            <span className="relative size-12 shrink-0 overflow-hidden rounded-full"><Art media={t.photo} fill fit="cover" sizes="48px" className="!rounded-full" /></span>
                          ) : (
                            <Avatar name={t.name} size="md" />
                          )}
                          <span className="leading-5"><span className="block font-semibold">{t.name}</span><span className="t-small text-muted">{t.role}</span></span>
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {p && (
              <>
                <section id="industries" className="flex flex-col gap-4 rounded-(--card-radius) bg-grey p-(--card-pad) lg:p-6">
                  <h2 className="t-h3">Industries they know</h2>
                  <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
                    {p.industries.map((ind) => {
                      const Icon = industryIcons[ind.icon];
                      return (
                        <li key={ind.name} className="flex flex-col gap-2 rounded-2xl bg-white p-4">
                          <Icon className="size-5" aria-hidden />
                          <span className="font-medium">{ind.name}</span>
                          <span className="t-small text-muted">{ind.projects} projects</span>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                <section id="clients" className="flex flex-col gap-4">
                  <h2 className="t-h2 lg:text-[32px] lg:leading-10">Clients</h2>
                  <ul className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
                    {p.clients.map((c) => (
                      <li key={c} className="flex flex-col items-center gap-3 rounded-2xl bg-grey px-2 py-6 text-center">
                        <Avatar name={c} size="md" />
                        <span className="t-small">{c}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section id="reviews" className="flex flex-col gap-4">
                  <h2 className="t-h2 lg:text-[32px] lg:leading-10">Reviews</h2>
                  <p className="flex items-center gap-2"><Star className="size-4 fill-[#f5a623] text-[#f5a623]" aria-hidden /><strong className="font-medium">{p.rating.average}</strong><span className="text-muted">average from {p.rating.count} reviews</span></p>
                  <ul>
                    {p.reviews.map((r) => (
                      <li key={r.name} className="flex gap-4 border-b border-line py-5">
                        <Avatar name={r.name} size="sm" />
                        <figure className="flex min-w-0 flex-1 flex-col gap-1">
                          <figcaption className="flex flex-wrap items-center gap-x-3">
                            <span className="font-medium">{r.name}</span>
                            <span className="t-small text-blue">{r.role}</span>
                            <span className="t-small text-muted">{r.company}</span>
                            <span className="t-small text-muted md:ml-auto">{r.date}</span>
                          </figcaption>
                          <blockquote className="t-small text-muted">{r.quote}</blockquote>
                        </figure>
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            )}
            {agency.faqs && (
              <section id="faq" className="flex flex-col gap-4">
                <h2 className="t-h2 lg:text-[32px] lg:leading-10">Questions about {agency.name}</h2>
                <dl className="flex flex-col gap-4">
                  {agency.faqs.map((f) => (
                    <div key={f.q} className="rounded-2xl border border-line p-4"><dt className="font-semibold">{f.q}</dt><dd className="mt-1 text-muted">{f.a}</dd></div>
                  ))}
                </dl>
              </section>
            )}
          </div>
          <Sidebar agency={agency} />
        </div>
      </section>

      {p && (
        <section id="stories" className="pt-12 lg:pt-20">
          <div className="wrap">
            <div className="flex flex-col gap-6 rounded-(--panel-radius) bg-dark p-(--card-pad) text-white lg:p-12">
              <div className="flex flex-col gap-2 text-center lg:text-left">
                <h2 className="t-h2 lg:text-[32px] lg:leading-10">Success stories</h2>
                <p className="text-white/70">Results {agency.name.split(" ")[0]} has delivered for brands across Kerala</p>
              </div>
              <SwipeRow label="Success stories" dark className="flex flex-col gap-2" listClassName="md:!grid-cols-1 lg:!grid-cols-3 md:[&>*]:!w-full md:[&>*]:!col-auto">
                {p.stories.map((s) => (
                  <li key={s.client} className={`flex flex-col gap-3 rounded-3xl border p-6 text-center lg:min-h-[420px] lg:text-left ${s.highlight ? "border-white bg-white text-dark" : "border-white/15 bg-white/[0.07]"}`}>
                    <div className="flex items-center gap-3">
                      <span aria-hidden className={`flex size-10 items-center justify-center rounded-full ${s.highlight ? "bg-purple-10 text-purple" : "bg-white/15"}`}>{s.client[0]}</span>
                      <h3 className="flex-1 text-left font-medium leading-5">{s.client}<span className={`t-small block font-normal ${s.highlight ? "text-muted" : "text-white/70"}`}>{s.sector}</span></h3>
                      <TrendingUp className="size-5 opacity-30" aria-hidden />
                    </div>
                    <p className={`text-[44px] font-semibold leading-tight tracking-[-0.05em] ${s.highlight ? "text-purple" : ""}`}>{s.metric}</p>
                    <p className="t-lead">{s.result}</p>
                    <p className={`t-small ${s.highlight ? "text-muted" : "text-white/70"}`}>{s.detail}</p>
                    <ul className="mt-auto flex flex-wrap justify-center gap-2 pt-4 lg:justify-start">
                      {[s.value, s.year, s.duration].map((v) => <li key={v} className={`t-small rounded-full border px-3 py-1 ${s.highlight ? "border-line text-muted" : "border-white/25 bg-white/10"}`}>{v}</li>)}
                    </ul>
                  </li>
                ))}
              </SwipeRow>
            </div>
          </div>
        </section>
      )}

      <section className="section mt-12 bg-grey lg:mt-20">
        <div className="wrap flex flex-col gap-6">
          <h2 className="t-h2 text-center lg:text-left lg:text-[32px] lg:leading-10">{moreTitle}</h2>
          <SwipeRow label={moreTitle} className="flex flex-col gap-2">{others.map((a) => <li key={a.slug}><AgencyMiniCard agency={a} /></li>)}</SwipeRow>
        </div>
      </section>

      {/* Mobile contact bar: sticks to the bottom while this page is in view. */}
      <div className="sticky bottom-0 z-30 flex border-t border-line bg-white p-3 md:hidden">
        <Link href={`/get-matched?agency=${agency.slug}`} className="flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-full bg-dark px-3 py-3 text-[clamp(13px,3.9vw,15px)] font-medium leading-6 text-white">Send your brief</Link>
      </div>
    </>
  );
}
