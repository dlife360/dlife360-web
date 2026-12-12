import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "quote", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({
      name: "pages", title: "Show on pages", type: "array", of: [{ type: "string" }],
      description: "Tick every page where this testimonial should appear. About shows all of its testimonials; For brands and For agencies show the first one.",
      options: { list: [{ value: "about", title: "About" }, { value: "for-brands", title: "For brands" }, { value: "for-agencies", title: "For agencies" }] },
    }),
    defineField({ name: "order", type: "number", description: "Lower numbers show first." }),
    defineField({ name: "photo", type: "image", options: { hotspot: true }, description: "Optional. Initials are shown if empty." }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});
