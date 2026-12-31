import "server-only";
import { cache } from "react";
import { createClient } from "@sanity/client";
import { agencies as localAgencies, type Agency } from "@/content/agencies";
import { categories, type CategorySlug } from "@/content/categories";
import { districts } from "@/content/districts";
import { agencyFaqs, brandFaqs } from "@/content/faqs";
import { copyDefaults, pageCopy, type CopyOf, type CopyPage } from "@/content/copy";
import { privacy as localPrivacy, terms as localTerms } from "@/content/legal";
import { aboutText, afterListing as localAfterListing, checks as localChecks, principles as localPrinciples, roadmap as localRoadmap, stats as localStats } from "@/content/about";
import { posts as localPosts, type Author, type Block, type Post, type PostCategory, postCategories } from "@/content/posts";
import { testimonials as localTestimonials } from "@/content/testimonials";
import type { FaqItem } from "@/components/marketing";
import { media, type ResolvedMedia } from "@/lib/media";
import { safeHref } from "@/lib/safe-url";

/**
 * Content comes from Sanity (project in SANITY_PROJECT_ID). The dataset is public, so no token is needed to read it.
 * If the project ID is not set, or Sanity cannot be reached, the pages fall back to the files in /content,
 * so a Sanity outage never takes the site down.
 *
 * useCdn is off on purpose: the webhook fires the moment an editor publishes, and Sanity's CDN can lag that by a
 * moment, so a rebuild could bake in the old content. Next.js caches every page, so the live API sees little traffic.
 *
 * Every query carries a tag. The webhook in app/api/revalidate/route.ts clears the tag for the document type
 * that was edited, so changes in the Studio reach the live site within seconds.
 */
const projectId = process.env.SANITY_PROJECT_ID;
const client = projectId
  ? createClient({ projectId, dataset: process.env.SANITY_DATASET ?? "production", apiVersion: "2025-01-01", useCdn: false })
  : null;

export const cmsTags = ["agency", "post", "author", "faq", "testimonial", "aboutPage", "page", "copy", "legal"] as const;

/** Which cache tag a document type belongs to. Page-text and legal documents each share one tag. */
export const tagForType = (type: string | undefined) => (type?.endsWith("Copy") ? "copy" : type === "privacyPage" || type === "termsPage" ? "legal" : type);
type Tag = (typeof cmsTags)[number];

async function query<T>(groq: string, tag: Tag | Tag[], params: Record<string, string> = {}): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(groq, params, { next: { tags: [tag].flat(), revalidate: 3600 } });
  } catch (error) {
    console.error(`Sanity fetch failed for "${[tag].flat().join(", ")}", using local content.`, error);
    return null;
  }
}

/** An image uploaded in Sanity, as the shape the site's image components already take. */
type SanityImage = { url: string; w: number | null; h: number | null; alt: string | null } | null;
const IMAGE = `{ "url": asset->url, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height, alt }`;
const toMedia = (img: SanityImage, fallbackAlt: string): ResolvedMedia | undefined =>
  img?.url ? { src: img.url, file: "", alt: img.alt || fallbackAlt, width: img.w ?? 1600, height: img.h ?? 1000 } : undefined;

// ---------------------------------------------------------------- agencies

type AgencyDoc = {
  slug: string; name: string; city: string; district: string | null; tier: Agency["tier"]; summary: string;
  about: string | null; categories: string[] | null; tags: string[] | null; website: string | null; budget: string | null;
  founded: number | null; featured: boolean | null; flags: string[] | null; logo: SanityImage;
  seoTitle: string | null; seoDescription: string | null; serviceDetails: { name: string; text: string }[] | null;
  faqs: { question: string; answer: string }[] | null;
};

const categorySlugs = new Set<string>(categories.map((c) => c.slug));

export const getAgencies = cache(async (): Promise<Agency[]> => {
  const docs = await query<AgencyDoc[]>(
    `*[_type == "agency" && hidden != true && defined(slug.current)] | order(order asc, name asc) {
      "slug": slug.current, name, city, district, tier, summary, about, categories, tags, website, budget, founded, featured, flags, "logo": logo${IMAGE},
      seoTitle, seoDescription, serviceDetails[]{name, text}, faqs[]{question, answer}
    }`,
    "agency",
  );
  if (!docs) return localAgencies;
  const profiles = new Map(localAgencies.map((a) => [a.slug, a.profile]));
  return docs.map((d) => ({
    about: d.about ?? undefined, website: d.website ?? undefined, budget: d.budget ?? undefined, founded: d.founded ?? undefined,
    flags: d.flags?.length ? d.flags : undefined,
    logo: toMedia(d.logo, `${d.name} logo`),
    slug: d.slug, name: d.name, city: d.city, tier: d.tier, summary: d.summary ?? "",
    district: districts.find((x) => x === d.district),
    categories: (d.categories ?? []).filter((c): c is CategorySlug => categorySlugs.has(c)),
    tags: d.tags ?? [],
    featured: Boolean(d.featured),
    seoTitle: d.seoTitle ?? undefined, seoDescription: d.seoDescription ?? undefined,
    serviceDetails: d.serviceDetails?.filter((s) => s.name && s.text).length ? d.serviceDetails.filter((s) => s.name && s.text) : undefined,
    faqs: d.faqs?.filter((f) => f.question && f.answer).length ? d.faqs.filter((f) => f.question && f.answer).map((f) => ({ q: f.question, a: f.answer })) : undefined,
    profile: profiles.get(d.slug),
  }));
});

export const getAgency = async (slug: string) => (await getAgencies()).find((a) => a.slug === slug);

/** Where a hidden (withdrawn or duplicate) listing's old address should send visitors, or null if no hidden listing has this slug. */
export async function getHiddenAgencyRedirect(slug: string): Promise<string | null> {
  const doc = await query<{ redirectTo: string | null } | null>(
    `*[_type == "agency" && hidden == true && slug.current == $slug && !(_id in path("drafts.**"))][0]{ redirectTo }`,
    "agency",
    { slug },
  );
  if (!doc) return null;
  return doc.redirectTo && /^\/[a-z0-9\-/]*$/.test(doc.redirectTo) && doc.redirectTo !== `/agencies/${slug}` ? doc.redirectTo : "/agencies";
}

// ---------------------------------------------------------------- articles

type Span = { text?: string; marks?: string[] };
type PortableBlock = {
  _type: string; style?: string; listItem?: string; children?: Span[]; markDefs?: { _key: string; _type: string; href?: string }[]; quote?: string; by?: string;
  head?: string[] | null; rows?: { cells: string[] | null }[] | null;
  testimonial?: { name: string; role: string | null; quote: string; photo: SanityImage } | null;
};
type PostDoc = {
  slug: string; title: string; category: string; excerpt: string | null; teaser: string | null; date: string; minutes: number | null;
  featured: boolean | null; homeLead: boolean | null; seoTitle: string | null; seoDescription: string | null; faqs: { question: string; answer: string }[] | null; body: PortableBlock[] | null; author: { name: string; role: string | null; photo: SanityImage; bio: string | null; link: string | null } | null;
  image: SanityImage;
};

const fallbackAuthor: Author = { name: "DLife360 team", role: "Editorial team, DLife360", initial: "D" };
const fallbackGradient: [string, string] = ["#a78bfa", "#2e1065"];

/** The text of a rich-text block, with links written as [words](/path), which the article page draws as links. */
function blockText(b: PortableBlock) {
  const hrefs = new Map((b.markDefs ?? []).filter((m) => m._type === "link" && m.href).map((m) => [m._key, m.href!]));
  return (b.children ?? [])
    .map((c) => {
      const text = c.text ?? "";
      const href = (c.marks ?? []).map((m) => hrefs.get(m)).find(Boolean);
      return href && text.trim() ? `[${text}](${href})` : text;
    })
    .join("")
    .trim();
}

/** Turns the Studio's rich text back into the intro + sections the article page renders. */
function toSections(body: PortableBlock[]) {
  const intro: string[] = [];
  const sections: { heading: string; blocks: Block[] }[] = [];
  const add = (block: Block, lead = "In their words") => {
    if (!sections.length) sections.push({ heading: lead, blocks: [] });
    sections.at(-1)!.blocks.push(block);
  };
  let inList = false;
  for (const b of body) {
    const wasList = inList;
    inList = false;
    if (b._type === "testimonialBlock" && b.testimonial) {
      const t = b.testimonial;
      add({ type: "testimonial", quote: t.quote, name: t.name, role: t.role ?? "", photo: toMedia(t.photo, t.name) });
      continue;
    }
    if (b._type === "pullQuote" && b.quote) {
      add({ type: "quote", text: b.quote, by: b.by || undefined });
      continue;
    }
    if (b._type === "tableBlock" && b.head?.length) {
      add({ type: "table", head: b.head, rows: (b.rows ?? []).map((r) => r.cells ?? []) }, "Overview");
      continue;
    }
    if (b._type !== "block") continue;
    const text = blockText(b);
    if (!text) continue;
    if (b.listItem) {
      const last = sections.at(-1)?.blocks.at(-1);
      if (wasList && last?.type === "list") last.items.push(text);
      else add({ type: "list", items: [text] }, "Overview");
      inList = true;
    } else if (b.style === "h2" || b.style === "h3") sections.push({ heading: text, blocks: [] });
    else if (sections.length) sections.at(-1)!.blocks.push(b.style === "blockquote" ? { type: "quote", text } : { type: "p", text });
    else intro.push(text);
  }
  return { intro, sections };
}

export const getPosts = cache(async (): Promise<Post[]> => {
  const docs = await query<PostDoc[]>(
    `*[_type == "post" && defined(slug.current)] | order(date desc, _createdAt asc) {
      "slug": slug.current, title, category, excerpt, teaser, date, minutes, featured, homeLead, seoTitle, seoDescription, faqs[]{ question, answer }, "author": author->{ name, role, bio, link, "photo": photo${IMAGE} },
      "body": body[]{ ..., _type == "testimonialBlock" => { "testimonial": @->{ name, role, quote, "photo": photo${IMAGE} } } },
      "image": image${IMAGE}
    }`,
    "post",
  );
  if (!docs) return localPosts;
  // Cover art, like counts and card gradients still live in the code; articles added in the Studio get defaults.
  const local = new Map(localPosts.map((p) => [p.slug, p]));
  return docs.map((d) => {
    const base = local.get(d.slug);
    const { intro, sections } = toSections(d.body ?? []);
    return {
      slug: d.slug, title: d.title,
      category: (postCategories as readonly string[]).includes(d.category) ? (d.category as PostCategory) : "Marketing",
      excerpt: d.excerpt ?? "", teaser: d.teaser ?? d.excerpt ?? "",
      author: d.author ? { name: d.author.name, role: d.author.role ?? "", initial: d.author.name[0] ?? "D", photo: toMedia(d.author.photo, d.author.name), bio: d.author.bio?.trim() || undefined, link: safeHref(d.author.link) ?? undefined } : fallbackAuthor,
      date: d.date, minutes: d.minutes ?? 4, likes: base?.likes ?? 0,
      gradient: base?.gradient ?? fallbackGradient, image: base?.image, label: base?.label,
      cover: toMedia(d.image, d.title),
      homeLead: Boolean(d.homeLead), featured: Boolean(d.featured),
      seoTitle: d.seoTitle ?? undefined, seoDescription: d.seoDescription ?? undefined,
      faqs: d.faqs?.length ? d.faqs.map((f) => ({ q: f.question, a: f.answer })) : undefined,
      intro: intro.length ? intro : undefined, sections: sections.length ? sections : undefined,
    };
  });
});

export const getPost = async (slug: string) => (await getPosts()).find((p) => p.slug === slug);

// ---------------------------------------------------------------- FAQs and testimonials

export const getFaqs = cache(async (audience: "brands" | "agencies"): Promise<FaqItem[]> => {
  const docs = await query<{ question: string; answer: string | null }[]>(
    `*[_type == "faq" && audience == $audience] | order(order asc, _createdAt asc) { question, answer }`,
    "faq",
    { audience },
  );
  if (!docs) return audience === "brands" ? brandFaqs : agencyFaqs;
  return docs.map((d) => ({ q: d.question, a: d.answer || undefined }));
});

export type TestimonialPage = "about" | "for-brands" | "for-agencies";
export type Testimonial = { name: string; role: string; quote: string; photo?: ResolvedMedia };

/** Testimonials ticked for a page in the Studio. Ones with no page ticked show on About only, as they did before. */
export const getTestimonials = cache(async (page: TestimonialPage): Promise<Testimonial[]> => {
  const docs = await query<{ name: string; role: string | null; quote: string; photo: SanityImage }[]>(
    `*[_type == "testimonial" && ($page in pages || ($page == "about" && count(pages) == 0) || ($page == "about" && !defined(pages)))]
      | order(order asc, _createdAt asc) { name, role, quote, "photo": photo${IMAGE} }`,
    "testimonial",
    { page },
  );
  if (!docs) {
    if (page !== "about") return [];
    return localTestimonials.map((t) => ({ name: t.name, role: t.role, quote: t.quote, photo: "photo" in t && t.photo ? media(t.photo) : undefined }));
  }
  const localPhotos = new Map(localTestimonials.flatMap((t) => ("photo" in t && t.photo ? [[t.name, media(t.photo)] as const] : [])));
  return docs.map((d) => ({ name: d.name, role: d.role ?? "", quote: d.quote, photo: toMedia(d.photo, d.name) ?? localPhotos.get(d.name) }));
});

// ---------------------------------------------------------------- About page

type AboutDoc = Partial<Record<keyof typeof aboutText, string | null>> & {
  stats: typeof localStats | null; checks: string[] | null; afterListing: typeof localAfterListing | null;
  principles: typeof localPrinciples | null; roadmap: typeof localRoadmap | null;
};

export type AboutContent = typeof aboutText & {
  stats: typeof localStats; checks: string[]; afterListing: typeof localAfterListing; principles: typeof localPrinciples; roadmap: typeof localRoadmap;
};

/** The About page text. Anything left empty in the Studio keeps the wording that is built into the site. */
export const getAbout = cache(async (): Promise<AboutContent> => {
  const fallback: AboutContent = { ...aboutText, stats: localStats, checks: [...localChecks], afterListing: localAfterListing, principles: localPrinciples, roadmap: localRoadmap };
  const doc = await query<AboutDoc | null>(
    `*[_id == "aboutPage"][0]{ ${Object.keys(aboutText).join(", ")}, stats, checks, afterListing, principles, roadmap }`,
    "aboutPage",
  );
  if (!doc) return fallback;
  const text = Object.fromEntries(Object.keys(aboutText).map((k) => [k, doc[k as keyof typeof aboutText]?.trim() || aboutText[k as keyof typeof aboutText]]));
  const list = <T,>(v: T[] | null | undefined, local: T[]) => (v && v.length ? v : local);
  return {
    ...(text as typeof aboutText),
    stats: list(doc.stats, localStats).length === 4 ? list(doc.stats, localStats) : localStats,
    checks: list(doc.checks, [...localChecks]),
    afterListing: list(doc.afterListing, localAfterListing),
    principles: list(doc.principles, localPrinciples),
    roadmap: list(doc.roadmap, localRoadmap).length === 4 ? list(doc.roadmap, localRoadmap) : localRoadmap,
  };
});

// ---------------------------------------------------------------- Pages built in the Studio

type Cta = { buttonLabel: string | null; buttonHref: string | null };
type Img = SanityImage;
export type PageSection =
  | ({ _type: "heroSection"; _key: string; title: string; text: string | null; image: Img } & Cta)
  | { _type: "textSection"; _key: string; heading: string | null; body: unknown[] | null }
  | { _type: "cardsSection"; _key: string; heading: string | null; intro: string | null; cards: { title: string; text: string | null; image: Img }[] | null }
  | ({ _type: "imageTextSection"; _key: string; heading: string | null; text: string | null; image: Img; imageSide: "left" | "right" | null } & Cta)
  | { _type: "faqSection"; _key: string; heading: string | null; intro: string | null; items: { question: string; answer: string }[] | null }
  | { _type: "testimonialsSection"; _key: string; heading: string | null; items: { name: string; role: string | null; quote: string; photo: Img }[] | null }
  | ({ _type: "ctaSection"; _key: string; heading: string; text: string | null } & Cta);

export type CmsPage = { slug: string; title: string; seoTitle: string | null; description: string | null; hideFromSearch: boolean | null; sections: PageSection[] };

export const getPage = cache(async (slug: string): Promise<CmsPage | null> => {
  return query<CmsPage | null>(
    `*[_type == "page" && slug.current == $slug][0]{
      "slug": slug.current, title, seoTitle, description, hideFromSearch,
      sections[]{ ..., "image": image${IMAGE}, "cards": cards[]{ title, text, "image": image${IMAGE} },
        "items": select(_type == "testimonialsSection" => items[]->{ name, role, quote, "photo": photo${IMAGE} }, items) }
    }`,
    "page",
    { slug },
  );
});

export const getPageSlugs = cache(async (): Promise<string[]> => (await query<string[]>(`*[_type == "page" && defined(slug.current)].slug.current`, "page")) ?? []);

// ---------------------------------------------------------------- sitemap

export type SitemapDoc = { type: "agency" | "post" | "page"; slug: string; updated: string };

/**
 * When each agency, article and Studio page was last edited (Sanity's _updatedAt), for the sitemap's <lastmod>.
 * Hidden agencies and pages marked "Hide from Google" are left out. Returns null when Sanity cannot be reached,
 * so the sitemap falls back to the local content without dates.
 */
export const getSitemapDocs = cache(async (): Promise<SitemapDoc[] | null> =>
  query<SitemapDoc[]>(
    `*[defined(slug.current) && (
      (_type == "agency" && hidden != true) || _type == "post" || (_type == "page" && hideFromSearch != true)
    ) && !(_id in path("drafts.**"))]{ "type": _type, "slug": slug.current, "updated": _updatedAt }`,
    ["agency", "post", "page"],
  ),
);

export { toMedia };

// ---------------------------------------------------------------- Page text and legal pages

/** The editable text of a main page. Anything left empty in the Studio keeps the wording built into the site. */
export const getCopy = cache(async <P extends CopyPage>(page: P): Promise<CopyOf<P>> => {
  const defaults = copyDefaults(page);
  const keys = Object.keys(pageCopy[page].fields);
  const doc = await query<Record<string, string | null> | null>(`*[_id == $id][0]{ ${keys.join(", ")} }`, "copy", { id: page });
  if (!doc) return defaults;
  return Object.fromEntries(keys.map((k) => [k, doc[k]?.trim() || (defaults as Record<string, string>)[k]])) as CopyOf<P>;
});

export type LegalSection = { heading: string; body: unknown[] | null };
export type LegalContent = { title: string; seoTitle: string; seoDescription: string; updated: string; sections: LegalSection[]; written: boolean };

export const getLegal = cache(async (kind: "privacy" | "terms"): Promise<LegalContent> => {
  const local = kind === "privacy" ? localPrivacy : localTerms;
  const fallback: LegalContent = { title: local.title, seoTitle: "", seoDescription: "", updated: local.updated, sections: local.sections.map((heading) => ({ heading, body: null })), written: false };
  const doc = await query<{ title: string | null; seoTitle: string | null; seoDescription: string | null; updated: string | null; sections: LegalSection[] | null } | null>(
    `*[_id == $id][0]{ title, seoTitle, seoDescription, updated, sections[]{ heading, body } }`,
    "legal",
    { id: `${kind}Page` },
  );
  if (!doc?.sections?.length) return fallback;
  return { title: doc.title?.trim() || local.title, seoTitle: doc.seoTitle?.trim() ?? "", seoDescription: doc.seoDescription?.trim() ?? "", updated: doc.updated?.trim() || local.updated, sections: doc.sections, written: doc.sections.every((s) => s.body?.length) };
});

/** Testimonials an editor attached to one agency, shown on that agency's own page. */
export const getAgencyTestimonials = cache(async (slug: string): Promise<Testimonial[]> => {
  const docs = await query<{ name: string; role: string | null; quote: string; photo: SanityImage }[]>(
    `*[_type == "agency" && slug.current == $slug][0].testimonials[]->{ name, role, quote, "photo": photo${IMAGE} }`,
    ["agency", "testimonial"],
    { slug },
  );
  return (docs ?? []).filter(Boolean).map((d) => ({ name: d.name, role: d.role ?? "", quote: d.quote, photo: toMedia(d.photo, d.name) }));
});
