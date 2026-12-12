// Creates the About page document from the wording that is built into the site, so editors start from today's text.
// It never overwrites: if the document already exists it is left alone.
//   cd studio && npx tsx --env-file=.env scripts/seed-about.ts
import { createClient } from "@sanity/client";
import { aboutText, afterListing, checks, principles, roadmap, stats } from "../../content/about";

const token = process.env.SANITY_WRITE_TOKEN;
if (!process.env.SANITY_STUDIO_PROJECT_ID || !token) throw new Error("studio/.env needs SANITY_STUDIO_PROJECT_ID and SANITY_WRITE_TOKEN");
const client = createClient({ projectId: process.env.SANITY_STUDIO_PROJECT_ID, dataset: process.env.SANITY_STUDIO_DATASET ?? "production", apiVersion: "2025-01-01", token, useCdn: false });

let n = 0;
const keyed = <T extends object>(list: readonly T[]) => list.map((item) => ({ _key: `k${n++}`, ...item }));

client
  .createIfNotExists({
    _id: "aboutPage", _type: "aboutPage", ...aboutText,
    stats: keyed(stats), checks: [...checks], afterListing: keyed(afterListing), principles: keyed(principles), roadmap: keyed(roadmap),
  })
  .then((d) => console.log(`About page ready (${d._id}).`))
  .catch((e) => { console.error(e.message); process.exit(1); });
