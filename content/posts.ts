// Sample articles from the Figma frames. Body copy is placeholder text.
import type { ResolvedMedia } from "@/lib/media";
import type { MediaKey } from "./media";

export const postCategories = ["AI", "Creative", "Marketing", "Ecommerce", "Technology"] as const;
export const postTabs = ["Latest", ...postCategories] as const;
export type PostCategory = (typeof postCategories)[number];

export const authors = {
  desk: { name: "DLIFE360 Desk", role: "Editorial team, DLife 360", initial: "D" },
  robert: { name: "Robert Rose", role: "Contributor, DLife 360", initial: "R" },
} as const;

export type Block = { type: "p"; text: string } | { type: "quote"; text: string; by?: string } | { type: "testimonial"; quote: string; name: string; role: string; photo?: ResolvedMedia } | { type: "image"; gradient: [string, string]; alt: string };

type RawPost = {
  slug: string;
  title: string;
  category: PostCategory;
  excerpt: string;
  teaser: string;
  author: keyof typeof authors;
  date: string; // ISO
  minutes: number;
  likes: number;
  gradient: [string, string];
  image?: MediaKey;
  label?: string;
  homeLead?: boolean;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  faqs?: { q: string; a: string }[];
  intro?: string[];
  sections?: { heading: string; blocks: Block[] }[];
};

export type Author = { name: string; role: string; initial: string };
/** `cover` is a photo uploaded in Sanity; `image` is the older photo kept in public/images. */
export type Post = Omit<RawPost, "author"> & { author: Author; cover?: ResolvedMedia };

const todo: Block = { type: "p", text: "[Article body copy to come]" };

const rawPosts: RawPost[] = [
  {
    slug: "ceos-entering-new-sectors", title: "42% of CEOs enter new sectors. Is your business next?", category: "Marketing",
    excerpt: "What the latest CEO survey says about diversification, and how Kerala brands are choosing agency partners to move into new categories.",
    teaser: "What the latest CEO survey says about diversification.",
    author: "robert", date: "2026-11-13", minutes: 4, likes: 256, gradient: ["#a78bfa", "#2e1065"], image: "news-business", homeLead: true, featured: true,
    intro: [
      "Nearly half of chief executives say they have entered at least one new sector in the past three years. Most did it with outside partners rather than building teams from scratch.",
      "For brands in Kerala, that usually means finding an agency that already knows the new category, its buyers and its channels.",
    ],
    sections: [
      { heading: "What the survey found", blocks: [
        { type: "p", text: "Placeholder body copy. Article text sits in a single 720px reading column so lines stay comfortable to read. Paragraphs use 17px type with generous line height." },
        { type: "p", text: "Sections are broken up with subheadings, pull quotes and inline images so a long article does not feel like a wall of text." },
        { type: "quote", text: "Diversification is now a growth plan, not a hedge. The brands moving fastest are the ones that bring in specialists early." },
      ] },
      { heading: "What it means for Kerala brands", blocks: [
        { type: "p", text: "More placeholder copy. This part of the page is a reading page, so it scrolls normally like the Privacy and Terms pages." },
        { type: "image", gradient: ["#0f172a", "#0ea5e9"], alt: "Blue gradient placeholder for an article image" },
      ] },
      { heading: "How to pick the right agency", blocks: [todo] },
      { heading: "Key takeaways", blocks: [{ type: "p", text: "Closing paragraph with a soft call to action to submit a brief." }] },
    ],
  },
  { slug: "cybernews-ai-security-benchmark", title: "Cybernews ranks 500 AI firms, security averages 32/100", category: "AI",
    excerpt: "A new benchmark puts AI security in the spotlight. Here is what brands should ask agencies before they ship AI features.",
    teaser: "What brands should ask before shipping AI features.", author: "desk", date: "2026-11-13", minutes: 3, likes: 256, gradient: ["#0b1630", "#0b74a8"], image: "news-laptop", label: "AI benchmark" },
  { slug: "coachella-unicorn-frappuccino", title: "Coachella set up Starbucks' 2 million unicorn frappuccino sales", category: "Creative",
    excerpt: "How a festival moment turned into a sell-out drink, and the campaign mechanics any brand can borrow.",
    teaser: "The campaign mechanics any brand can borrow.", author: "desk", date: "2026-11-12", minutes: 4, likes: 428, gradient: ["#7c2d12", "#d97706"], image: "news-starbucks", label: "Viral case study" },
  { slug: "kerala-d2c-brands-creators", title: "Why Kerala D2C brands are moving spend to creators", category: "Ecommerce",
    excerpt: "Creator-led content is outperforming paid social for local D2C labels. We look at three recent launches.",
    teaser: "Three recent launches, compared.", author: "robert", date: "2026-11-11", minutes: 5, likes: 189, gradient: ["#14532d", "#5fbf7f"], featured: true },
  { slug: "agency-brief-two-proposals", title: "The agency brief that gets you two great proposals", category: "Marketing",
    excerpt: "Objectives, budget, timeline. The five lines every brief needs before you contact an agency.",
    teaser: "Five lines every brief needs.", author: "desk", date: "2026-11-10", minutes: 6, likes: 312, gradient: ["#1e1b4b", "#7c6cc4"], featured: true },
  { slug: "instagram-reels-ranking", title: "Instagram's new Reels ranking, explained", category: "Marketing",
    excerpt: "What changed in Reels ranking and what it means for brand accounts.",
    teaser: "What changed for brand accounts.", author: "desk", date: "2026-11-09", minutes: 3, likes: 98, gradient: ["#831843", "#d4709f"] },
  { slug: "onam-campaigns-2026", title: "Onam campaigns that worked in 2026", category: "Creative",
    excerpt: "The festival campaigns that stood out this year and why.",
    teaser: "The festival campaigns that stood out.", author: "robert", date: "2026-11-08", minutes: 5, likes: 214, gradient: ["#134e4a", "#3fb0a0"], featured: true },
  { slug: "choosing-performance-agency-kochi", title: "Choosing a performance agency in Kochi", category: "Marketing",
    excerpt: "What to check before you sign with a performance marketing agency.",
    teaser: "What to check before you sign.", author: "desk", date: "2026-11-07", minutes: 4, likes: 156, gradient: ["#3730a3", "#8b93e0"] },
  { slug: "genai-product-shoots", title: "GenAI product shoots: hype vs results", category: "AI",
    excerpt: "Where AI product imagery helps, and where a camera still wins.",
    teaser: "Where a camera still wins.", author: "desk", date: "2026-11-06", minutes: 4, likes: 177, gradient: ["#4a1d04", "#c0824a"] },
  { slug: "ai-support-managers", title: "91% face AI pressure as brands hire AI support managers", category: "AI",
    excerpt: "Why support teams are adding people to run their AI tools.",
    teaser: "Why support teams are adding AI managers.", author: "desk", date: "2026-11-05", minutes: 5, likes: 0, gradient: ["#1a1a2e", "#3563e9"], image: "news-business", homeLead: true },
];

export const posts: Post[] = rawPosts.map((p) => ({ ...p, author: authors[p.author] }));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const formatDate = (iso: string, withYear = false) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", ...(withYear && { year: "numeric" }), timeZone: "UTC" }).format(new Date(iso));
