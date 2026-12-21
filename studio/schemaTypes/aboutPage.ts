import { defineArrayMember, defineField, defineType } from "sanity";

const text = (name: string, title: string, rows = 0) => defineField({ name, title, type: rows ? "text" : "string", ...(rows && { rows }) });
const icons = (list: string[]) => ({ list, layout: "dropdown" as const });

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  groups: [{ name: "seo", title: "Google" }, { name: "top", title: "Top" }, { name: "story", title: "Story and numbers" }, { name: "vetting", title: "Vetting" }, { name: "principles", title: "Principles" }, { name: "roadmap", title: "Story and roadmap" }],
  fields: [
    { ...text("seoTitle", "Google title"), group: "seo", description: "Shown as the blue link in Google. Aim for 50 to 60 characters. Leave empty to use the standard wording." },
    { ...text("seoDescription", "Google description", 2), group: "seo", description: "Shown in Google results and when the page is shared. Aim for 140 to 160 characters. Leave empty to use the standard wording." },
    { ...text("heroTitle", "Headline, first line"), group: "top" },
    { ...text("heroAccent", "Headline, second line (shown in purple)"), group: "top" },
    { ...text("heroLead", "Introduction", 3), group: "top" },
    { ...text("missingTitle", "Section heading: the problem"), group: "story" },
    { ...text("missingLead", "Section text: the problem", 3), group: "story" },
    { ...text("builtTitle", "Section heading: our background"), group: "story" },
    { ...text("builtLead", "Section text: our background", 4), group: "story" },
    defineField({
      name: "stats", title: "Four numbers", group: "story", type: "array", validation: (r) => r.length(4),
      description: "Exactly four.",
      of: [defineArrayMember({ type: "object", fields: [defineField({ name: "value", type: "string", validation: (r) => r.required() }), defineField({ name: "label", type: "string", validation: (r) => r.required() })], preview: { select: { title: "value", subtitle: "label" } } })],
    }),
    { ...text("vetTitle", "Section heading: vetting"), group: "vetting" },
    { ...text("vetLead", "Section text: vetting", 2), group: "vetting" },
    defineField({ name: "checks", title: "Checks before an agency is listed", group: "vetting", type: "array", of: [{ type: "string" }] }),
    defineField({
      name: "afterListing", title: "After listing", group: "vetting", type: "array",
      of: [defineArrayMember({ type: "object", fields: [defineField({ name: "title", type: "string", validation: (r) => r.required() }), defineField({ name: "text", type: "string" }), defineField({ name: "href", title: "Link", type: "string", description: "For example /terms" }), defineField({ name: "icon", type: "string", options: icons(["Star", "FileText"]), initialValue: "Star" })], preview: { select: { title: "title", subtitle: "text" } } })],
    }),
    { ...text("principlesTitle", "Section heading: principles"), group: "principles" },
    { ...text("principlesLead", "Section text: principles", 2), group: "principles" },
    defineField({
      name: "principles", group: "principles", type: "array",
      of: [defineArrayMember({ type: "object", fields: [defineField({ name: "title", type: "string", validation: (r) => r.required() }), defineField({ name: "text", type: "text", rows: 3 }), defineField({ name: "icon", type: "string", options: icons(["UserCheck", "MapPin", "Columns2", "TrendingUp", "Users"]), initialValue: "UserCheck" })], preview: { select: { title: "title", subtitle: "text" } } })],
    }),
    { ...text("storyTitle", "Section heading: founders' story"), group: "roadmap" },
    { ...text("storyBody", "Section text: founders' story", 8), group: "roadmap", description: "Leave a blank line between paragraphs." },
    { ...text("reviewsTitle", "Section heading: client reviews (not shown at the moment)"), group: "roadmap" },
    { ...text("reviewsLead", "Section text: client reviews (not shown at the moment)", 2), group: "roadmap" },
    { ...text("roadmapTitle", "Section heading: roadmap"), group: "roadmap" },
    { ...text("roadmapLead", "Section text: roadmap", 2), group: "roadmap" },
    defineField({
      name: "roadmap", group: "roadmap", type: "array", validation: (r) => r.length(4), description: "Exactly four milestones. The first one is shown as live.",
      of: [defineArrayMember({ type: "object", fields: [defineField({ name: "title", type: "string", validation: (r) => r.required() }), defineField({ name: "badge", type: "string", description: "For example Live, Next or Planned" }), defineField({ name: "text", type: "text", rows: 2 })], preview: { select: { title: "title", subtitle: "badge" } } })],
    }),
  ],
  preview: { prepare: () => ({ title: "About page" }) },
});
