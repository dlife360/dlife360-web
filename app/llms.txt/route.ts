import { site } from "@/content/site";
import { getAgencies, getPosts } from "@/lib/cms";
import { absolute } from "@/lib/jsonld";

// A plain-text summary for AI assistants (the llms.txt convention): what DLife 360 is, the key pages, and the newest articles.
export async function GET() {
  const [agencies, posts] = await Promise.all([getAgencies(), getPosts()]);
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a ${site.city}-based service that matches brands with vetted agencies across ${site.region}, ${site.country}. A brand shares a brief, the team reviews it and sends the 2 agencies that fit best. The directory lists ${agencies.length} agencies. Listing is free; Verified agencies submit their own details and are reviewed by the team.`,
    "",
    "## Key pages",
    `- [Browse agencies](${absolute("/agencies")}): searchable directory by district and service`,
    `- [For brands](${absolute("/for-brands")}): how matching works`,
    `- [For agencies](${absolute("/for-agencies")}): Free and Verified listings`,
    `- [About](${absolute("/about")})`,
    `- [Contact](${absolute("/contact")}): ${site.email}`,
    "",
    "## Latest articles",
    ...posts.slice(0, 20).map((p) => `- [${p.title}](${absolute(`/blog/${p.slug}`)}): ${p.excerpt}`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
