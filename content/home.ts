import type { MediaKey } from "./media";

export const heroPoints = [
  { icon: "FileText", text: "Share your brief in about 5 minutes" },
  { icon: "Sparkles", text: "Get 2 vetted agencies in 5 working days" },
  { icon: "MailOpen", text: "Free for brands, no obligation to hire" },
] as const;

export const problems: { problem: string; body: string; solution: string; detail: string; art: MediaKey }[] = [
  { problem: "Unclear options", body: "Sifting through hundreds of self-proclaimed top studios without verified work.",
    solution: "Verified directory", detail: "100% authenticated portfolios, real client case studies, and active status tiers.", art: "problem-options" },
  { problem: "Referrals without context", body: "Relying on casual word-of-mouth recommendations that don't fit your budget or category.",
    solution: "Contextual matching", detail: "Algorithmic requirements engine tailored to your exact budget, district, and industry niche.", art: "problem-referrals" },
  { problem: "Hard-to-compare capabilities", body: "Agency pitch decks look identical until you start working together.",
    solution: "Side-by-side comparison", detail: "Clear visibility into team sizes, minimum retainer thresholds, and core service stacks.", art: "problem-compare" },
  { problem: "Wrong fit slows growth", body: "Oversized retainers or undersized capabilities stalling campaigns.",
    solution: "Guaranteed fit & onboarding", detail: "Direct connections to agency leadership with zero middleman markups or wasted time.", art: "problem-fit" },
];

export const processSteps: { title: string; body: string; art: MediaKey }[] = [
  { title: "Submit requirement", body: "Fill out our structured brief with your objectives, target budget and timeline.", art: "process-1" },
  { title: "We assess your brief", body: "Our Bangalore and Kerala team reviews your goals, technical needs and domain nuances.", art: "process-2" },
  { title: "We identify fit", body: "We cross-check current team capacity, verified work and track records across our agency directory.", art: "process-3" },
  { title: "Decision support", body: "We deliver a tailored comparison deck featuring 2 high-fit agency recommendations.", art: "process-4" },
  { title: "Choose with confidence", body: "Meet both teams directly and kick off your partnership with full clarity.", art: "process-5" },
];
