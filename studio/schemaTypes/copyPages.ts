import { defineArrayMember, defineField, defineType } from "sanity";
import { pageCopy } from "../../content/copy";

type FieldDef = { label: string; value: string; long?: boolean };

/** One document per main page, with a text box for each heading and intro. The list lives in content/copy.ts. */
export const copyTypes = Object.entries(pageCopy).map(([name, page]) =>
  defineType({
    name,
    title: page.title,
    type: "document",
    fields: Object.entries(page.fields as Record<string, FieldDef>).map(([key, field]) =>
      defineField({
        name: key, title: field.label, type: field.long ? "text" : "string", ...(field.long && { rows: 3 }),
        description: `Leave empty to use the standard wording: "${field.value.length > 80 ? `${field.value.slice(0, 77)}...` : field.value}"`,
      }),
    ),
    preview: { prepare: () => ({ title: page.title }) },
  }),
);

const legal = (name: string, title: string) =>
  defineType({
    name,
    title,
    type: "document",
    fields: [
      defineField({ name: "title", type: "string", validation: (r) => r.required() }),
      defineField({ name: "seoTitle", title: "Google title", type: "string", description: "Shown as the blue link in Google. Aim for 50 to 60 characters. Leave empty to use the standard wording.", validation: (r) => r.max(70) }),
      defineField({ name: "seoDescription", title: "Google description", type: "text", rows: 2, description: "Shown in Google results and when the page is shared. Aim for 140 to 160 characters. Leave empty to use the standard wording.", validation: (r) => r.max(200) }),
      defineField({ name: "updated", title: "Last updated", type: "string", description: "Shown at the top, for example 17 November 2026." }),
      defineField({
        name: "sections", type: "array", description: "Each section gets a number and appears in the contents list. A section with no text shows placeholder wording.",
        of: [defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "body", type: "array",
              of: [defineArrayMember({
                type: "block",
                styles: [{ title: "Normal", value: "normal" }, { title: "Sub-heading", value: "h3" }],
                lists: [{ title: "Bullets", value: "bullet" }, { title: "Numbered", value: "number" }],
                marks: { decorators: [{ title: "Bold", value: "strong" }, { title: "Italic", value: "em" }], annotations: [{ name: "link", type: "object", title: "Link", fields: [defineField({ name: "href", type: "url", validation: (r) => r.uri({ allowRelative: true, scheme: ["http", "https", "mailto"] }) })] }] },
              })],
            }),
          ],
          preview: { select: { title: "heading" } },
        })],
      }),
    ],
    preview: { prepare: () => ({ title }) },
  });

export const privacyPage = legal("privacyPage", "Privacy policy");
export const termsPage = legal("termsPage", "Terms and conditions");
