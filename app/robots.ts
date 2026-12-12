import type { MetadataRoute } from "next";
import { absolute } from "@/lib/jsonld";

// Search engines and AI assistants are welcome to read and quote the public pages (that is how brands find us in
// ChatGPT, Perplexity, Gemini and Google AI answers). Forms, the CMS webhook and Next.js internals stay off limits.
const aiAgents = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  // Preview deployments must not be indexed.
  const preview = process.env.VERCEL_ENV === "preview";
  if (preview) return { rules: { userAgent: "*", disallow: "/" } };
  const rules = { allow: "/", disallow: ["/api/"] };
  return {
    rules: [{ userAgent: "*", ...rules }, { userAgent: aiAgents, ...rules }],
    sitemap: absolute("/sitemap.xml"),
    host: absolute(),
  };
}
