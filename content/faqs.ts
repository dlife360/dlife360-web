import type { FaqItem } from "@/components/marketing";

// Fallback FAQs, in the same order as Sanity. A question with no answer shows "[Answer to come]" and stays out of structured data.
export const brandFaqs: FaqItem[] = [
  { q: "Is DLife360 free for brands?", a: "Yes. Sharing a brief and receiving your shortlist is free, and you are never obliged to hire either agency." },
  { q: "How do you choose the 2 agencies?", a: "We read your brief and assess vetted agencies against your goals, budget and timeline, then send you the 2 that fit best." },
  { q: "How long does it take?", a: "Sharing your brief takes about 5 minutes. You receive your shortlist of 2 agencies within 5 working days." },
  { q: "What if neither agency fits?", a: "You are never obliged to hire either agency, and there is no cost to you. Tell us what did not fit and we will use that to look for a closer match." },
  { q: "Can I browse agencies myself?", a: "Yes. The agency directory lists every agency on DLife360, and you can filter it by service and district. Listed agencies show details we collected. Verified agencies submitted their own details and our team reviewed them." },
  { q: "Who will contact me?", a: "Someone from our team, usually within one working day, to confirm your brief. Then the two agencies on your shortlist." },
  { q: "How does DLife360 make money?", a: "DLife360 is free for brands. Agencies pay us only when they win a client through DLife360, and no agency can pay to get onto your shortlist." },
];

export const agencyFaqs: FaqItem[] = [
  { q: "Who can list on DLife360?", a: "Any registered marketing, design or tech agency based in Kerala, or serving Kerala brands, can apply. We review every application before it goes live." },
  { q: "How long does the review take?", a: "We review every application within 5 working days. We may WhatsApp you if anything needs clarity." },
  { q: "Is listing really free?", a: "Yes. A directory profile is free. Verified is the next step: apply, pass our four checks, and your profile gets a Verified badge and priority in shortlists." },
  { q: "What does Verified add?", a: "Verified profiles show details you send us, checked by our team, with a Verified badge. Free profiles show information we gathered from public sources." },
  { q: "How do brand matches work?", a: "Brands share a brief with their goals, budget, timeline and category. We read it and send them 2 agencies that fit. If a brand asks for a proposal, you are expected to reply within 2 working days." },
  { q: "Can I edit my profile later?", a: "Yes. Contact us with what you want to change and we will update your listing. Changes to Verified details are reviewed again before they go live." },
  { q: "My agency is already listed. What now?", a: "We built a starter profile from public information so brands can find you. Claim it to correct anything, add your work, or ask us to remove it." },
  { q: "Do you charge per lead?", a: "No. Listing and briefs are free. You pay a fee only when a brand we introduced becomes your client." },
];
