import { createElement } from "react";
import { defineField, defineType } from "sanity";

const categories = [
  ["performance-marketing", "Performance marketing"], ["seo", "SEO"], ["crm-automation", "CRM automation"],
  ["email-marketing", "Email marketing"], ["social-media", "Social media"], ["content", "Content"],
  ["copywriting", "Copywriting"], ["influencer-marketing", "Influencer marketing"], ["pr", "PR"],
  ["branding", "Branding"], ["design", "Design"], ["video-production", "Video production"],
  ["photography", "Photography"], ["website-development", "Website development"], ["ecommerce", "Ecommerce"],
  ["conversion-design", "Conversion design"],
].map(([value, title]) => ({ value, title }));

const districts = ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"];

export const agency = defineType({
  name: "agency",
  title: "Agency",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name", maxLength: 96 }, validation: (r) => r.required() }),
    defineField({
      name: "logo", title: "Logo", type: "image", options: { accept: "image/png,image/jpeg,image/webp,image/svg+xml" },
      description: "Upload the full logo in any shape. The site fits it on a square white tile and adds white space around it, so it is never cut. PNG or SVG, at least 200 px wide. Avoid white logos on a transparent background. Initials are shown if empty.",
    }),
    defineField({
      name: "tier", type: "string", initialValue: "Listed", validation: (r) => r.required(),
      options: { list: ["Recommended", "Verified", "Reviewed", "Listed"] },
    }),
    defineField({ name: "city", type: "string", validation: (r) => r.required() }),
    defineField({ name: "district", type: "string", options: { list: districts } }),
    defineField({ name: "summary", type: "text", rows: 3, validation: (r) => r.required().max(300) }),
    defineField({ name: "about", type: "text", rows: 8, description: "Longer description for the profile page." }),
    defineField({ name: "categories", type: "array", of: [{ type: "string" }], options: { list: categories } }),
    defineField({ name: "tags", title: "Headline services", type: "array", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({ name: "website", type: "url", validation: (r) => r.uri({ scheme: ["http", "https"] }) }),
    defineField({ name: "budget", type: "string" }),
    defineField({ name: "founded", type: "number", validation: (r) => r.integer().min(1900).max(2100) }),
    defineField({
      name: "testimonials", title: "Client testimonials", type: "array",
      description: "Shown on this agency's own page. Pick an existing testimonial or create a new one.",
      of: [{ type: "reference", to: [{ type: "testimonial" }] }],
    }),
    defineField({ name: "order", title: "Directory order", type: "number", description: "Lower numbers show first in the directory. Leave empty to list after ordered agencies." }),
    defineField({ name: "featured", title: "Featured on the home page", type: "boolean", initialValue: false }),
    defineField({ name: "hidden", title: "Hide from the directory", type: "boolean", initialValue: false, description: "Use for duplicate or withdrawn listings instead of deleting them." }),
    defineField({ name: "flags", type: "array", of: [{ type: "string" }], description: "Internal import notes, e.g. duplicate-name. Not shown to visitors.", options: { layout: "tags" } }),
  ],
  orderings: [{ title: "Directory order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }, { title: "Name", name: "nameAsc", by: [{ field: "name", direction: "asc" }] }],
  preview: {
    select: { title: "name", subtitle: "city", logoUrl: "logo.asset.url" },
    // The Studio crops image thumbnails to a square, which cuts wide logos. Show the whole logo on white instead.
    prepare: ({ title, subtitle, logoUrl }) => ({
      title, subtitle,
      media: logoUrl
        ? createElement("img", { src: logoUrl, alt: "", style: { width: "100%", height: "100%", objectFit: "contain", background: "#fff", padding: 2, boxSizing: "border-box" } })
        : undefined,
    }),
  },
});
