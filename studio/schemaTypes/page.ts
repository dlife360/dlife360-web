import { defineField, defineType } from "sanity";

// Addresses that already belong to pages built in code. A new page cannot use them.
const reserved = ["about", "agencies", "blog", "contact", "contribute", "for-agencies", "for-brands", "get-matched", "list-your-agency", "privacy", "terms", "api", "studio", "sitemap.xml", "robots.txt", "llms.txt"];

export const page = defineType({
  name: "page",
  title: "New page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug", title: "Web address", type: "slug", options: { source: "title", maxLength: 60 },
      description: "The page will live at dlife360.com/<this>",
      validation: (r) => r.required().custom((s) => (s?.current && reserved.includes(s.current) ? "This address is already used by an existing page" : true)),
    }),
    defineField({ name: "seoTitle", title: "Google title", type: "string", description: "Shown as the blue link in Google. Aim for 50 to 60 characters. Leave empty to use the page title.", validation: (r) => r.max(70) }),
    defineField({ name: "description", title: "Google description", type: "text", rows: 2, description: "Shown in Google results and when the page is shared. Aim for 140 to 160 characters.", validation: (r) => r.max(200) }),
    defineField({
      name: "hideFromSearch", title: "Hide from Google", type: "boolean", initialValue: false,
      description: "Turn on for pages only reached by a direct link, such as survey or ad landing pages. The page stays live but is kept out of Google, other search engines and the sitemap.",
    }),
    defineField({
      name: "sections", type: "array", description: "Add sections and drag them into the order you want.",
      of: [{ type: "heroSection" }, { type: "textSection" }, { type: "cardsSection" }, { type: "imageTextSection" }, { type: "faqSection" }, { type: "testimonialsSection" }, { type: "ctaSection" }],
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});
