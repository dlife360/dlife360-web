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
  whatsapp: "+91 86189 86212",
  whatsappUrl: "https://wa.me/918618986212",
  // A footer icon shows only for a link filled in here.
  socials: [
    { name: "LinkedIn", url: "https://www.linkedin.com/company/dlife360" },
    { name: "Instagram", url: "https://www.instagram.com/dlife360_" },
    { name: "Facebook", url: "https://www.facebook.com/dlife360" },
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
