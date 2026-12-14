// Replaces every article in Sanity with the articles in content/posts.ts (the four launch posts).
// It first saves the old articles to backups/, then deletes them (and the two old author profiles) and writes the new ones in one transaction.
//   cd studio && npx tsx --env-file=.env scripts/replace-posts.ts [--dry]
// Needs SANITY_WRITE_TOKEN (Editor) in studio/.env. --dry only prints what it would do. Safe to re-run.
import { mkdirSync, writeFileSync } from "node:fs";
import { createClient } from "@sanity/client";
import { authors, posts, type Block } from "../../content/posts";

const dry = process.argv.includes("--dry");
const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const token = process.env.SANITY_WRITE_TOKEN;
if (!projectId) throw new Error("SANITY_STUDIO_PROJECT_ID is missing from studio/.env");
if (!dry && !token) throw new Error("SANITY_WRITE_TOKEN is missing from studio/.env (use --dry to preview)");

const client = createClient({ projectId, dataset: process.env.SANITY_STUDIO_DATASET ?? "production", apiVersion: "2025-01-01", token, useCdn: false });

let n = 0;
const key = () => `k${(n++).toString(36)}`;
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const span = (text: string, marks: string[] = []) => ({ _type: "span", _key: key(), text, marks });

/** Text with [words](/path) links becomes rich text with link annotations. */
function rich(text: string, style = "normal", listItem?: "bullet") {
  const markDefs: { _key: string; _type: "link"; href: string }[] = [];
  const children = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) children.push(span(text.slice(last, m.index)));
    const k = key();
    markDefs.push({ _key: k, _type: "link", href: m[2] });
    children.push(span(m[1], [k]));
    last = m.index + m[0].length;
  }
  if (last < text.length) children.push(span(text.slice(last)));
  return { _type: "block", _key: key(), style, markDefs, children, ...(listItem && { listItem, level: 1 }) };
}

const blocks = (b: Block) => {
  if (b.type === "p") return [rich(b.text)];
  if (b.type === "quote") return [rich(b.text, "blockquote")];
  if (b.type === "list") return b.items.map((t) => rich(t, "normal", "bullet"));
  if (b.type === "table") return [{ _type: "tableBlock", _key: key(), head: b.head, rows: b.rows.map((cells) => ({ _type: "tableRow", _key: key(), cells })) }];
  return [];
};

async function main() {
  const old = await client.fetch<{ _id: string; title: string }[]>(`*[_type == "post"]{ _id, title }`);
  const oldFull = await client.fetch(`*[_type == "post" || (_type == "author" && _id in ["author-desk", "author-robert"])]`);
  console.log(`Existing articles (${old.length}):\n${old.map((p) => `  - ${p.title}`).join("\n")}`);
  console.log(`New articles (${posts.length}):\n${posts.map((p) => `  + ${p.title} (${p.date})`).join("\n")}`);
  if (dry) return;

  mkdirSync("../backups", { recursive: true });
  const backup = `../backups/sanity-posts-before-replace-${new Date().toISOString().slice(0, 10)}.json`;
  writeFileSync(backup, JSON.stringify(oldFull, null, 2));
  console.log(`Backed up the old articles to ${backup}`);

  const tx = client.transaction();
  for (const p of old) tx.delete(p._id);
  for (const id of ["author-desk", "author-robert"]) tx.delete(id);
  for (const [id, a] of Object.entries(authors)) tx.createOrReplace({ _id: `author-${id}`, _type: "author", name: a.name, role: a.role });
  for (const p of posts) {
    const authorId = Object.keys(authors).find((k) => authors[k as keyof typeof authors].name === p.author.name);
    tx.createOrReplace({
      _id: `post-${p.slug}`, _type: "post", title: p.title, slug: { _type: "slug", current: p.slug }, category: p.category,
      author: { _type: "reference", _ref: `author-${authorId}` }, date: p.date, minutes: p.minutes, teaser: p.teaser, excerpt: p.excerpt,
      seoTitle: p.seoTitle, seoDescription: p.seoDescription, featured: !!p.featured, homeLead: !!p.homeLead,
      faqs: (p.faqs ?? []).map((f) => ({ _type: "faq", _key: key(), question: f.q, answer: f.a })),
      body: [...(p.intro ?? []).map((t) => rich(t)), ...(p.sections ?? []).flatMap((s) => [rich(s.heading, "h2"), ...s.blocks.flatMap(blocks)])],
    });
  }
  await tx.commit();
  console.log("Done. Old articles removed, new ones written.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
