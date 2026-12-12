// Editable text for the main pages. This file is the single list of what an editor can change on each page,
// and the wording used until a page's document in the Studio has its own. It imports nothing, because the
// Studio builds its forms from it too.
type Field = { label: string; value: string; long?: boolean };
const f = (label: string, value: string, long = false): Field => ({ label, value, long });

export const pageCopy = {
  homeCopy: {
    title: "Home page",
    fields: {
      seoTitle: f("Google title", "DLife 360: find verified agencies in Kerala"),
      seoDescription: f("Google description", "DLife 360 matches brands with vetted Kerala agencies. Share your brief, compare verified portfolios and choose with confidence.", true),
      heroLine: f("Headline, first line (the changing word and 'agencies' follow it)", "Discover Kerala's"),
      heroPoint1: f("Hero point 1", "Share your brief in about 5 minutes"),
      heroPoint2: f("Hero point 2", "Get 2 vetted agencies in 5 working days"),
      heroPoint3: f("Hero point 3", "Free for brands, no obligation to hire"),
      vettedTitle: f("Heading: featured agencies", "Listed agencies"),
      problemTitle: f("Heading: the problem", "Hiring an agency shouldn't be a gamble"),
      problemIntro: f("Text: the problem", "Brands and agencies in Kerala keep missing each other. DLife 360 is a system built to match both.", true),
      categoriesTitle: f("Heading: categories", "16 specialized agency categories"),
      categoriesIntro: f("Text: categories", "From growth performance marketing to high-craft visual production, explore partners sorted by core service discipline.", true),
      discoverTitle: f("Heading: ways to find an agency", "How would you like to discover your next agency?"),
      newsTitle: f("Heading: news", "Trending brand news"),
    },
  },
  forBrandsCopy: {
    title: "For brands page",
    fields: {
      seoTitle: f("Google title", "For brands: get a shortlist of Kerala agencies"),
      seoDescription: f("Google description", "Share your brief. We assess vetted agencies across Kerala and send you 2 that fit. Free for brands, with no obligation to hire.", true),
      eyebrow: f("Small label above the headline", "For brands"),
      heroTitle: f("Headline", "Find the right agency in Kerala, shortlisted for you"),
      heroText: f("Introduction", "Share your brief. We assess vetted agencies across Kerala and send you 2 that fit, in 5 working days.", true),
      heroNote: f("Points under the buttons (separate with ' · ')", "Free for brands · No obligation to hire"),
      whyTitle: f("Heading: why brands use us", "Why brands use DLife 360"),
      whyIntro: f("Text: why brands use us", "Skip the cold calls and endless proposals."),
      shortlistTitle: f("Heading: example shortlist", "What a shortlist looks like"),
      shortlistIntro: f("Text: example shortlist", "An example of a brief and the two agencies we would send back."),
      howTitle: f("Heading: how it works", "How it works"),
      categoriesTitle: f("Heading: categories", "Agencies across 16 categories"),
      categoriesIntro: f("Text: categories", "From performance marketing to video production."),
      faqTitle: f("Heading: questions", "Questions brands ask"),
      ctaTitle: f("Closing banner: heading", "Tell us what you need"),
      ctaText: f("Closing banner: text", "Get a shortlist of 2 vetted agencies in 5 working days."),
    },
  },
  forAgenciesCopy: {
    title: "For agencies page",
    fields: {
      seoTitle: f("Google title", "For agencies: list your agency in Kerala"),
      seoDescription: f("Google description", "List your agency on DLife 360 and receive brand briefs that fit your services, budget and district. Free to list.", true),
      eyebrow: f("Small label above the headline", "For agencies"),
      heroTitle: f("Headline", "Get found by brands looking for you in Kerala"),
      heroText: f("Introduction", "DLife 360 matches brands with vetted agencies. List your agency and receive briefs that fit your services, budget and district.", true),
      heroNote: f("Points under the buttons (separate with ' · ')", "Free to list · Reviewed in 5 working days"),
      getTitle: f("Heading: what you get", "What you get"),
      getIntro: f("Text: what you get", "Everything you need to win the right clients, without cold pitching."),
      briefsTitle: f("Heading: sample briefs", "Briefs brands send us"),
      briefsIntro: f("Text: sample briefs", "A sample of the requests agencies on DLife 360 receive. Details are illustrative."),
      plansTitle: f("Heading: listing types", "Free and Verified listings"),
      plansIntro: f("Text: listing types", "Every agency can be listed. Verified agencies submit their own details and are checked by our team."),
      howTitle: f("Heading: getting started", "Getting started is easy"),
      faqTitle: f("Heading: questions", "Questions agencies ask"),
      ctaTitle: f("Closing banner: heading", "Ready to meet brands that fit?"),
      ctaText: f("Closing banner: text", "Apply in about 10 minutes. We review every agency within 5 working days."),
    },
  },
  contactCopy: {
    title: "Contact page",
    fields: {
      seoTitle: f("Google title", "Contact us"),
      seoDescription: f("Google description", "Questions about matches, listings or partnerships? Email DLife 360 in Kochi. We usually reply within one working day.", true),
      eyebrow: f("Small label above the headline", "Contact us"),
      title: f("Headline", "Let's talk"),
      lead: f("Introduction", "Questions about matches, listings or partnerships? We usually reply within one working day.", true),
      hours: f("Opening hours", "Mon to Sat, 9:30 am to 6:30 pm"),
    },
  },
  contributeCopy: {
    title: "Write for us page",
    fields: {
      seoTitle: f("Google title", "Write for DLife 360"),
      seoDescription: f("Google description", "Share a story, case study or lesson with Kerala's brands and agencies. Send your draft and, once approved, we publish it on the DLife 360 blog.", true),
      title: f("Headline", "Write for DLife 360"),
      intro: f("Introduction", "Have a story, case study or lesson that Kerala's brands and agencies would learn from? Send us a draft. Approved posts are published on the DLife 360 blog with your name and company.", true),
      guidelinesTitle: f("Heading: guidelines", "Writing guidelines"),
      g1Title: f("Guideline 1: title", "Pick a useful topic"),
      g1Text: f("Guideline 1: text", "Write about marketing, branding, design, tech or growth for businesses in Kerala. Practical lessons, case studies and clear opinions work best.", true),
      g2Title: f("Guideline 2: title", "Keep it clear"),
      g2Text: f("Guideline 2: text", "Aim for 600 to 1,200 words with a short intro, clear headings and one main idea. Tell us where any images should go.", true),
      g3Title: f("Guideline 3: title", "Make it your own"),
      g3Text: f("Guideline 3: text", "Send original work only. Credit your sources, and make sure you have permission for any data, quotes or images.", true),
      g4Title: f("Guideline 4: title", "We review, then publish"),
      g4Text: f("Guideline 4: text", "We read every draft and reply by email. Approved posts are lightly edited and published with your name and company.", true),
      formTitle: f("Form heading", "Send your write-up"),
      formIntro: f("Form text", "Attach your draft as a PDF, DOC or DOCX (up to 10 MB). We reply by email.", true),
    },
  },
  blogCopy: {
    title: "Blog page",
    fields: {
      seoTitle: f("Google title", "Brand news and marketing insights from Kerala"),
      seoDescription: f("Google description", "What's moving brands, marketing and growth in Kerala right now, from the DLife 360 editorial team.", true),
      title: f("Headline", "Trending brand news"),
      lead: f("Introduction", "What's moving brands, marketing and growth in Kerala right now."),
    },
  },
  agenciesCopy: {
    title: "Agency directory page",
    fields: {
      seoTitle: f("Google title", "Browse verified agencies in Kerala"),
      seoDescription: f("Google description", "Search vetted Kerala agencies by district, service category and tier, then compare their profiles side by side.", true),
    },
  },
  getMatchedCopy: {
    title: "Get matched page",
    fields: {
      seoTitle: f("Google title", "Get matched with Kerala agencies"),
      seoDescription: f("Google description", "Tell us what you need and we'll shortlist 2 agencies that fit your goals, budget and timeline. Free for brands.", true),
    },
  },
  listAgencyCopy: {
    title: "List your agency page",
    fields: {
      seoTitle: f("Google title", "List your agency"),
      seoDescription: f("Google description", "Apply to list your Kerala agency. Approved agencies get a directory profile and matched brand briefs.", true),
    },
  },
} as const satisfies Record<string, { title: string; fields: Record<string, Field> }>;

export type CopyPage = keyof typeof pageCopy;
export type CopyOf<P extends CopyPage> = Record<keyof (typeof pageCopy)[P]["fields"], string>;

export const copyDefaults = <P extends CopyPage>(page: P) =>
  Object.fromEntries(Object.entries(pageCopy[page].fields).map(([key, field]) => [key, field.value])) as CopyOf<P>;
