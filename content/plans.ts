// Listing types. No pricing is shown: "Free" listings use details we collected, "Verified" listings are submitted
// by the agency through the form and checked by DLife360.
export const plans = [
  { id: "free", name: "Free", tagline: "Listed from public details", cta: "List your agency", recommended: false,
    features: ["Your profile in the directory", "Show up in service and district filters", "Built from public information, edits on request"] },
  { id: "verified", name: "Verified", tagline: "Submit your details and get verified", cta: "Apply for Verified", recommended: true,
    features: ["Everything in Free", "Details you send us, checked by our team", "Verified badge on your profile", "Priority when we shortlist for brands", "New briefs on WhatsApp"] },
];
