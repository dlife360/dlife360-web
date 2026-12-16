import { NextResponse, type NextRequest } from "next/server";

// Old WordPress addresses that the redirects in next.config.ts can't handle cleanly:
// 1. /?page_id=… and /?p=… links. next.config redirects would carry the query string onto the new address,
//    so these are redirected here with the query string removed.
// 2. Pages the old WordPress theme published as demos (/elements-…, /home-lawyer, event and shop pages).
//    They have no new equivalent, so they answer 410 Gone, which tells Google to drop them faster than a 404.

// Old WordPress page ids and where each page lives now. Any other page id goes to the homepage.
const PAGE_IDS: Record<string, string> = {
  "5607": "/contact", // Contact Us
  "3189": "/about", // Careers
  "3254": "/privacy", // Privacy Policy
  "5651": "/", // HTML sitemap
};

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname === "/") {
    const pageId = searchParams.get("page_id");
    if (pageId !== null) return redirectTo(request, PAGE_IDS[pageId] ?? "/");
    if (searchParams.has("p")) return redirectTo(request, "/blog");
    return NextResponse.next();
  }

  // Every other path reaching here is an old theme-demo or WordPress system address (see the matcher below).
  return new NextResponse("This page has been permanently removed.", {
    status: 410,
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" },
  });
}

function redirectTo(request: NextRequest, path: string) {
  const url = request.nextUrl.clone();
  url.pathname = path;
  url.search = "";
  return NextResponse.redirect(url, 301);
}

// The proxy runs only on these paths, so normal pages, images and scripts never pass through it.
export const config = {
  matcher: [
    // The homepage, only when it has ?page_id= or ?p=
    { source: "/", has: [{ type: "query", key: "page_id" }] },
    { source: "/", has: [{ type: "query", key: "p" }] },
    // Theme demos, event plugin, shop, portfolio and WordPress system paths
    "/((?:elements-|home-|etn|portfolio-cat|cart-2|checkout-2|hello-world|\\.lsrecap|wp-|xmlrpc\\.php|feed|comments/feed).*)",
  ],
};
