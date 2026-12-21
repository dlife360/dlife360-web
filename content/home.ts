import type { MediaKey } from "./media";

export const heroPoints = [
  { icon: "FileText", text: "Share your brief in about 5 minutes" },
  { icon: "CircleCheck", text: "Get 2 agencies picked for your brief" },
  { icon: "MailOpen", text: "Free for brands, no obligation to hire" },
] as const;

export const problems: { problem: string; body: string; solution: string; detail: string; art: MediaKey }[] = [
  { problem: "Too many options", body: "Hundreds of agencies say they're the best. Few show the work.",
    solution: "Real profiles", detail: "Services, team size, past clients and location, in one place.", art: "problem-options" },
  { problem: "Referrals without context", body: "A friend's agency may be great, just not for your budget or your industry.",
    solution: "Matched to your brief", detail: "We look at your budget, district and industry before we suggest anyone.", art: "problem-referrals" },
  { problem: "Hard to compare", body: "Every pitch deck looks the same until the work starts.",
    solution: "Side by side", detail: "Two agencies, compared on the same points, so the difference is clear.", art: "problem-compare" },
  { problem: "Wrong fit costs months", body: "Too big and you overpay; too small and the work stalls.",
    solution: "Meet the people doing the work", detail: "You talk to both agencies directly, before you commit.", art: "problem-fit" },
];

export const processSteps: { title: string; body: string; art: MediaKey }[] = [
  { title: "Share your brief", body: "Your goal, budget, timeline and location. About 5 minutes.", art: "process-1" },
  { title: "We read it", body: "Someone from our team goes through it and calls you if anything is unclear.", art: "process-2" },
  { title: "We shortlist", body: "We check which agencies do this kind of work, fit your budget and have room to take it on.", art: "process-3" },
  { title: "You get two agencies", body: "A short comparison: who they are, similar work, team and typical budget.", art: "process-4" },
  { title: "You choose", body: "Meet both, ask your questions, hire the one that feels right. Or neither.", art: "process-5" },
];
