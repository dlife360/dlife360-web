import type { NextConfig } from "next";

type Redirect = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>[number];

// Permanent (301) redirects from the old WordPress site that lived on dlife360.com until December 2026.
// Google and other sites still link to these addresses; without a redirect they return 404 and their value is lost.
// URLs with a query string (/?page_id=…, /?p=…) and leftover theme-demo pages are handled in proxy.ts instead.
// Keep these for at least 12 months. A Studio page ("New pages") can't use any of these addresses while they're here.
export const legacyRedirects: Redirect[] = [
  // Old blog posts (2022) go to the closest new article or page
  {
    source: "/2022/11/21/finding-the-perfect-match-connecting-brands-with-digital-marketing-consultants",
    destination: "/blog/hire-digital-marketing-agency-kerala",
    statusCode: 301,
  },
  {
    source: "/2022/11/21/bridging-the-gap-how-strategic-partnerships-drive-digital-marketing-success",
    destination: "/blog/hire-digital-marketing-agency-kerala",
    statusCode: 301,
  },
  {
    source: "/2022/11/21/enhancing-authority-and-increasing-customer-confidence",
    destination: "/blog/how-to-get-agency-clients",
    statusCode: 301,
  },
  {
    source: "/2022/11/21/from-tie-up-to-triumph-navigating-the-journey-with-dlife360",
    destination: "/for-brands",
    statusCode: 301,
  },
  {
    source: "/2022/11/21/the-power-of-connection-how-dlife360-finds-your-perfect-agency-partner",
    destination: "/for-brands",
    statusCode: 301,
  },
  // Any other dated WordPress post goes to the blog
  { source: "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug*", destination: "/blog", statusCode: 301 },
  { source: "/index.php/:path*", destination: "/blog", statusCode: 301 },

  // Old pages go to their new equivalents
  { source: "/about-me", destination: "/about", statusCode: 301 },
  { source: "/blog-list", destination: "/blog", statusCode: 301 },
  { source: "/blog-grid", destination: "/blog", statusCode: 301 },
  { source: "/blog-grid-boxed", destination: "/blog", statusCode: 301 },
  { source: "/blog-masonary", destination: "/blog", statusCode: 301 },
  { source: "/services-creative", destination: "/for-brands", statusCode: 301 },
  { source: "/agency-partners", destination: "/agencies", statusCode: 301 },
  { source: "/contact-agency", destination: "/contact", statusCode: 301 },
  { source: "/contact-classic", destination: "/contact", statusCode: 301 },
  { source: "/faq", destination: "/for-brands", statusCode: 301 },
  { source: "/help", destination: "/for-brands", statusCode: 301 },
  { source: "/category/:slug*", destination: "/blog", statusCode: 301 },
  { source: "/author/:slug*", destination: "/about", statusCode: 301 },
];
