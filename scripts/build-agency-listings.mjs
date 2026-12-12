// Converts the client's agency CSV into content/agency-listings.ts.
// Usage: node scripts/build-agency-listings.mjs "<path-to.csv>"
// Every row is imported. Duplicates are flagged (see the generated import report), never merged or dropped.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const csvPath = process.argv[2];
if (!csvPath) { console.error("Pass the CSV path."); process.exit(1); }

// ---- Column mapping config -------------------------------------------------
const SERVICE_TO_CATEGORY = {
  "Social Media Marketing": "social-media", "SEO": "seo", "Web Development": "website-development",
  "Content Marketing": "content", "Branding": "branding", "PPC / Google Ads": "performance-marketing",
  "Performance Marketing": "performance-marketing", "Graphic Design": "design", "Video Production": "video-production",
  "Mobile App Development": "website-development", "Influencer Marketing": "influencer-marketing",
  "Email Marketing": "email-marketing", "ORM": "pr", "E-commerce Marketing": "ecommerce", "Marketing Automation": "crm-automation",
};
const DISTRICTS = ["Alappuzha","Ernakulam","Idukki","Kannur","Kasaragod","Kollam","Kottayam","Kozhikode","Malappuram","Palakkad","Pathanamthitta","Thiruvananthapuram","Thrissur","Wayanad"];
const CITY_ALIAS = { Calicut: "Kozhikode", Trivandrum: "Thiruvananthapuram" };
const TIER = "Listed"; // nobody in the sheet has been vetted yet
const FEATURED_COUNT = 3; // top directory scores, skipping flagged duplicates
// ----------------------------------------------------------------------------

function parseCsv(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  head[0] = head[0].replace(/^﻿/, "");
  return body.filter((r) => r.some(Boolean)).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? "").trim()])));
}

const rows = parseCsv(readFileSync(csvPath, "utf8"));
const score = (r) => Number(r["Directory Score"]) || 0;

const slugify = (s) => s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const used = new Set(), out = [], dupes = new Map(), missing = [];

// Every row becomes a listing. Rows sharing a name are flagged "duplicate-name" (never merged or dropped).
const nameCount = new Map();
for (const r of rows) { const k = r["Agency Name"].toLowerCase(); nameCount.set(k, (nameCount.get(k) ?? 0) + 1); }

rows.forEach((r, i) => {
  const city = CITY_ALIAS[r.City] ?? r.City;
  const district = DISTRICTS.includes(r.District) ? r.District : DISTRICTS.includes(city) ? city : "";
  const services = r.Services.split(",").map((s) => s.trim()).filter(Boolean);
  const categories = [...new Set(services.map((s) => SERVICE_TO_CATEGORY[s]).filter(Boolean))];

  let slug = slugify(r["Agency Name"]), n = 2;
  while (used.has(slug)) slug = `${slugify(r["Agency Name"])}-${n++}`;
  used.add(slug);

  const desc = r.Description;
  const first = desc.match(/^.{40,170}?[.!](\s|$)/)?.[0].trim();
  const summary = first ?? (desc.length <= 170 ? desc : desc.slice(0, 167).replace(/\s+\S*$/, "") + "…");

  const entry = { slug, name: r["Agency Name"], city: city || "Kerala", tier: TIER, summary, categories, tags: services.slice(0, 2), about: desc, score: score(r) };
  if (district) entry.district = district;
  if (/^https?:\/\//.test(r.Website)) entry.website = r.Website.replace(/\/+$/, "");
  if (r["Budget Range"] && !r["Budget Range"].startsWith("Custom")) entry.budget = r["Budget Range"];
  if (/^\d{4}$/.test(r["Year Founded"])) entry.founded = Number(r["Year Founded"]);

  const flags = [];
  if (nameCount.get(r["Agency Name"].toLowerCase()) > 1) {
    flags.push("duplicate-name");
    const k = r["Agency Name"].toLowerCase();
    (dupes.get(k) ?? dupes.set(k, []).get(k)).push({ slug, row: i + 2, score: score(r), name: r["Agency Name"] });
  }
  const gaps = [!district && "district", !r.City && "city", !categories.length && "services", !entry.website && "website"].filter(Boolean);
  if (gaps.length) { flags.push("missing-" + gaps.join("-")); missing.push(`${r["Agency Name"]} (row ${i + 2}): missing ${gaps.join(", ")}`); }
  if (flags.length) entry.flags = flags;
  out.push(entry);
});

out.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
out.filter((e) => !e.flags?.includes("duplicate-name")).slice(0, FEATURED_COUNT).forEach((e) => (e.featured = true));
for (const e of out) delete e.score;

const body = out.map((e) => "  " + JSON.stringify(e)).join(",\n");
writeFileSync(
  new URL("../content/agency-listings.ts", import.meta.url),
  `// Generated by scripts/build-agency-listings.mjs from the client's agency sheet. Do not edit by hand.\n` +
  `import type { Agency } from "./agencies";\n\nexport const agencyListings: Agency[] = [\n${body},\n];\n`,
);
const report = [
  "# Agency import report", "", `Generated from the client's sheet: ${rows.length} rows, all imported as listings.`, "",
  `## Duplicate names (${dupes.size} agencies, flagged \`duplicate-name\`, not merged)`, "",
  "Same name appears on more than one row with different details. Decide which row to keep and delete the rest.", "",
  ...[...dupes.values()].map((g) => `- **${g[0].name}**: ` + g.map((d) => `row ${d.row} (score ${d.score}, \`${d.slug}\`)`).join(", ")),
  "", `## Listings with missing data (${missing.length})`, "", ...missing.map((m) => `- ${m}`), "",
].join("\n");
mkdirSync(new URL("../private-notes", import.meta.url), { recursive: true });
writeFileSync(new URL("../private-notes/AGENCY-IMPORT-REPORT.md", import.meta.url), report);
console.log(`rows ${rows.length} -> listings ${out.length}; duplicate names ${dupes.size}; with gaps ${missing.length}`);
