# DLife360 website: rules for any AI agent working here

Read `AGENTS.md` first (this is a newer Next.js than most training data) and take care before touching forms, uploads or accounts: spam protection (Cloudflare Turnstile and rate limits) must stay on, and no secrets go in the repository. The detailed security plan is kept privately by the DLife360 owners.

## How changes are made
- Work on a **branch** and open a **pull request**. Never push to `main`. A person merges; merging deploys to production on Vercel.
- Before finishing: `npx tsc --noEmit` and `npm run build` must pass.
- Keep changes small and say in the pull request what changed and what to check on the preview link.

## Where things live
- **Content people edit** (articles, FAQs, agencies, testimonials, page text, Google titles and descriptions) lives in **Sanity**, not in this repo. Use the Studio. The files in `content/` are only the fallback and the first default text.
- Page code is in `app/` and `components/`. Form rules are in `lib/forms/` and are shared by the browser and the server.
- Site facts (email, city, social links, navigation) are in `content/site.ts`. Social icons show only for links filled in there.

## Never
- Never commit or print secrets: `.env*`, Sanity tokens, Resend or Turnstile keys, the revalidate secret.
- Never store form submissions or personal details in Sanity (its dataset is public to read).
- Never weaken the form protections (Turnstile, rate limit, size and type checks) or the security headers in `next.config.ts`.
- Never delete data in Sanity without a backup export first.
- Do not name real agencies in marketing visuals or examples. Use "Example Agency A/B".

## Consistency of claims (one answer each)
- Shortlist of 2 agencies in **5 working days**. Agencies reply to a proposal request in **2 working days**. Briefs take about **5 minutes**.
- **16** service categories. **4** vetting checks. Agency counts come from the live directory, never typed by hand.
- Listings are **Free** (details we collected) or **Verified** (agency submits details, DLife360 reviews). No prices are shown.
- Say "our team". Do not write "Bangalore and Kerala" for the review team (changed 15 Dec 2026). The rotating headline word list keeps "Best" for now.
- The brand is written **DLife360**, one word, everywhere.
