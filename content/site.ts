export const site = {
  name: "DLife 360",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dlife360.com").replace(/\/$/, ""),
  title: "DLife 360: find verified agencies in Kerala",
  description:
    "DLife 360 matches brands with vetted Kerala agencies. Share your brief, compare verified portfolios and choose with confidence.",
  email: "hello@dlife360.com",
  city: "Kochi",
  region: "Kerala",
  country: "India",
  whatsapp: "[+91 number]",
  // Add profile URLs to turn the footer icons into links.
  socials: [
    { name: "LinkedIn", url: "" },
    { name: "Instagram", url: "" },
    { name: "Facebook", url: "" },
    { name: "YouTube", url: "" },
    { name: "X", url: "" },
  ],
};

export const navLinks = [
  { label: "Browse agencies", href: "/agencies" },
  { label: "How it works", href: "/for-brands#how-it-works" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "List agency", href: "/list-your-agency" },
];

export const footerLinks = [
  [
    { label: "Agencies", href: "/agencies" },
    { label: "For brands", href: "/for-brands" },
    { label: "For agencies", href: "/for-agencies" },
    { label: "How it works", href: "/for-brands#how-it-works" },
  ],
  [
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contribute", href: "/contribute" },
    { label: "Contact", href: "/contact" },
  ],
];
