export const categories = [
  { slug: "performance-marketing", name: "Performance marketing", icon: "TrendingUp" },
  { slug: "seo", name: "SEO", icon: "Search" },
  { slug: "crm-automation", name: "CRM automation", icon: "Cpu" },
  { slug: "email-marketing", name: "Email marketing", icon: "Mail" },
  { slug: "social-media", name: "Social media", icon: "Share2" },
  { slug: "content", name: "Content", icon: "FileText" },
  { slug: "copywriting", name: "Copywriting", icon: "Pencil" },
  { slug: "influencer-marketing", name: "Influencer marketing", icon: "Users" },
  { slug: "pr", name: "PR", icon: "Megaphone" },
  { slug: "branding", name: "Branding", icon: "Sparkles" },
  { slug: "design", name: "Design", icon: "Palette" },
  { slug: "video-production", name: "Video production", icon: "Video" },
  { slug: "photography", name: "Photography", icon: "Camera" },
  { slug: "website-development", name: "Website development", icon: "Globe" },
  { slug: "ecommerce", name: "Ecommerce", icon: "ShoppingBag" },
  { slug: "conversion-design", name: "Conversion design", icon: "Target" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
export const categoryName = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!.name;
