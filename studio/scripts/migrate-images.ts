// One-off: moves the article photos that live in public/images into Sanity, and tags the existing testimonials
// for the About page. Safe to re-run: it only fills fields that are still empty, so Studio edits are kept.
//   cd studio && npx tsx --env-file=.env scripts/migrate-images.ts
import { createReadStream, existsSync } from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";
import { MEDIA } from "../../content/media";
import { posts } from "../../content/posts";

const token = process.env.SANITY_WRITE_TOKEN;
if (!process.env.SANITY_STUDIO_PROJECT_ID || !token) throw new Error("studio/.env needs SANITY_STUDIO_PROJECT_ID and SANITY_WRITE_TOKEN");
const client = createClient({ projectId: process.env.SANITY_STUDIO_PROJECT_ID, dataset: process.env.SANITY_STUDIO_DATASET ?? "production", apiVersion: "2025-01-01", token, useCdn: false });
const imageDir = path.resolve(__dirname, "../../public/images");

async function upload(key: keyof typeof MEDIA) {
  const file = path.join(imageDir, `${key}.${MEDIA[key].ext}`);
  if (!existsSync(file)) return null;
  const asset = await client.assets.upload("image", createReadStream(file), { filename: path.basename(file) });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: MEDIA[key].alt };
}

async function run() {
  const uploaded = new Map<string, Awaited<ReturnType<typeof upload>>>();
  for (const p of posts) {
    if (!p.image) continue;
    const existing = await client.fetch<{ has: boolean } | null>(`*[_id == $id][0]{ "has": defined(image.asset) }`, { id: `post-${p.slug}` });
    if (!existing || existing.has) continue;
    if (!uploaded.has(p.image)) uploaded.set(p.image, await upload(p.image));
    const image = uploaded.get(p.image);
    if (!image) { console.log(`skip ${p.slug}: no file for ${p.image}`); continue; }
    await client.patch(`post-${p.slug}`).set({ image }).commit();
    console.log(`photo added to ${p.slug}`);
  }
  for (const id of ["testimonial-1", "testimonial-2", "testimonial-3"]) {
    await client.patch(id).setIfMissing({ pages: ["about"] }).commit().catch(() => console.log(`skip ${id}`));
  }
  console.log("Done.");
}
run().catch((e) => { console.error(e.message); process.exit(1); });
