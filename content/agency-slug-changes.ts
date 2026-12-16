// Agency web addresses that changed in Sanity on 16 Dec 2026. Used in two places:
// - next.config.ts sends each old address to the new one with a permanent (301) redirect, so Google and old links follow.
// - content/agencies.ts applies the same changes to the fallback list, so it matches Sanity if Sanity is unreachable.
// Add to these lists (never remove) whenever an agency's slug changes or a duplicate profile is deleted.

/** Duplicate profiles deleted from Sanity, each pointing at the profile that was kept (same agency, same website). */
export const removedAgencySlugs: Record<string, string> = {
  valappila: "valappila-communications",
  "teekeycee-2": "teekeycee-advertisers",
  evoka: "evoka-communications",
  "brin-it-digital": "brin-it",
};

/** Slugs that ended in a number left over from the first import, renamed to the clean version. */
export const renamedAgencySlugs: Record<string, string> = {
  "adscroll360-2": "adscroll360",
  "artus-brand-2": "artus-brand",
  "aze-solutions-3": "aze-solutions",
  "beeka-ads-2": "beeka-ads",
  "chams-global-3": "chams-global",
  "clickthrown-digital-2": "clickthrown-digital",
  "davidson-pr-and-communications-3": "davidson-pr-and-communications",
  "digital-blezz-2": "digital-blezz",
  "evoka-communications-2": "evoka-communications",
  "exprezo-digital-2": "exprezo-digital",
  "fresh-mind-ideas-2": "fresh-mind-ideas",
  "hepta-digital-consultancy-2": "hepta-digital-consultancy",
  "influocial-technologies-2": "influocial-technologies",
  "kc-digital-2": "kc-digital",
  "m-scape-production-2": "m-scape-production",
  "pendagon-technologies-2": "pendagon-technologies",
  "prasiddhi-communications-2": "prasiddhi-communications",
  "spiderworks-technologies-2": "spiderworks-technologies",
  "storycat-creative-2": "storycat-creative",
  "ten-degree-north-communications-3": "ten-degree-north-communications",
  "trompet-media-2": "trompet-media",
  "vibrand-digital-solutions-2": "vibrand-digital-solutions",
  "vizualdrop-creative-ads-2": "vizualdrop-creative-ads",
  "voilawex-2": "voilawex",
  "winshine-infotech-2": "winshine-infotech",
  "xeventure-it-solutions-2": "xeventure-it-solutions",
};
