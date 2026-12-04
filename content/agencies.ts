// Real listings come from the client's sheet (see scripts/build-agency-listings.mjs and content/agency-listings.ts).
import { categoryName, type CategorySlug } from "./categories";
import type { District } from "./districts";
import { agencyListings } from "./agency-listings";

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
  website?: string;
  budget?: string;
  founded?: number;
  profile?: Profile;
};

export const agencies: Agency[] = agencyListings;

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
