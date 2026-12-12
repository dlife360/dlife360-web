export const without = ["Unclear options", "Referrals without context", "Hard-to-compare capabilities", "Wrong fit slows growth"];
export const withUs = ["Verified agencies by district", "Matched to your brief", "Side-by-side comparison", "A shortlist of 2"];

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
  { icon: "Columns2" as const, title: "[Principle 3]", text: "[Principle copy to come]" },
  { icon: "TrendingUp" as const, title: "[Principle 4]", text: "[Principle copy to come]" },
  { icon: "Users" as const, title: "[Principle 5]", text: "[Principle copy to come]" },
];

export const roadmap = [
  { title: "Platform launch", badge: "Live", text: "Curated directory of Kerala agencies opens to brands." },
  { title: "Verified reviews", badge: "Next", text: "Gated client reviews and ratings on every agency profile." },
  { title: "Smart matching", badge: "Planned", text: "[Milestone copy to come]" },
  { title: "South India network", badge: "Planned", text: "[Milestone copy to come]" },
];

export type AboutStat = (typeof stats)[number];
export type AboutAfterListing = (typeof afterListing)[number];
export type AboutPrinciple = (typeof principles)[number];
export type AboutRoadmapItem = (typeof roadmap)[number];

/** Headings and intro text on the About page. Used until the About page document in Sanity has its own. */
export const aboutText = {
  seoTitle: "About us: bridging brands and agencies in Kerala",
  seoDescription: "DLife 360 is Kerala's matchmaking platform for brands and digital marketing agencies. See how we vet agencies and where we're going.",
  heroTitle: "Bridging brands.",
  heroAccent: "Building agencies.",
  heroLead: "DLife 360 is Kerala's matchmaking platform for brands and digital marketing agencies, built so the right partnership is visible before the first conversation.",
  missingTitle: "Great agencies and ambitious brands kept missing each other",
  missingLead: "Finding an agency in Kerala meant referrals, guesswork and long email chains. We built one place where fit is clear from the start.",
  builtTitle: "Built on years of working with Kerala's agencies and brands",
  builtLead: "We've worked alongside Kerala's agencies and brands for years, and DLife 360 is built on that network and trust. What started as introductions between people we knew is now a directory that any brand in the state can use.",
  vetTitle: "How we vet every agency",
  vetLead: "A listing on DLife 360 is earned. Every application goes through the same review.",
  principlesTitle: "Principles behind every match",
  principlesLead: "Five ideas shape who we list, how we match and how we talk to both sides.",
  reviewsTitle: "What our clients say",
  reviewsLead: "Brands and partners on working with DLife 360 and its agency network.",
  roadmapTitle: "Where we are, and where we're going",
  roadmapLead: "The road from a Kerala directory to a South India network.",
};
