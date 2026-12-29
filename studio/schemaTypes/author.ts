import { defineField, defineType } from "sanity";

export const author = defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string", description: "For example: Contributor, DLife360" }),
    defineField({ name: "photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "bio", type: "text", rows: 3, description: "Optional. Two or three lines, shown at the end of their articles.", validation: (r) => r.max(400) }),
    defineField({ name: "link", type: "url", description: "Optional. One link to their website, shown under the bio. Search engines are told not to follow it (nofollow).", validation: (r) => r.uri({ scheme: ["https", "http"] }) }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});
