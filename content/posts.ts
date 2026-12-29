// The four launch articles, written for Kerala businesses hiring and working with agencies.
// Live content comes from Sanity; this file is the fallback if Sanity cannot be reached, and the source for studio/scripts/replace-posts.ts.
// Links in text use [words](/path) and are drawn as links on the article page.
import type { ResolvedMedia } from "@/lib/media";
import type { MediaKey } from "./media";

export const postCategories = ["Marketing"] as const;
export type PostCategory = (typeof postCategories)[number];
/** Filter chips for the blog and the home page: "Latest" plus whichever categories have articles. */
export const postTabsFor = (list: { category: string }[]) => ["Latest", ...new Set(list.map((p) => p.category))];

export const authors = {
  team: { name: "DLife360 team", role: "Editorial team, DLife360", initial: "D" },
} as const;

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "quote"; text: string; by?: string }
  | { type: "testimonial"; quote: string; name: string; role: string; photo?: ResolvedMedia }
  | { type: "image"; gradient: [string, string]; alt: string };

type RawPost = {
  slug: string;
  title: string;
  category: PostCategory;
  excerpt: string;
  teaser: string;
  author: keyof typeof authors;
  date: string; // ISO
  minutes: number;
  likes: number;
  gradient: [string, string];
  image?: MediaKey;
  label?: string;
  homeLead?: boolean;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  faqs?: { q: string; a: string }[];
  intro?: string[];
  sections?: { heading: string; blocks: Block[] }[];
};

/** `photo` is the author's picture from Sanity; without one, the initial is shown. `bio` and `link` are optional and show at the end of their articles. */
export type Author = { name: string; role: string; initial: string; photo?: ResolvedMedia; bio?: string; link?: string };
/** `cover` is a photo uploaded in Sanity. */
export type Post = Omit<RawPost, "author"> & { author: Author; cover?: ResolvedMedia };

const rawPosts: RawPost[] = [
  {
    "slug": "hire-digital-marketing-agency-kerala",
    "title": "How to Hire a Digital Marketing Agency in Kerala (Without the Gamble)",
    "category": "Marketing",
    "excerpt": "Hiring a digital marketing agency in Kerala? Learn how to brief, shortlist and compare agencies, what to check, and the red flags. Get 2 vetted matches free.",
    "teaser": "What to settle, check and ask before you sign with an agency.",
    "author": "team",
    "date": "2027-01-05",
    "minutes": 8,
    "likes": 0,
    "gradient": [
      "#1e1b4b",
      "#7c6cc4"
    ],
    "featured": true,
    "homeLead": true,
    "seoTitle": "Hire a Digital Marketing Agency in Kerala: 2027 Guide",
    "seoDescription": "Hiring a digital marketing agency in Kerala? Learn how to brief, shortlist and compare agencies, what to check, and the red flags. Get 2 vetted matches free.",
    "faqs": [
      {
        "q": "How much does it cost to hire a digital marketing agency in Kerala?",
        "a": "Most Kerala businesses pay somewhere between ₹15,000 and ₹2,00,000 a month in agency fees, depending on services and scale. Ad spend is extra. See our 2027 cost guide for ranges by service."
      },
      {
        "q": "Is it better to hire a freelancer or an agency?",
        "a": "A freelancer can be good value for one channel, such as social media posts. An agency makes more sense when you need several skills together, like ads, content and design, or when you cannot afford work to stop because one person is unavailable."
      },
      {
        "q": "How many agencies should I speak to?",
        "a": "Three is enough. With fewer than three you have nothing to compare, and with more than four you will spend weeks in meetings."
      },
      {
        "q": "How long should my first contract be?",
        "a": "Aim for three to six months with a 30-day notice period. Be careful with twelve-month lock-ins unless the agency has already proven itself with you."
      },
      {
        "q": "Can a Kerala agency handle campaigns in the Gulf?",
        "a": "Many can, especially those working with NRI-focused real estate, education and jewellery brands. Ask for GCC campaign results specifically, as targeting and ad costs there differ from India."
      },
      {
        "q": "Does DLife360 charge brands for matching?",
        "a": "No. Submitting a brief and receiving two agency recommendations is free, and you are under no obligation to hire either."
      }
    ],
    "intro": [
      "To hire the right digital marketing agency in Kerala, write down one goal and one budget before you speak to anyone. Then shortlist three agencies with proof of that exact work, and compare them on the same brief. Most bad hires happen because the brand skipped one of those steps.",
      "This guide covers what to settle before you start, where to find agencies, how to check their work, what to ask, and the warning signs that tell you to walk away."
    ],
    "sections": [
      {
        "heading": "Quick answer",
        "blocks": [
          {
            "type": "p",
            "text": "Start with a written brief: your goal, monthly budget, timeline and the one number you want to move. Shortlist three Kerala agencies that have done similar work for similar businesses. Check their case studies, meet the people who will run your account, and compare proposals line by line before signing."
          }
        ]
      },
      {
        "heading": "What should you decide before contacting an agency?",
        "blocks": [
          {
            "type": "p",
            "text": "Decide on your goal, your budget and your timeline. If you skip this, every agency will pitch the service it sells best, and you will end up comparing an SEO plan with a social media plan with a website rebuild."
          },
          {
            "type": "p",
            "text": "Be specific about the goal. \"More visibility\" gives an agency nothing to work towards. \"40 qualified enquiries a month for our Kakkanad clinic\" or \"₹6 lakh a month in online sales by June\" does."
          },
          {
            "type": "p",
            "text": "Split your budget into two numbers: the agency's fee, and what you will spend on ads, shoots and tools. Many first-time buyers quote one figure and assume it covers both. It rarely does. Our cost guide explains what usually sits on each side."
          },
          {
            "type": "p",
            "text": "Finally, say how long you will give it. Paid ads can bring leads within weeks. SEO usually takes several months to show up in your enquiries. If you need results this quarter, tell the agency so it does not sell you a long-term plan."
          }
        ]
      },
      {
        "heading": "Where do Kerala businesses find good agencies?",
        "blocks": [
          {
            "type": "p",
            "text": "Most Kerala businesses find agencies through referrals, Google searches and Instagram. All three work, but each has a gap."
          },
          {
            "type": "p",
            "text": "A referral tells you the agency was good for someone else. It does not tell you whether that client sold jewellery in Thrissur or ran a SaaS company in Technopark, and those need very different skills. A Google search shows you who is good at their own SEO, which is not always the same as who will be good at yours. Instagram mostly shows you design."
          },
          {
            "type": "p",
            "text": "A verified directory fills the gaps by letting you filter on what matters: district, service, minimum budget and team size. On DLife360 you can [browse over 245 listed agencies](/agencies) across Kerala's 14 districts and 16 service categories. Or you can [submit a brief and get two agencies matched to it within five working days, free](/get-matched)."
          }
        ]
      },
      {
        "heading": "Should you pick a local Kerala agency or one from Bengaluru or Dubai?",
        "blocks": [
          {
            "type": "p",
            "text": "Pick a local agency when your customers are in Kerala, or when Malayalam content and on-ground shoots matter. Look further afield only when you need a skill no local team has proven."
          },
          {
            "type": "p",
            "text": "A Kochi or Kozhikode team will already know when Onam and Vishu buying starts, how people search in Manglish, and which local media are worth paying for. It can turn a shoot around in a day. For a hospital, a showroom chain or a real estate developer, that context is worth a lot."
          },
          {
            "type": "p",
            "text": "The picture changes if you sell nationally or overseas. A D2C spice brand shipping across India, or a builder selling to Malayalis in the Gulf, may need an agency that has run campaigns at that scale. Plenty of Kerala agencies have. Ask to see the campaign results, not just the client logo."
          }
        ]
      },
      {
        "heading": "How do you check an agency's work is real?",
        "blocks": [
          {
            "type": "p",
            "text": "Ask for two case studies that match your business, and the contact details of one client you can call. A real case study names the problem, what the agency did, and a measurable result over a stated period."
          },
          {
            "type": "p",
            "text": "Watch for portfolios that are all design and no numbers. Watch for results with no time frame, such as \"300% growth\". Over a month? Over three years? From what starting point? Check that the work is still live. Visit the website they say they built and search for the keywords they say they ranked."
          },
          {
            "type": "p",
            "text": "If you call the client, ask three things. Did the same people stay on the account? Were reports honest when results dipped? Would you hire them again? That last answer is usually the most revealing."
          },
          {
            "type": "p",
            "text": "Every agency profile on DLife360 has its portfolio checked before it shows as verified. Even so, call one of their clients yourself."
          }
        ]
      },
      {
        "heading": "What should you ask in the first meeting?",
        "blocks": [
          {
            "type": "p",
            "text": "Ask who will actually work on your account, how they will measure success, and what happens if the numbers do not move. The answers tell you more than the pitch deck."
          },
          {
            "type": "p",
            "text": "Take this short list into the meeting:"
          },
          {
            "type": "list",
            "items": [
              "☐ Who runs the account day to day, and how many other clients do they handle?",
              "☐ Which three numbers will you report every month?",
              "☐ Who owns the ad accounts, Google Analytics, the website and the creative files?",
              "☐ What can we expect in month one, month three and month six?",
              "☐ What is the notice period, and what do we get back if we leave?"
            ]
          },
          {
            "type": "p",
            "text": "The ownership question matters most. Your ad accounts and analytics should sit under your business, with the agency added as a user. If an agency builds everything in its own accounts, leaving later becomes painful. We will publish a longer list of 12 questions later this month."
          }
        ]
      },
      {
        "heading": "How do you compare two proposals fairly?",
        "blocks": [
          {
            "type": "p",
            "text": "Lay them side by side against your own brief, not against each other. Then score each one on fit, proof, people and price."
          },
          {
            "type": "table",
            "head": [
              "Check",
              "What to look for",
              "Weight"
            ],
            "rows": [
              [
                "Fit to brief",
                "Does the plan target your stated goal, or something easier?",
                "High"
              ],
              [
                "Proof",
                "Results for a similar business, with numbers and dates",
                "High"
              ],
              [
                "People",
                "Named team members, their experience, their client load",
                "Medium"
              ],
              [
                "Deliverables",
                "Exactly what you get each month, in units (posts, campaigns, pages)",
                "Medium"
              ],
              [
                "Reporting",
                "Which numbers, how often, in what format",
                "Medium"
              ],
              [
                "Price",
                "Fee, expected ad spend, extras such as shoots and tools",
                "Medium"
              ],
              [
                "Exit terms",
                "Notice period, handover, who owns what",
                "Low until you need it"
              ]
            ]
          },
          {
            "type": "p",
            "text": "A cheaper proposal that delivers half the work is not cheaper. Turn every proposal into a cost per deliverable before you decide."
          }
        ]
      },
      {
        "heading": "What are the red flags?",
        "blocks": [
          {
            "type": "p",
            "text": "Walk away from guaranteed rankings, very low prices with no clear scope, and contracts that lock you in for a year before you have seen any results."
          },
          {
            "type": "p",
            "text": "Nobody can guarantee a first-page Google ranking, and anyone who promises one is either lying or using methods that will hurt your site later. Be just as wary of a ₹5,000-a-month \"full digital marketing\" package. Either the scope is tiny or the work is outsourced to someone you will never meet."
          },
          {
            "type": "p",
            "text": "Other warning signs:"
          },
          {
            "type": "list",
            "items": [
              "They cannot name the person who will run your account.",
              "They talk about followers and impressions, but never enquiries or sales.",
              "They want to run ads from their own accounts, not yours.",
              "Their own website or Instagram has not been updated in months."
            ]
          }
        ]
      },
      {
        "heading": "What happens after you sign?",
        "blocks": [
          {
            "type": "p",
            "text": "The first 30 days set the tone. Expect an onboarding call, access requests, a tracking check and a written 90-day plan."
          },
          {
            "type": "p",
            "text": "A good agency starts by making sure it can measure results, before it spends your money. That means conversion tracking on the website, call tracking if phone enquiries matter, and a clean Google Business Profile. Ask to see the plan in writing and agree a monthly review date."
          },
          {
            "type": "p",
            "text": "Give it a fair run. Three months is a reasonable first checkpoint for paid campaigns, and six for SEO. If you are not sure which of the two to fund first, read performance marketing vs SEO."
          }
        ]
      },
      {
        "heading": "Next steps",
        "blocks": [
          {
            "type": "p",
            "text": "Write your brief, then choose how you want to search. You can [browse Kerala agencies yourself](/agencies) and filter by district, service and budget. Or [get matched](/get-matched): share your brief in about five minutes and receive two vetted agencies within five working days. [See how matching works.](/for-brands#how-it-works)"
          },
          {
            "type": "p",
            "text": "Related reading: What a digital marketing agency costs in Kerala · Performance marketing vs SEO"
          }
        ]
      }
    ]
  },
  {
    "slug": "digital-marketing-agency-cost-kerala",
    "title": "How Much Does a Digital Marketing Agency Cost in Kerala? 2027 Price Guide",
    "category": "Marketing",
    "excerpt": "Digital marketing agency cost in Kerala for 2027: monthly ranges for SEO, ads, social and full-service retainers, plus what moves the price. Compare agencies.",
    "teaser": "Monthly price ranges by service, and what moves a quote.",
    "author": "team",
    "date": "2027-01-07",
    "minutes": 7,
    "likes": 0,
    "gradient": [
      "#3730a3",
      "#8b93e0"
    ],
    "featured": true,
    "homeLead": false,
    "seoTitle": "Digital Marketing Agency Cost in Kerala: 2027 Prices",
    "seoDescription": "Digital marketing agency cost in Kerala for 2027: monthly ranges for SEO, ads, social and full-service retainers, plus what moves the price. Compare agencies.",
    "faqs": [
      {
        "q": "What is the minimum budget for digital marketing in Kerala?",
        "a": "Around ₹15,000 a month gets you one service done properly, such as local SEO or social media. Add ad spend if you want quicker enquiries."
      },
      {
        "q": "Are Kerala agencies cheaper than Bengaluru or Dubai agencies?",
        "a": "Generally yes, because salaries and office costs are lower. The gap narrows for specialist work such as large ecommerce ad accounts."
      },
      {
        "q": "Do agencies charge GST?",
        "a": "Yes. Registered agencies add 18% GST to their fees. Check whether a quote includes it."
      },
      {
        "q": "Is ₹10,000 a month enough for digital marketing?",
        "a": "It can cover one narrow task, such as a set number of social posts. It will not cover strategy, ads management and content together."
      },
      {
        "q": "How long should I commit before judging results?",
        "a": "Give paid ads about three months and SEO about six months before deciding. Ask for a clear month-by-month plan so you can track progress along the way."
      },
      {
        "q": "Can I see agency budgets before I contact them?",
        "a": "Yes. Agency profiles on DLife360 show minimum budgets upfront, so you can rule out agencies that do not fit before your first call."
      }
    ],
    "intro": [
      "A digital marketing agency in Kerala usually costs ₹15,000 to ₹30,000 a month for a single service such as local SEO or social media. A full-service retainer covering SEO, ads and content runs from about ₹50,000 to ₹2,00,000 a month. Ad spend is paid on top.",
      "Below you will find ranges by service, what pushes a quote up or down, three sample budgets for real types of Kerala business, and a way to check whether a quote is fair."
    ],
    "sections": [
      {
        "heading": "Quick answer",
        "blocks": [
          {
            "type": "p",
            "text": "Expect roughly ₹15,000–₹30,000 a month for one channel, ₹30,000–₹70,000 for two or three, and ₹50,000–₹2,00,000 for full-service work. Ad spend, video shoots and paid tools are extra. Price depends on competition in your category, the number of channels, and how senior the team is."
          }
        ]
      },
      {
        "heading": "What does each service cost in Kerala?",
        "blocks": [
          {
            "type": "p",
            "text": "Monthly fees for a single service in Kerala mostly fall between ₹10,000 and ₹1,20,000. Where you land depends on how competitive your category is and how much work the agency does each month."
          },
          {
            "type": "table",
            "head": [
              "Service",
              "Typical monthly fee (₹)",
              "What the lower end usually covers",
              "What the upper end usually covers"
            ],
            "rows": [
              [
                "Local SEO (one location)",
                "15,000–30,000",
                "Google Business Profile, on-page fixes, a few target keywords",
                "Several locations, regular content, local link building"
              ],
              [
                "SEO for competitive categories",
                "70,000–1,20,000+",
                "n/a",
                "Real estate, hospital chains, ecommerce, statewide keywords"
              ],
              [
                "Social media management",
                "10,000–40,000",
                "8–12 posts a month on one or two platforms",
                "Reels, Malayalam and English copy, community replies"
              ],
              [
                "Google and Meta ads management",
                "20,000–1,00,000",
                "One platform, a few campaigns",
                "Several platforms, landing pages, weekly optimisation"
              ],
              [
                "Two to three channels together",
                "25,000–60,000",
                "Social plus basic SEO or a small ads account",
                "Social, blogs and Google Ads with modest spend"
              ],
              [
                "Full-service retainer",
                "50,000–2,00,000",
                "SEO, ads, content and monthly reporting",
                "Dedicated team, creative production, conversion tracking, weekly reviews"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Ranges are drawn from published Kerala and Indian agency pricing for 2026 (see Sources). Treat them as a starting point for comparing quotes, not a rate card."
          }
        ]
      },
      {
        "heading": "Why is ad spend separate from the agency fee?",
        "blocks": [
          {
            "type": "p",
            "text": "The agency fee pays for people's time. Ad spend goes straight to Google, Meta or YouTube to show your ads. Keeping them apart lets you see exactly what each one costs."
          },
          {
            "type": "p",
            "text": "Some agencies charge a flat management fee. Others take a percentage of ad spend, commonly 10–15%, usually with a minimum fee. A percentage model can work well, but it rewards the agency for spending more of your money. If you choose it, agree a spend cap and a target cost per lead."
          },
          {
            "type": "p",
            "text": "Make sure ads are billed to your own card or account. That way you always see what was actually spent."
          }
        ]
      },
      {
        "heading": "What makes one agency charge more than another?",
        "blocks": [
          {
            "type": "p",
            "text": "Competition in your category, how many channels you need, and who does the work. A dental clinic in Palakkad and a builder selling Kochi flats to NRIs can hire the same agency and get quotes that differ several times over."
          },
          {
            "type": "p",
            "text": "The main price drivers:"
          },
          {
            "type": "list",
            "items": [
              "Category competition. Ranking for \"dentist in Kakkanad\" takes far less work than ranking for \"flats in Kochi\".",
              "Geography. One town is cheaper than all of Kerala, which is cheaper than India or the GCC.",
              "Language. Good Malayalam copywriting and bilingual content take more hours than English alone.",
              "Production. Reels and video shoots add crew, location and editing costs.",
              "Team seniority. A strategist with ten years' experience costs more than a junior executive, and usually wastes less of your ad money.",
              "Reporting depth. A monthly PDF is cheap. Call tracking, CRM connections and dashboards take setup time."
            ]
          }
        ]
      },
      {
        "heading": "What should a small Kerala business budget?",
        "blocks": [
          {
            "type": "p",
            "text": "For most small businesses, ₹25,000 to ₹60,000 a month in total, split between the agency fee and ad spend, is enough to test properly. Below about ₹20,000 all-in, it is hard to buy enough ads or content to learn anything."
          },
          {
            "type": "p",
            "text": "Here are three illustrative budgets. They are examples to help you plan, not quotes."
          },
          {
            "type": "table",
            "head": [
              "Business",
              "Agency fee (₹/month)",
              "Ad spend (₹/month)",
              "Total (₹/month)",
              "What it buys"
            ],
            "rows": [
              [
                "Dental clinic, one branch in Kochi",
                "20,000",
                "15,000",
                "35,000",
                "Local SEO, Google Business Profile, Google search ads for treatments"
              ],
              [
                "Jewellery showroom in Thrissur, festive push",
                "45,000",
                "60,000",
                "1,05,000",
                "Meta and YouTube ads around Onam, Vishu and weddings, Reels, showroom visit tracking"
              ],
              [
                "D2C spice brand selling across India",
                "75,000",
                "1,50,000",
                "2,25,000",
                "Meta and Google Shopping ads, SEO for product pages, email flows"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Notice that the jewellery and D2C examples spend more on ads than on the agency. That is normal for brands that sell directly. Service businesses that rely on local search can usually keep ad spend lower."
          }
        ]
      },
      {
        "heading": "Retainer, project or performance fee: which is normal?",
        "blocks": [
          {
            "type": "p",
            "text": "Monthly retainers are the most common arrangement for ongoing work such as SEO, social media and ads. One-off projects suit fixed jobs like a website build, an audit or a brand film."
          },
          {
            "type": "p",
            "text": "Pure performance pricing, where you pay only per lead or per sale, is rare and needs care. The agency will want control of your landing pages and tracking. It will also chase the cheapest leads, which are not always the best ones. A hybrid works better for most businesses: a lower base fee plus a bonus tied to an agreed target."
          },
          {
            "type": "p",
            "text": "We will cover retainer vs project pricing in more detail in March."
          }
        ]
      },
      {
        "heading": "How do you tell if a quote is fair?",
        "blocks": [
          {
            "type": "p",
            "text": "Turn the quote into a list of monthly deliverables and a named team. Then compare the cost per deliverable across two or three agencies."
          },
          {
            "type": "p",
            "text": "Use this checklist on every quote:"
          },
          {
            "type": "list",
            "items": [
              "☐ Is every deliverable written in units: posts, ad campaigns, blogs, pages?",
              "☐ Is ad spend shown separately, with who pays the platform?",
              "☐ Are shoots, stock images and paid tools included or extra?",
              "☐ Who works on the account, and at what level?",
              "☐ What is reported each month, and is there a review call?",
              "☐ What is the minimum term and the notice period?"
            ]
          },
          {
            "type": "p",
            "text": "If one quote is half the price of the others, find out what is missing. Usually it is senior time, original content, or reporting."
          }
        ]
      },
      {
        "heading": "What costs do people forget?",
        "blocks": [
          {
            "type": "p",
            "text": "The ones people forget most are video production, paid tools, website fixes and the time their own team spends on approvals."
          },
          {
            "type": "p",
            "text": "A campaign often shows up a slow website or broken contact forms that need fixing before ads can work. Tools such as a scheduling app, an SEO tool or a call-tracking number may be billed to you. And someone on your side has to approve posts, reply to leads and share photos. Agree who does what before the first invoice arrives."
          }
        ]
      },
      {
        "heading": "Next steps",
        "blocks": [
          {
            "type": "p",
            "text": "Set your total monthly budget, split it into agency fee and ad spend, then compare agencies that work at that level. [Browse Kerala agencies by budget](/agencies), or [get matched with two agencies that fit your brief and budget, free](/get-matched)."
          },
          {
            "type": "p",
            "text": "Related reading: [How to hire a digital marketing agency in Kerala](/blog/hire-digital-marketing-agency-kerala) · Performance marketing vs SEO: which to fund first"
          }
        ]
      },
      {
        "heading": "Sources",
        "blocks": [
          {
            "type": "p",
            "text": "These pages, opened on 12 December 2026, informed the ranges and timelines above."
          },
          {
            "type": "list",
            "items": [
              "[SEO services Kerala cost, Riolabz](https://www.riolabz.com/blogs/seo-services-kerala-cost): Kerala SEO tiers (₹15,000–₹1,20,000+ a month) and 3–9 month timelines",
              "[Digital marketing in Trivandrum and Kerala, Turquoic](https://www.turquoic.com/services/digital-marketing): retainers from ₹25,000; full-service ₹50,000–₹2,00,000 a month",
              "[Digital marketing packages in India, upGrowth](https://upgrowth.in/digital-marketing-packages-in-india-what-is-included/): package tiers from ₹10,000 to ₹2,50,000+ a month; 70:20:10 budget split",
              "[Digital marketing pricing, upGrowth](https://www.upgrowth.in/digital-marketing-pricing-how-much-does-it-cost/): paid media management ₹20,000–₹1,00,000; social ₹15,000–₹30,000",
              "[Digital marketing pricing 2026, Hostinger](https://www.hostinger.com/in/tutorials/digital-marketing-pricing/): PPC management often 10–15% of ad spend"
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "performance-marketing-vs-seo",
    "title": "Performance Marketing vs SEO: Which Should a Kerala Business Fund First?",
    "category": "Marketing",
    "excerpt": "Performance marketing vs SEO for Kerala businesses: costs, timelines and a simple decision table by business type. Find the right agency for your mix.",
    "teaser": "Which to fund first, with a decision table by business type.",
    "author": "team",
    "date": "2027-01-12",
    "minutes": 7,
    "likes": 0,
    "gradient": [
      "#134e4a",
      "#3fb0a0"
    ],
    "featured": false,
    "homeLead": false,
    "seoTitle": "Performance Marketing vs SEO: Which Should You Fund First?",
    "seoDescription": "Performance marketing vs SEO for Kerala businesses: costs, timelines and a simple decision table by business type. Find the right agency for your mix.",
    "faqs": [
      {
        "q": "Is SEO better than Google Ads for a small business?",
        "a": "Neither is better on its own terms. Ads suit you if you need leads quickly. SEO suits you if customers search for your service and you can wait a few months. Many small businesses start with ads and build SEO alongside."
      },
      {
        "q": "Does running Google Ads help my SEO rankings?",
        "a": "No. Ads do not directly improve organic rankings. They can show you which keywords bring customers, which helps you decide what to target with SEO."
      },
      {
        "q": "How long does SEO take to work in Kerala?",
        "a": "Usually three to four months for early ranking gains and six to nine months for steady leads. Competitive categories such as real estate take longer."
      },
      {
        "q": "What is a good monthly budget for Google Ads in Kerala?",
        "a": "For a local service business, ₹15,000 to ₹30,000 a month in ad spend is enough to test and learn, plus the agency's management fee."
      },
      {
        "q": "Should one agency handle both SEO and ads?",
        "a": "It helps, because one team can use ad data to guide SEO and the reports line up. If you do use two agencies, make sure they share data and agree on how leads are counted."
      }
    ],
    "intro": [
      "In the performance marketing vs SEO choice, fund performance marketing first if you need enquiries this quarter. Fund SEO first if your customers search before they buy and you can wait six months. Most Kerala businesses end up doing both, but in a deliberate order rather than splitting the budget evenly from day one.",
      "This post compares the two on cost, speed and risk, then gives a decision table for common types of Kerala business."
    ],
    "sections": [
      {
        "heading": "Quick answer",
        "blocks": [
          {
            "type": "p",
            "text": "Performance marketing (paid Google and Meta ads) brings leads within weeks, but they stop when you stop paying. SEO takes three to six months to show up in enquiries, then keeps working at a lower cost per lead. Start with ads if you need cash flow now. Start with SEO if you are building for the long term."
          }
        ]
      },
      {
        "heading": "What is the difference between performance marketing and SEO?",
        "blocks": [
          {
            "type": "p",
            "text": "Performance marketing means paying for ads and measuring each one by the leads or sales it brings. SEO means earning free visits from Google by making your website the best answer to what people search."
          },
          {
            "type": "p",
            "text": "With performance marketing, you rent attention. You pay Google or Meta for every click or every thousand views, and you can switch it on or off at any time. With SEO, you own the asset. Pages that rank keep bringing visitors without a per-click charge, but they take months to build and you cannot switch them on overnight."
          }
        ]
      },
      {
        "heading": "How quickly does each one bring results?",
        "blocks": [
          {
            "type": "p",
            "text": "Ads can bring leads in the first two weeks. SEO usually shows early ranking gains in three to four months, with leads becoming steady somewhere between six and nine months."
          },
          {
            "type": "p",
            "text": "Ads are not instant either. The first few weeks are a learning phase while the platform works out who responds, so expect cost per lead to fall over the first month or two. With SEO, the first months go on fixing the website, mapping keywords and publishing pages. Rankings move before enquiries do."
          },
          {
            "type": "table",
            "head": [
              "",
              "Performance marketing",
              "SEO"
            ],
            "rows": [
              [
                "First leads",
                "1–2 weeks",
                "3–6 months"
              ],
              [
                "Steady results",
                "1–3 months",
                "6–9 months"
              ],
              [
                "What happens when you stop",
                "Leads stop within days",
                "Rankings fade slowly over months"
              ],
              [
                "Main cost",
                "Ad spend plus management fee",
                "Agency fee and content"
              ],
              [
                "Biggest risk",
                "Rising ad costs, wasted spend on poor targeting",
                "Slow start, algorithm updates"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Which is cheaper in the long run?",
        "blocks": [
          {
            "type": "p",
            "text": "SEO usually wins on cost per lead after the first year, because you are not paying for each visit. Ads win on cost per lead in the first few months, because SEO has produced little by then."
          },
          {
            "type": "p",
            "text": "Think of it as a crossover. In month two, a Kochi clinic might pay ₹300 a lead from Google Ads and get almost nothing from SEO. By month twelve, the SEO pages might be bringing in leads for a fraction of that, while ads cost the same or more. Those figures are illustrative, but the shape holds for most local service businesses. [See our cost guide](/blog/digital-marketing-agency-cost-kerala) for typical fees on each side."
          },
          {
            "type": "p",
            "text": "The crossover comes sooner in quiet categories and later in crowded ones. Ranking for flats in Kochi takes much longer than ranking for a physiotherapist in Kottayam."
          }
        ]
      },
      {
        "heading": "Which suits your type of business?",
        "blocks": [
          {
            "type": "p",
            "text": "It depends on two things: how long your customers take to decide, and whether they search for what you sell. Here is how that plays out for common Kerala businesses."
          },
          {
            "type": "table",
            "head": [
              "Business",
              "Start with",
              "Why",
              "Add next"
            ],
            "rows": [
              [
                "New clinic or dental practice",
                "Google search ads plus local SEO",
                "Patients search \"near me\", and ads fill the diary while the Google Business Profile builds reviews",
                "Treatment pages for SEO"
              ],
              [
                "Jewellery or textile showroom",
                "Meta and YouTube ads",
                "Buying peaks around Onam, Vishu and weddings, and people buy on visuals more than search",
                "Local SEO for showroom visits"
              ],
              [
                "D2C or ecommerce brand",
                "Meta and Google Shopping ads",
                "You need sales data quickly to learn which products and audiences work",
                "SEO for category and product pages"
              ],
              [
                "Real estate developer",
                "Google and Meta ads, including GCC targeting",
                "Long decision cycles need constant lead flow, and NRI buyers are reached mainly through paid ads",
                "SEO for location and project pages"
              ],
              [
                "IT or B2B services in Technopark or Infopark",
                "SEO and LinkedIn content",
                "Buyers research for weeks and compare vendors",
                "LinkedIn ads for specific accounts"
              ],
              [
                "Homestay or resort",
                "Google Business Profile, SEO and booking-site listings",
                "Travellers search by place and read reviews",
                "Meta ads before peak season"
              ],
              [
                "Coaching or education centre",
                "Meta ads during admissions",
                "Demand is seasonal and parents respond to offers and reviews",
                "SEO for course and location pages"
              ]
            ]
          },
          {
            "type": "p",
            "text": "No table can replace a look at your own numbers. If you already have a website, check Google Search Console. It shows whether people already find you for useful searches."
          }
        ]
      },
      {
        "heading": "Can you run both on a small budget?",
        "blocks": [
          {
            "type": "p",
            "text": "Yes, if you give each one a clear job. A common split for a small business is about 70% to whichever channel brings revenue now and 30% to the slower one."
          },
          {
            "type": "p",
            "text": "On ₹40,000 a month all-in, that might mean ₹28,000 on Google Ads (spend plus management) and ₹12,000 on local SEO basics: the Google Business Profile, service pages and reviews. Move the ratio as SEO starts producing leads. Do not split it evenly from day one. Half the money spread across two channels often means neither gets enough to work."
          }
        ]
      },
      {
        "heading": "How does AI search change the decision?",
        "blocks": [
          {
            "type": "p",
            "text": "It makes SEO groundwork more valuable, not less. Tools like Google's AI Overviews and ChatGPT draw their answers from websites with clear, well-structured pages that other sites trust."
          },
          {
            "type": "p",
            "text": "In practice this means service pages that answer real questions directly, accurate business details across the web, and genuine reviews. That is the same work good local SEO already involves. Ads still show alongside AI answers, so paid search does not disappear. But a business with no useful content gives AI tools nothing to quote."
          }
        ]
      },
      {
        "heading": "How do you know when to shift budget?",
        "blocks": [
          {
            "type": "p",
            "text": "Look at cost per lead from each channel every month, not clicks or rankings. When SEO leads cost less than ad leads and the volume holds for two or three months, move some ad budget across."
          },
          {
            "type": "p",
            "text": "Keep an eye on three numbers:"
          },
          {
            "type": "list",
            "items": [
              "☐ Cost per qualified lead, by channel",
              "☐ Share of leads coming from organic search",
              "☐ Lead-to-customer rate, by channel"
            ]
          },
          {
            "type": "p",
            "text": "The third number catches a common trap. Cheap leads that never convert are not cheap. Ask your agency to report on customers, not just enquiries, even if that means your sales team has to tag leads in a simple spreadsheet."
          }
        ]
      },
      {
        "heading": "Next steps",
        "blocks": [
          {
            "type": "p",
            "text": "Work out which channel matches your sales cycle, then find an agency that has done it for businesses like yours. Browse Kerala agencies in the [SEO](/agencies?category=seo) and [Performance marketing](/agencies?category=performance-marketing) categories, or [get matched with two agencies that fit your goal and budget](/get-matched)."
          },
          {
            "type": "p",
            "text": "Related reading: [How to hire a digital marketing agency in Kerala](/blog/hire-digital-marketing-agency-kerala) · [What a digital marketing agency costs in Kerala](/blog/digital-marketing-agency-cost-kerala)"
          }
        ]
      },
      {
        "heading": "Sources",
        "blocks": [
          {
            "type": "p",
            "text": "These pages, opened on 12 December 2026, informed the ranges and timelines above."
          },
          {
            "type": "list",
            "items": [
              "[SEO services Kerala cost, Riolabz](https://www.riolabz.com/blogs/seo-services-kerala-cost): Kerala SEO tiers (₹15,000–₹1,20,000+ a month) and 3–9 month timelines"
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "how-to-get-agency-clients",
    "title": "How to Get Clients for Your Digital Marketing Agency: Fix These 7 Profile Gaps",
    "category": "Marketing",
    "excerpt": "How to get clients for your digital marketing agency: the 7 profile gaps that make brands skip you, and how to fix each. List your agency on DLife360.",
    "teaser": "Seven profile gaps that make brands skip an agency.",
    "author": "team",
    "date": "2027-01-14",
    "minutes": 6,
    "likes": 0,
    "gradient": [
      "#4a1d04",
      "#c0824a"
    ],
    "featured": false,
    "homeLead": false,
    "seoTitle": "How to Get Clients for Your Agency: 7 Profile Gaps",
    "seoDescription": "How to get clients for your digital marketing agency: the 7 profile gaps that make brands skip you, and how to fix each. List your agency on DLife360.",
    "faqs": [
      {
        "q": "What is the best way for a new agency to get its first clients?",
        "a": "Start with a narrow specialism and two or three strong case studies, even if they come from a small or discounted project. Then list on directories where brands are actively looking, and ask every happy client for a referral."
      },
      {
        "q": "Should agencies show their prices publicly?",
        "a": "Show at least a minimum budget. It filters out poor-fit leads and builds trust with the brands that remain. A full rate card is optional."
      },
      {
        "q": "How many case studies does an agency profile need?",
        "a": "Three good ones beat ten thin ones. Aim for one per main service, each with a clear number and time frame."
      },
      {
        "q": "Do directory listings actually bring agency clients?",
        "a": "They work best when the directory checks agencies and brands use it with a real brief and budget. A verified profile also gives you something credible to link to from proposals."
      },
      {
        "q": "How does an agency get verified on DLife360?",
        "a": "Submit your listing with your portfolio and case studies. The team checks that the work is real before the profile shows as verified."
      }
    ],
    "intro": [
      "The fastest way to get clients for your digital marketing agency is to make your profile easy to shortlist. Brands drop most agencies within a minute, before any call, because the profile leaves basic questions unanswered: what you specialise in, what you charge, and whether your results are real.",
      "This post covers the seven gaps brands notice most, how to fix each one, and a one-minute check you can run on your own profile today."
    ],
    "sections": [
      {
        "heading": "Quick answer",
        "blocks": [
          {
            "type": "p",
            "text": "Brands shortlist agencies that show a clear specialism, a minimum budget, named team members and case studies with real numbers. Fix those first. Then respond to briefs within a working day, keep your portfolio current, and show proof from the sectors and districts you want to win."
          }
        ]
      },
      {
        "heading": "How do brands shortlist agencies?",
        "blocks": [
          {
            "type": "p",
            "text": "They skim, then rule agencies out. A marketing manager with a brief and a budget will look at ten or fifteen profiles and keep three. Few agencies lose a brief in the pitch. Far more lose it before anyone picks up the phone."
          },
          {
            "type": "p",
            "text": "The questions in their head are simple. Have you done this before for a business like mine? Can I afford you? Is this real? Who will I actually work with? If your profile does not answer them, a competitor's will. [Our hiring guide for brands](/blog/hire-digital-marketing-agency-kerala) shows exactly what they are told to check."
          }
        ]
      },
      {
        "heading": "Gap 1: Do your case studies have numbers?",
        "blocks": [
          {
            "type": "p",
            "text": "If your case studies are only pictures of creatives, add the result. A brand wants to see the problem, what you did, and what changed, with a number and a time frame."
          },
          {
            "type": "p",
            "text": "Compare these two lines. \"Social media campaign for a Kozhikode furniture showroom.\" Or: \"Showroom visits up from 40 to 95 a week in four months, from Meta ads and Reels, on ₹35,000 monthly spend.\" The second one wins briefs. Use a simple structure:"
          },
          {
            "type": "list",
            "items": [
              "Client and context: sector, location, size",
              "Problem: what was not working, in numbers if possible",
              "What you did: channels, approach, budget",
              "Result: the main number, the time frame, the starting point",
              "Proof: a client quote, or a contact who will take a call"
            ]
          },
          {
            "type": "p",
            "text": "If a client will not let you name them, describe them (\"a multi-branch dental group in Ernakulam\") and keep the numbers."
          }
        ]
      },
      {
        "heading": "Gap 2: Is your minimum budget visible?",
        "blocks": [
          {
            "type": "p",
            "text": "Show it. Brands filter on budget before almost anything else, and a hidden price makes them assume you are too expensive or not serious."
          },
          {
            "type": "p",
            "text": "A minimum budget also saves you time. It screens out brands that would have spent three meetings discovering they cannot afford you. You do not need a full rate card. One line, such as \"retainers from ₹40,000 a month, ad spend separate\", is enough. [Brands reading our cost guide](/blog/digital-marketing-agency-cost-kerala) arrive with a figure in mind, and they look for agencies that match it."
          }
        ]
      },
      {
        "heading": "Gap 3: Is your specialism clear?",
        "blocks": [
          {
            "type": "p",
            "text": "Lead with two or three things you are best at, not a list of sixteen services. \"We do everything\" reads as \"we are not especially good at anything\"."
          },
          {
            "type": "p",
            "text": "A brand looking for ecommerce ads wants an ecommerce ads agency. You can still offer more, but put your strongest work first and back it with the case studies in Gap 1. On DLife360, agencies are listed under specific categories such as performance marketing, SEO, branding and video production. Being clear about yours puts you in front of the right searches."
          }
        ]
      },
      {
        "heading": "Gap 4: Can brands see who will do the work?",
        "blocks": [
          {
            "type": "p",
            "text": "Name your core team and their roles. Brands have been burned by agencies where the founder pitches and a fresher runs the account."
          },
          {
            "type": "p",
            "text": "A short team section changes that. It needs names, roles, years of experience and certifications that matter (Google Ads, Meta, HubSpot). Add photos if you have them. Team size helps too. A five-person agency is a perfectly good choice for a ten-lakh-a-year account. It is a risky one for a hospital chain that needs weekly shoots in three cities, and brands will want to know which you are."
          }
        ]
      },
      {
        "heading": "Gap 5: Is your portfolio current?",
        "blocks": [
          {
            "type": "p",
            "text": "Remove anything older than about three years unless it is outstanding, and check every link. A dead link or a website that has since been redesigned by someone else costs you more than having no example at all."
          },
          {
            "type": "p",
            "text": "Set a reminder every quarter to add one new piece of work and retire one old one. Brands notice dates. A portfolio whose newest item is from 2023 tells them you either stopped winning work or stopped caring about your own marketing."
          }
        ]
      },
      {
        "heading": "Gap 6: How fast do you reply to briefs?",
        "blocks": [
          {
            "type": "p",
            "text": "Reply within one working day, even if it is only to confirm you have the brief and when you will send questions. Brands usually contact several agencies at once, and the first useful reply sets the standard."
          },
          {
            "type": "p",
            "text": "A useful first reply asks two or three sharp questions about the brief. Avoid a generic credentials deck. It shows you read the brief and are already thinking about the problem. That is often enough to make the shortlist on its own."
          }
        ]
      },
      {
        "heading": "Gap 7: Do you show sector and local proof?",
        "blocks": [
          {
            "type": "p",
            "text": "Show work from the sectors and places you want to win more of. A Thrissur jeweller wants to see jewellery work. A Technopark software company wants B2B results."
          },
          {
            "type": "p",
            "text": "Local proof matters in Kerala more than agencies sometimes assume. Knowing how festival buying works, how people search in Malayalam and Manglish, and which districts respond to which offers is a real advantage. Spell it out: the districts you work in, the languages you produce content in, and any GCC campaigns you run for Kerala brands targeting the Gulf."
          }
        ]
      },
      {
        "heading": "The one-minute profile test",
        "blocks": [
          {
            "type": "p",
            "text": "Open your own profile, start a timer, and read it as a stranger with a brief. If you cannot answer all six questions below in sixty seconds, a brand cannot either."
          },
          {
            "type": "list",
            "items": [
              "☐ What are this agency's top two or three specialisms?",
              "☐ What is the minimum monthly budget?",
              "☐ Is there one case study with a real number and a time frame?",
              "☐ Who are the people who would run my account?",
              "☐ Is the newest work less than a year old?",
              "☐ Have they worked in my sector or district?"
            ]
          },
          {
            "type": "p",
            "text": "Ask someone outside your agency to run the test too. You will read things into your profile that a stranger will not."
          }
        ]
      },
      {
        "heading": "Next steps",
        "blocks": [
          {
            "type": "p",
            "text": "Run the one-minute test on your current profile and fix the gaps it shows. When you are ready, [list your agency on DLife360](/list-your-agency) to be found by brands that are hiring now. [See how it works for agencies.](/for-agencies)"
          },
          {
            "type": "p",
            "text": "Related reading: [What brands are told to check before hiring an agency](/blog/hire-digital-marketing-agency-kerala) · [What Kerala brands expect to pay](/blog/digital-marketing-agency-cost-kerala)"
          }
        ]
      }
    ]
  }
];

export const posts: Post[] = rawPosts.map((p) => ({ ...p, author: authors[p.author] }));

/** Publish dates are kept (they set the order) but not shown anywhere until the team confirms them. Set to true to show them again. */
export const showDates: boolean = false;

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const formatDate = (iso: string, withYear = false) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", ...(withYear && { year: "numeric" }), timeZone: "UTC" }).format(new Date(iso));
