export type LegalDoc = { title: string; updated: string; sections: string[] };

export const privacy: LegalDoc = {
  title: "Privacy policy",
  updated: "17 November 2026",
  sections: ["Information we collect", "How we use your information", "Sharing with agencies and brands", "Cookies and analytics", "How long we keep data", "Your rights", "Contact us"],
};

export const terms: LegalDoc = {
  title: "Terms and conditions",
  updated: "17 November 2026",
  sections: ["About DLife 360", "Using the platform", "Brand briefs and matches", "Agency listings and plans", "Payments and refunds", "Content and intellectual property", "Limitation of liability", "Changes to these terms"],
};
