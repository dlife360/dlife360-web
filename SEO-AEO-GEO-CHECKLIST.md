# SEO, AEO and GEO checklist

SEO = rank in Google. AEO (answer engine optimisation) = be the answer in Google's AI Overviews, featured snippets and voice answers. GEO (generative engine optimisation) = be quoted and cited by ChatGPT, Claude, Perplexity and Gemini. They share one foundation: clear, factual, well-structured pages that machines can read and trust.

Status: **[x] done in code**, **[ ] needs content or an account**.

## A. Technical foundation (SEO)
- [x] One canonical URL per page, titles and descriptions per page (`lib/seo.ts`)
- [x] `sitemap.xml` with every agency, article and CMS page
- [x] `robots.txt`; preview deployments are blocked from indexing
- [x] Open Graph and Twitter cards, generated social images for articles and agencies
- [x] Mobile friendly, `lang="en-IN"`, skip link, headings in order
- [x] **Editable Google title and description on every page and article** (Studio fields "Google title" and "Google description"; the main pages already had them)
- [ ] Add the Google Search Console code (`GOOGLE_SITE_VERIFICATION` in Vercel), submit the sitemap, add Bing Webmaster Tools (also feeds ChatGPT and Copilot search)
- [ ] After launch point the old WordPress addresses to the new ones with 301 redirects, so no ranking is lost. Get the old URL list from Hostinger first
- [ ] Check Core Web Vitals in PageSpeed Insights after launch (aim: LCP under 2.5 s)
- [ ] Alt text on every image and article cover (Studio has the field, fill it in)
- [ ] Write a unique title (under 60 characters) and description (140 to 160) for each page, using the client's SEO audit as the source

## B. Answer engine (AEO)
- [x] FAQ structured data on pages with FAQs (`FAQPage`)
- [x] **FAQ section on articles** (Studio: "Questions and answers (FAQ)"), with matching structured data. The client asked for this on the call
- [x] Structured data: Organization, WebSite, BreadcrumbList, BlogPosting, agency profile
- [ ] Write the missing FAQ answers (about 6 are still "[Answer to come]"; unanswered ones are not published to Google, answered ones are)
- [ ] Each article: start with a 40 to 60 word direct answer under the title, use question-style H2s ("How much does an SEO agency cost in Kerala?"), add 3 to 5 FAQs
- [ ] Add a "last updated" date to articles and refresh the key ones quarterly
- [ ] Target the questions brands type: "best digital marketing agency in Kochi", "how to choose an SEO agency in Kerala", by district and by service (the directory pages already exist for these)

## C. Generative engines (GEO)
- [x] `robots.txt` explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended and CCBot to read the public pages
- [x] `/llms.txt`: a plain summary of what DLife 360 is, the key pages and the newest articles, for AI assistants
- [x] Pages are server rendered, so AI crawlers (which mostly do not run JavaScript) see the full text
- [x] One consistent description of the business everywhere (`content/site.ts`)
- [x] Duplicate agency listings removed (conflicting facts make AI assistants distrust a source)
- [ ] **Facts that can be quoted:** real numbers with a source and date ("252 vetted Kerala agencies as of December 2026"), the matching process in one paragraph, who is behind DLife 360 (team and city). Pages with named authors, dates and concrete figures get cited far more
- [ ] **Author pages:** a short bio with role and LinkedIn for each author (expertise and trust signals)
- [ ] **Be mentioned elsewhere:** AI assistants trust what several independent sources say. LinkedIn company page, Instagram and Facebook (planned), Google Business Profile for Kochi, listings on Clutch/Sortlist/DesignRush/Justdial, guest posts and press mentions that name DLife 360 and link back
- [ ] Use `sameAs` links in the Organization data once the social links are known (add them in `content/site.ts`, the structured data can read them)
- [ ] Re-test monthly: ask ChatGPT, Perplexity, Gemini and Google "best marketing agencies in Kerala" and "how do I find a vetted agency in Kochi", note whether DLife 360 appears, and which source they cite

## D. Local SEO (Kerala)
- [ ] Google Business Profile for the Kochi office, with the same name, address and phone as the site (`content/site.ts`) everywhere
- [ ] District pages for the 14 districts with real, useful text (not just a filtered list)
- [ ] Add the WhatsApp number to the footer and contact page once supplied (also used by Google as a contact signal)

## E. Monthly routine
1. Search Console: queries, pages, indexing errors
2. Fix 404s and redirect chains
3. Publish 2 to 4 articles that answer one question each, with FAQs
4. Run the AI re-test in section C and log the results
5. Update dates and numbers on the top pages
