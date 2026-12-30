// Real listings come from the client's sheet (see scripts/build-agency-listings.mjs and content/agency-listings.ts).
import { categoryName, type CategorySlug } from "./categories";
import type { District } from "./districts";
import type { ResolvedMedia } from "@/lib/media";
import { agencyListings } from "./agency-listings";
import { removedAgencySlugs, renamedAgencySlugs } from "./agency-slug-changes";

export const tiers = ["Recommended", "Verified", "Reviewed", "Listed"] as const;
export type Tier = (typeof tiers)[number];
/** What each tier means (from the Figma tier list). */
export const tierNotes: Record<Tier, string> = {
  Listed: "Basic profile in the directory",
  Reviewed: "We checked the submitted info and core details",
  Verified: "Documents, portfolio and client references checked",
  Recommended: "Vetted partner we shortlist for matching briefs",
};

export type Profile = {
  tagline: string;
  rating: { average: string; count: number };
  teamSize: string;
  since: number;
  about: string;
  website: string;
  budget: string;
  clientSize: string;
  languages: string;
  serves: string;
  services: { name: string; tags: string[]; more?: number }[];
  industries: { name: string; projects: number; icon: "Store" | "House" | "Building" | "Stethoscope" }[];
  clients: string[];
  reviews: { name: string; role: string; company: string; date: string; quote: string }[];
  stories: {
    client: string; sector: string; metric: string; result: string; detail: string;
    value: string; year: string; duration: string; highlight?: boolean;
  }[];
};

export type Agency = {
  slug: string;
  name: string;
  city: string;
  /** Missing in the sheet for a few rows. */
  district?: District;
  tier: Tier;
  summary: string;
  categories: CategorySlug[];
  /** Headline services; every category is also shown as a tag. */
  tags: string[];
  featured?: boolean;
  /** Import flags, e.g. "duplicate-name", "missing-district". Not shown to visitors. */
  flags?: string[];
  /** Longer description from the sheet; used when there is no rich profile. */
  about?: string;
  /** Uploaded in Sanity. The agency's initials are shown without one. */
  logo?: ResolvedMedia;
  website?: string;
  budget?: string;
  founded?: number;
  /** Google title and description, if set in Sanity. */
  seoTitle?: string;
  seoDescription?: string;
  /** One paragraph per service, if written. */
  serviceDetails?: { name: string; text: string }[];
  faqs?: { q: string; a: string }[];
  profile?: Profile;
};

// The client sheet lists some agencies more than once (scraped from several platforms). The generated list is sorted by
// score, so the first row for a name is the best one; later rows with the same name are dropped from the site.
// The full list stays in agency-listings.ts. Near matches such as "X" and "X Digital" are
// not merged automatically: check those by hand.
const seen = new Set<string>();
// Duplicates deleted in Sanity are dropped here too, and renamed slugs use their new address (see agency-slug-changes.ts).
export const agencies: Agency[] = agencyListings
  .filter((a) => {
    const key = a.name.toLowerCase().replace(/[^a-z0-9]+/g, "");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  })
  .filter((a) => !(a.slug in removedAgencySlugs))
  .map((a) => (a.slug in renamedAgencySlugs ? { ...a, slug: renamedAgencySlugs[a.slug] } : a));

/** Every service tag for an agency: its headline tags, then its categories. */
export const allTags = (a: Agency) => {
  const seen = new Set<string>();
  return [...a.tags, ...a.categories.map(categoryName)].filter((t) => {
    const key = t.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export const getAgency = (slug: string) => agencies.find((a) => a.slug === slug);
export const initials = (name: string) => name.split(" ").slice(0, 2).map((w) => w[0]).join("");
export const place = (a: Agency) => (!a.district || a.city === a.district ? a.city : `${a.city}, ${a.district}`);
