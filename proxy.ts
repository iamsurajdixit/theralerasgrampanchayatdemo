import { NextResponse, type NextRequest } from "next/server";

/**
 * Language routing.
 *
 * - Marathi (default) lives on clean URLs:   /services  -> internally /mr/services
 * - English lives under the /en prefix:       /en/services
 * - A direct /mr/... URL redirects to the clean URL so each page has one address.
 *
 * Future: this is also where a server-side Supabase session check for /admin
 * routes would run (see README "Future backend integration").
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  if (pathname === "/mr" || pathname.startsWith("/mr/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/mr${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // Everything except Next.js internals, the admin panel, metadata files and static assets.
    "/((?!_next/|admin|api/|favicon.ico|sitemap.xml|robots.txt|manifest.webmanifest|images/|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
