import { defineArrayMember, defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Article",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (r) => r.required() }),
    defineField({
      name: "category", type: "string", validation: (r) => r.required(),
      options: { list: ["AI", "Creative", "Marketing", "Ecommerce", "Technology"] },
    }),
    defineField({ name: "author", type: "reference", to: [{ type: "author" }], validation: (r) => r.required() }),
    defineField({ name: "date", title: "Published on", type: "date", validation: (r) => r.required() }),
    defineField({ name: "minutes", title: "Reading time (minutes)", type: "number", validation: (r) => r.min(1).integer() }),
    defineField({ name: "teaser", type: "string", description: "One short line for small cards." }),
    defineField({ name: "excerpt", type: "text", rows: 3, description: "Shown on larger cards and in search results." }),
    defineField({ name: "seoTitle", title: "Google title", type: "string", description: "Optional. Shown as the blue link in Google. Aim for 50 to 60 characters. Leave empty to use the article title.", validation: (r) => r.max(70) }),
    defineField({ name: "seoDescription", title: "Google description", type: "text", rows: 2, description: "Optional. Aim for 140 to 160 characters. Leave empty to use the excerpt.", validation: (r) => r.max(200) }),
    defineField({
      name: "faqs", title: "Questions and answers (FAQ)", type: "array",
      description: "Optional. Short, direct answers. They show at the end of the article and help Google and AI assistants quote it.",
      of: [defineArrayMember({ type: "object", name: "faq", fields: [
        defineField({ name: "question", type: "string", validation: (r) => r.required() }),
        defineField({ name: "answer", type: "text", rows: 3, validation: (r) => r.required().max(600) }),
      ], preview: { select: { title: "question", subtitle: "answer" } } })],
    }),
    defineField({ name: "image", title: "Cover image", type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", type: "string", title: "Alt text", description: "Describe the photo for people who cannot see it." })] }),
    defineField({ name: "featured", title: "Show in the featured carousel", type: "boolean", initialValue: false }),
    defineField({ name: "homeLead", title: "Lead story on the home page", type: "boolean", initialValue: false, description: "Only one article should have this on." }),
    defineField({
      name: "body", type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }, { title: "Heading", value: "h2" }, { title: "Quote", value: "blockquote" }],
        }),
        defineArrayMember({
          type: "object", name: "pullQuote", title: "Quote",
          fields: [
            defineField({ name: "quote", title: "Quote", type: "text", rows: 3, validation: (r) => r.required() }),
            defineField({ name: "by", title: "Who said it", type: "string", description: "For example: Anoop KN, FunnelMates. Optional." }),
          ],
          preview: { select: { title: "quote", subtitle: "by" } },
        }),
        defineArrayMember({
          type: "object", name: "tableBlock", title: "Table",
          description: "A small comparison table. Cells are plain text.",
          fields: [
            defineField({ name: "head", title: "Column headings", type: "array", of: [{ type: "string" }], validation: (r) => r.required().min(2) }),
            defineField({
              name: "rows", type: "array",
              of: [defineArrayMember({ type: "object", name: "tableRow", fields: [defineField({ name: "cells", type: "array", of: [{ type: "string" }] })], preview: { select: { title: "cells.0", subtitle: "cells.1" } } })],
            }),
          ],
          preview: { select: { title: "head.0", subtitle: "head.1" }, prepare: ({ title, subtitle }) => ({ title: "Table", subtitle: [title, subtitle].filter(Boolean).join(" · ") }) },
        }),
        defineArrayMember({ type: "reference", name: "testimonialBlock", title: "Testimonial", to: [{ type: "testimonial" }] }),
        defineArrayMember({ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", type: "string", title: "Alt text" })] }),
      ],
    }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "category", media: "image" } },
});
