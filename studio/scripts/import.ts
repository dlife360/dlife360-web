// One-off import of the site's local content into Sanity. Safe to re-run: every document has a fixed _id,
// so running again never duplicates them. Documents that already exist are left alone, so edits made in the Studio
// (testimonials, hidden flags, new text) are never lost. Pass --replace to overwrite everything with the site's files.
//   cd studio && npx tsx --env-file=.env scripts/import.ts [--dry]
// Needs SANITY_WRITE_TOKEN (Editor) in studio/.env. Images are not imported yet.
import { createClient } from "@sanity/client";
import { agencies } from "../../content/agencies";
import { posts, authors } from "../../content/posts";
import { brandFaqs, agencyFaqs } from "../../content/faqs";
import { testimonials } from "../../content/testimonials";

const dry = process.argv.includes("--dry");
const replace = process.argv.includes("--replace");
const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const token = process.env.SANITY_WRITE_TOKEN;
if (!projectId) throw new Error("SANITY_STUDIO_PROJECT_ID is missing from studio/.env");
if (!dry && !token) throw new Error("SANITY_WRITE_TOKEN is missing from studio/.env (use --dry to preview)");

const client = createClient({ projectId, dataset: process.env.SANITY_STUDIO_DATASET ?? "production", apiVersion: "2025-01-01", token, useCdn: false });

let n = 0;
const key = () => `k${(n++).toString(36)}`;
const block = (text: string, style = "normal") => ({ _type: "block", _key: key(), style, markDefs: [], children: [{ _type: "span", _key: key(), text, marks: [] }] });

const docs: Record<string, unknown>[] = [];

for (const [id, a] of Object.entries(authors)) {
  docs.push({ _id: `author-${id}`, _type: "author", name: a.name, role: a.role });
}

for (const p of posts) {
  const body = [
    ...(p.intro ?? []).map((t) => block(t)),
    ...(p.sections ?? []).flatMap((s) => [
      block(s.heading, "h2"),
      ...s.blocks.flatMap((b) => (b.type === "p" ? [block(b.text)] : b.type === "quote" ? [block(b.text, "blockquote")] : [])),
    ]),
  ];
  docs.push({
    _id: `post-${p.slug}`, _type: "post", title: p.title, slug: { _type: "slug", current: p.slug }, category: p.category,
    author: { _type: "reference", _ref: `author-${Object.keys(authors).find((k) => authors[k as keyof typeof authors].name === p.author.name)}` }, date: p.date, minutes: p.minutes,
    teaser: p.teaser, excerpt: p.excerpt, featured: !!p.featured, homeLead: !!p.homeLead, body,
  });
}

agencies.forEach((a, i) => {
  docs.push({
    _id: `agency-${a.slug}`, _type: "agency", name: a.name, slug: { _type: "slug", current: a.slug }, tier: a.tier, city: a.city,
    district: a.district, summary: a.summary, about: a.about, categories: a.categories, tags: a.tags,
    website: a.website, budget: a.budget, founded: a.founded, featured: !!a.featured, hidden: false, flags: a.flags, order: i + 1,
  });
});

([["brands", brandFaqs], ["agencies", agencyFaqs]] as const).forEach(([audience, list]) =>
  list.forEach((f, i) => docs.push({ _id: `faq-${audience}-${i + 1}`, _type: "faq", audience, question: f.q, answer: f.a, order: i + 1 })),
);

testimonials.forEach((t, i) => docs.push({ _id: `testimonial-${i + 1}`, _type: "testimonial", name: t.name, role: t.role, quote: t.quote, order: i + 1 }));

const counts = docs.reduce<Record<string, number>>((m, d) => ((m[d._type as string] = (m[d._type as string] ?? 0) + 1), m), {});
console.log(dry ? "Dry run, nothing written." : "Importing…", counts);
async function run() {
  if (dry) return;
  for (let i = 0; i < docs.length; i += 100) {
    const tx = client.transaction();
    docs.slice(i, i + 100).forEach((d) => (replace ? tx.createOrReplace(d as { _id: string; _type: string }) : tx.createIfNotExists(d as { _id: string; _type: string })));
    await tx.commit();
  }
  console.log(`Done: ${docs.length} documents.`);
}
run().catch((e) => { console.error(e.message); process.exit(1); });
