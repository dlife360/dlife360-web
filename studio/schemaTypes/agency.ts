import { createElement } from "react";
import { defineArrayMember, defineField, defineType } from "sanity";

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
    defineField({ name: "about", type: "text", rows: 12, description: "Longer description for the profile page. Leave a blank line between paragraphs." }),
    defineField({ name: "seoTitle", title: "Google title", type: "string", description: "Optional. Shown as the blue link in Google. Aim for 50 to 60 characters. Leave empty to use \"Name, City agency profile\".", validation: (r) => r.max(70) }),
    defineField({ name: "seoDescription", title: "Google description", type: "text", rows: 2, description: "Optional. Aim for 140 to 160 characters. Leave empty to use the card summary.", validation: (r) => r.max(200) }),
    defineField({
      name: "serviceDetails", title: "Services in detail", type: "array",
      description: "Optional. One short paragraph per service the agency really offers. Replaces the plain service list on the profile page.",
      of: [defineArrayMember({ type: "object", name: "serviceDetail", fields: [
        defineField({ name: "name", type: "string", validation: (r) => r.required() }),
        defineField({ name: "text", type: "text", rows: 3, validation: (r) => r.required().max(600) }),
      ], preview: { select: { title: "name", subtitle: "text" } } })],
    }),
    defineField({
      name: "faqs", title: "Questions and answers (FAQ)", type: "array",
      description: "Optional. Short, direct answers based only on checked facts.",
      of: [defineArrayMember({ type: "object", name: "faq", fields: [
        defineField({ name: "question", type: "string", validation: (r) => r.required() }),
        defineField({ name: "answer", type: "text", rows: 3, validation: (r) => r.required().max(600) }),
      ], preview: { select: { title: "question", subtitle: "answer" } } })],
    }),
    defineField({ name: "sources", title: "Research sources", type: "array", of: [{ type: "url" }], description: "Internal. Pages the profile text was checked against. Not shown to visitors." }),
    defineField({ name: "researchedAt", title: "Last researched", type: "date", description: "Internal. Not shown to visitors." }),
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
    defineField({ name: "hidden", title: "Hide from the directory", type: "boolean", initialValue: false, description: "Use for duplicate or withdrawn listings instead of deleting them. The old profile address then redirects (see below)." }),
    defineField({
      name: "redirectTo", title: "Redirect hidden profile to", type: "string",
      description: "Only used when the listing is hidden. A site path such as /agencies/creative-monkeys. Leave empty to send visitors to /agencies.",
      hidden: ({ document }) => !document?.hidden,
      validation: (r) => r.custom((v) => !v || /^\/[a-z0-9\-\/]*$/.test(v) || "Use a path that starts with /, for example /agencies/creative-monkeys"),
    }),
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
