import { defineField, defineType } from "sanity";

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({ name: "audience", type: "string", options: { list: [{ value: "brands", title: "For brands" }, { value: "agencies", title: "For agencies" }] }, validation: (r) => r.required() }),
    defineField({ name: "question", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", type: "text", rows: 4, description: "Leave empty and the question stays hidden from search results." }),
    defineField({ name: "order", type: "number", description: "Lower numbers show first." }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "audience", direction: "asc" }, { field: "order", direction: "asc" }] }],
  preview: { select: { title: "question", subtitle: "audience" } },
});
