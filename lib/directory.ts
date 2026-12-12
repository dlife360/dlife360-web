import { tiers, type Agency } from "@/content/agencies";
import { categories, categoryName } from "@/content/categories";
import { districts } from "@/content/districts";

export const PAGE_SIZE = 12;

export type Filters = { q: string; district: string; category: string; tier: string; page: number };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const allowed = <T extends string>(value: string, list: readonly T[]) => ((list as readonly string[]).includes(value) ? value : "");

/** Unknown values are dropped, so a hand-edited URL can never break the page. */
export function parseFilters(params: Record<string, string | string[] | undefined>): Filters {
  return {
    q: one(params.q).trim().slice(0, 80),
    district: allowed(one(params.district), districts),
    category: allowed(one(params.category), categories.map((c) => c.slug)),
    tier: allowed(one(params.tier), tiers),
    page: Math.max(1, Math.floor(Number(one(params.page))) || 1),
  };
}

export const hasFilters = (f: Filters) => Boolean(f.q || f.district || f.category || f.tier);

function matches(a: Agency, f: Filters) {
  const text = [a.name, a.summary, a.city, a.district, ...a.tags, ...a.categories.map(categoryName)].join(" ").toLowerCase();
  return (
    (!f.q || f.q.toLowerCase().split(/\s+/).every((word) => text.includes(word))) &&
    (!f.district || a.district === f.district) &&
    (!f.category || (a.categories as string[]).includes(f.category)) &&
    (!f.tier || a.tier === f.tier)
  );
}

export function searchAgencies(agencies: Agency[], f: Filters) {
  const results = agencies.filter((a) => matches(a, f));
  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(f.page, pages);
  return { total: results.length, pages, page, items: results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) };
}

export function directoryHref(f: Partial<Filters>) {
  const query = new URLSearchParams();
  for (const key of ["q", "district", "category", "tier"] as const) if (f[key]) query.set(key, f[key]);
  if (f.page && f.page > 1) query.set("page", String(f.page));
  const s = query.toString();
  return s ? `/agencies?${s}` : "/agencies";
}
