import type { FaqItem } from "@/components/marketing";

// Questions with no answer in the design show "[Answer to come]" and stay out of structured data.
export const brandFaqs: FaqItem[] = [
  { q: "Is DLife 360 free for brands?", a: "Yes. Sharing a brief and receiving your shortlist is free, and you are never obliged to hire either agency." },
  { q: "How do you choose the 2 agencies?", a: "We read your brief and assess vetted agencies against your goals, budget and timeline, then send you the 2 that fit best." },
  { q: "How long does it take?", a: "Sharing your brief takes about 5 minutes. You receive your shortlist of 2 agencies within 5 working days." },
  { q: "What if neither agency fits?" },
  { q: "Can I browse agencies myself?" },
];

export const agencyFaqs: FaqItem[] = [
  { q: "Who can list on DLife 360?", a: "Any registered marketing, design or tech agency based in Kerala, or serving Kerala brands, can apply. We review every application before it goes live." },
  { q: "How long does the review take?", a: "We review every application within 5 working days. We may WhatsApp you if anything needs clarity." },
  { q: "Is listing really free?", a: "Yes. A basic directory listing and profile page is free. To get Verified, you list your agency and we verify it." },
  { q: "What does Verified add?" },
  { q: "How do brand matches work?" },
  { q: "Can I edit my profile later?" },
];
