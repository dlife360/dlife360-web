import type { Agency } from "@/content/agencies";
import { categories, categoryName } from "@/content/categories";
import { districts } from "@/content/districts";

export const PAGE_SIZE = 12;

export type Filters = { q: string; districts: string[]; categories: string[]; page: number };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
/** Accepts one value or a repeated parameter, keeps only known values, and drops duplicates. */
const allowedMany = (value: string | string[] | undefined, list: readonly string[]) =>
  [...new Set((Array.isArray(value) ? value : value ? [value] : []).filter((v) => list.includes(v)))];

/** Unknown values are dropped, so a hand-edited URL can never break the page. */
export function parseFilters(params: Record<string, string | string[] | undefined>): Filters {
  return {
    q: one(params.q).trim().slice(0, 80),
    districts: allowedMany(params.district, districts),
    categories: allowedMany(params.category, categories.map((c) => c.slug)),
    page: Math.max(1, Math.floor(Number(one(params.page))) || 1),
  };
}

export const hasFilters = (f: Filters) => Boolean(f.q || f.districts.length || f.categories.length);

function matches(a: Agency, f: Filters) {
  const text = [a.name, a.summary, a.city, a.district, ...a.tags, ...a.categories.map(categoryName)].join(" ").toLowerCase();
  return (
    (!f.q || f.q.toLowerCase().split(/\s+/).every((word) => text.includes(word))) &&
    (!f.districts.length || (a.district !== undefined && f.districts.includes(a.district))) &&
    (!f.categories.length || f.categories.some((c) => (a.categories as string[]).includes(c)))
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
  if (f.q) query.set("q", f.q);
  for (const d of f.districts ?? []) query.append("district", d);
  for (const c of f.categories ?? []) query.append("category", c);
  if (f.page && f.page > 1) query.set("page", String(f.page));
  const s = query.toString();
  return s ? `/agencies?${s}` : "/agencies";
}
