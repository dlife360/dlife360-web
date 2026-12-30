import type { District } from "@/content/districts";

/** URL slug ↔ district in the directory data. Only cities with a built page are listed. */
export const cities = {
  kochi: { name: "Kochi", district: "Ernakulam" },
} as const satisfies Record<string, { name: string; district: District }>;

export type CitySlug = keyof typeof cities;

/** A city × service page is only offered when at least this many agencies do that service there. */
export const MIN_SERVICE_AGENCIES = 5;
