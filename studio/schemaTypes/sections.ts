import { defineArrayMember, defineField, defineType } from "sanity";

const image = (name = "image", title = "Image") =>
  defineField({
    name, title, type: "image", options: { hotspot: true },
    fields: [defineField({ name: "alt", type: "string", title: "Alt text", description: "Describe the picture for people who cannot see it." })],
  });

const button = [
  defineField({ name: "buttonLabel", type: "string", title: "Button text", description: "Leave empty for no button." }),
  defineField({
    name: "buttonHref", type: "string", title: "Button link", description: "A page on this site, like /get-matched, or a full address starting with https://",
    validation: (r) => r.custom((v, ctx) => (!v ? (ctx.parent as { buttonLabel?: string })?.buttonLabel ? "Add a link for the button" : true : /^(\/|https?:\/\/)/.test(v as string) ? true : "Start with / or https://")),
  }),
];

export const heroSection = defineType({
  name: "heroSection", title: "Hero (page top)", type: "object",
  fields: [defineField({ name: "title", type: "string", validation: (r) => r.required() }), defineField({ name: "text", type: "text", rows: 3 }), ...button, image()],
  preview: { select: { title: "title", media: "image" }, prepare: ({ title, media }) => ({ title, subtitle: "Hero", media }) },
});

export const textSection = defineType({
  name: "textSection", title: "Text", type: "object",
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({
      name: "body", type: "array",
      of: [defineArrayMember({
        type: "block",
        styles: [{ title: "Normal", value: "normal" }, { title: "Sub-heading", value: "h3" }],
        lists: [{ title: "Bullets", value: "bullet" }, { title: "Numbered", value: "number" }],
        marks: { decorators: [{ title: "Bold", value: "strong" }, { title: "Italic", value: "em" }], annotations: [{ name: "link", type: "object", title: "Link", fields: [defineField({ name: "href", type: "url", validation: (r) => r.uri({ allowRelative: true, scheme: ["http", "https"] }) })] }] },
      })],
    }),
  ],
  preview: { select: { title: "heading" }, prepare: ({ title }) => ({ title: title || "Text", subtitle: "Text" }) },
});

export const cardsSection = defineType({
  name: "cardsSection", title: "Cards", type: "object",
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({ name: "intro", type: "text", rows: 2 }),
    defineField({
      name: "cards", type: "array", validation: (r) => r.min(1).max(9),
      of: [defineArrayMember({ type: "object", fields: [defineField({ name: "title", type: "string", validation: (r) => r.required() }), defineField({ name: "text", type: "text", rows: 3 }), image()], preview: { select: { title: "title", media: "image" } } })],
    }),
  ],
  preview: { select: { title: "heading" }, prepare: ({ title }) => ({ title: title || "Cards", subtitle: "Cards" }) },
});

export const imageTextSection = defineType({
  name: "imageTextSection", title: "Image and text", type: "object",
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({ name: "text", type: "text", rows: 5 }),
    image(),
    defineField({ name: "imageSide", type: "string", initialValue: "right", options: { list: [{ value: "left", title: "Image on the left" }, { value: "right", title: "Image on the right" }], layout: "radio" } }),
    ...button,
  ],
  preview: { select: { title: "heading", media: "image" }, prepare: ({ title, media }) => ({ title: title || "Image and text", subtitle: "Image and text", media }) },
});

export const faqSection = defineType({
  name: "faqSection", title: "Questions and answers", type: "object",
  fields: [
    defineField({ name: "heading", type: "string", initialValue: "Frequently asked questions" }),
    defineField({ name: "intro", type: "text", rows: 2 }),
    defineField({
      name: "items", type: "array", validation: (r) => r.min(1),
      of: [defineArrayMember({ type: "object", fields: [defineField({ name: "question", type: "string", validation: (r) => r.required() }), defineField({ name: "answer", type: "text", rows: 4, validation: (r) => r.required() })], preview: { select: { title: "question" } } })],
    }),
  ],
  preview: { select: { title: "heading" }, prepare: ({ title }) => ({ title: title || "Questions", subtitle: "Questions and answers" }) },
});

export const ctaSection = defineType({
  name: "ctaSection", title: "Call to action", type: "object",
  fields: [defineField({ name: "heading", type: "string", validation: (r) => r.required() }), defineField({ name: "text", type: "text", rows: 2 }), ...button],
  preview: { select: { title: "heading" }, prepare: ({ title }) => ({ title, subtitle: "Call to action" }) },
});

export const testimonialsSection = defineType({
  name: "testimonialsSection", title: "Testimonials", type: "object",
  fields: [
    defineField({ name: "heading", type: "string", initialValue: "What our clients say" }),
    defineField({ name: "items", title: "Testimonials", type: "array", validation: (r) => r.min(1).max(6), of: [defineArrayMember({ type: "reference", to: [{ type: "testimonial" }] })] }),
  ],
  preview: { select: { title: "heading" }, prepare: ({ title }) => ({ title: title || "Testimonials", subtitle: "Testimonials" }) },
});

export const sectionTypes = [heroSection, textSection, cardsSection, imageTextSection, faqSection, testimonialsSection, ctaSection];
