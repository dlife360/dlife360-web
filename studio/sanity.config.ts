import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes, singletonTypes } from "./schemaTypes";
import { structure } from "./structure";

// Set these in studio/.env (see .env.example). Project ID is public; never put a token here.
const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? "";
const dataset = process.env.SANITY_STUDIO_DATASET ?? "production";

export default defineConfig({
  name: "dlife360",
  title: "DLife 360",
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // Singletons are not created from the "New" menu.
    templates: (templates) => templates.filter((t) => !singletonTypes.includes(t.id)),
  },
  document: {
    newDocumentOptions: (prev) => prev.filter((o) => !singletonTypes.includes(o.templateId)),
  },
});
