// Listing types. No pricing is shown: "Free" listings use details we collected, "Verified" listings are submitted
// by the agency through the form and checked by DLife 360.
export const plans = [
  { id: "free", name: "Free", tagline: "Listed from public details", cta: "List your agency", recommended: false,
    features: ["Details gathered by DLife 360 from public sources", "Directory listing and profile page", "Appear in category and district filters"] },
  { id: "verified", name: "Verified", tagline: "Submit your details and get verified", cta: "Apply for Verified", recommended: true,
    features: ["You submit your own details through the form", "DLife 360 reviews registration, work and references", "Verified badge and priority in brand matches"] },
];
