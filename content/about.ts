export const without = ["Too many options", "Referrals without context", "Hard to compare", "Wrong fit costs months"];
export const withUs = ["Real profiles", "Matched to your brief", "Side by side", "A shortlist of 2"];

export const stats = [
  { label: "Kerala districts covered", value: "14" },
  { label: "Service categories", value: "16" },
  { label: "Vetting checks on every application", value: "4" },
  { label: "Agency reply to a proposal request", value: "2 working days" },
];

export const checks = [
  "Business and registration check", "Portfolio and case-study review", "Client reference verification", "Service and specialisation fit",
];

export const afterListing = [
  { icon: "Star" as const, title: "Ongoing review and rating monitoring", text: "Profiles stay under review once live", href: "/terms" },
  { icon: "FileText" as const, title: "Platform conduct standards", text: "Every listed agency agrees to them", href: "/terms" },
];

export const principles = [
  { icon: "UserCheck" as const, title: "Trust first", text: "Every agency is vetted. Every match is intentional. Quality over quantity, always." },
  { icon: "MapPin" as const, title: "Rooted in Kerala", text: "We understand the districts, industries and markets. Local depth is our edge." },
  { icon: "Columns2" as const, title: "Two, not twenty", text: "We send you two agencies we would hire ourselves, not a list to wade through." },
  { icon: "TrendingUp" as const, title: "Straight talk on both sides", text: "We tell brands when a budget is too thin for what they want, and tell agencies when a brief isn't right for them." },
  { icon: "Users" as const, title: "Free for brands, fair for agencies", text: "Brands never pay us. Agencies pay only when they win a client through us, so we only do well when the match works." },
];

export const roadmap = [
  { title: "Platform launch", badge: "Live", text: "Curated directory of Kerala agencies opens to brands." },
  { title: "Verified reviews", badge: "Next", text: "Gated client reviews and ratings on every agency profile." },
  { title: "Smart matching", badge: "Planned", text: "Faster shortlists, using what we learn from every brief and every hire." },
  { title: "South India network", badge: "Planned", text: "Agencies in Tamil Nadu and Karnataka, for brands that work across the South." },
];

export type AboutStat = (typeof stats)[number];
export type AboutAfterListing = (typeof afterListing)[number];
export type AboutPrinciple = (typeof principles)[number];
export type AboutRoadmapItem = (typeof roadmap)[number];

/** Headings and intro text on the About page. Used until the About page document in Sanity has its own. */
export const aboutText = {
  seoTitle: "About us: bridging brands and agencies in Kerala",
  seoDescription: "DLife360 is Kerala's matchmaking platform for brands and digital marketing agencies. See how we vet agencies and where we're going.",
  heroTitle: "Bridging brands.",
  heroAccent: "Building agencies.",
  heroLead: "DLife360 helps businesses in Kerala find the right marketing agency, and helps good agencies get found.",
  missingTitle: "Great agencies and ambitious brands kept missing each other",
  missingLead: "Finding an agency in Kerala meant referrals, guesswork and long email chains. We built one place where fit is clear from the start.",
  builtTitle: "Built on years of working with Kerala's agencies and brands",
  builtLead: "We've worked alongside Kerala's agencies and brands for years, and DLife360 is built on that network and trust. What started as introductions between people we knew is now a directory that any brand in the state can use.",
  vetTitle: "How we review agencies",
  vetLead: "Every agency in the directory starts as a Listed profile, built from public information. Agencies that apply to be Verified go through four checks before the badge goes on.",
  principlesTitle: "Principles behind every match",
  principlesLead: "Five ideas guide who we list, how we match, and how we talk to both sides.",
  storyTitle: "Two friends. One frustration.",
  storyBody: "We met in college and have been friends ever since. Both of us went into digital marketing, and both of us are consulting brands and agencies with deep roots across South India. Between us we have over a decade of experience in performance marketing, SEO, e-commerce and product.\n\nOver the years we kept seeing the same pattern. Good businesses hired the wrong agency, and good agencies lost work to whoever pitched loudest. Choosing a marketing partner in Kerala often came down to who you knew, not who was best.\n\nDLife360 started as introductions between people we trusted. Now it's open to any brand in Kerala.",
  reviewsTitle: "What our clients say",
  reviewsLead: "Brands and partners on working with DLife360 and its agency network.",
  roadmapTitle: "Where we are, and where we're going",
  roadmapLead: "The road from a Kerala directory to a South India network.",
};
