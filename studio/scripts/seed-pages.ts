// Creates a document for each main page from the wording built into the site, so editors start from today's text.
// It never overwrites: a document that already exists is left alone.
//   cd studio && npx tsx --env-file=.env scripts/seed-pages.ts
import { createClient } from "@sanity/client";
import { copyDefaults, pageCopy, type CopyPage } from "../../content/copy";
import { privacy, terms } from "../../content/legal";

const token = process.env.SANITY_WRITE_TOKEN;
if (!process.env.SANITY_STUDIO_PROJECT_ID || !token) throw new Error("studio/.env needs SANITY_STUDIO_PROJECT_ID and SANITY_WRITE_TOKEN");
const client = createClient({ projectId: process.env.SANITY_STUDIO_PROJECT_ID, dataset: process.env.SANITY_STUDIO_DATASET ?? "production", apiVersion: "2025-01-01", token, useCdn: false });

async function run() {
  const tx = client.transaction();
  for (const name of Object.keys(pageCopy) as CopyPage[]) tx.createIfNotExists({ _id: name, _type: name, ...copyDefaults(name) });
  ([["privacyPage", privacy], ["termsPage", terms]] as const).forEach(([id, doc]) =>
    tx.createIfNotExists({ _id: id, _type: id, title: doc.title, updated: doc.updated, sections: doc.sections.map((heading, i) => ({ _key: `s${i}`, heading })) }),
  );
  const res = await tx.commit();
  console.log(`Pages ready (${res.results.length} documents).`);
}
run().catch((e) => { console.error(e.message); process.exit(1); });
