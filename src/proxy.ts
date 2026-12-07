import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const BYPASS_COOKIE = "divisio-preview";
const bypassSecret = process.env.COMING_SOON_BYPASS_SECRET;

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Local dev always sees the real site.
  if (process.env.NODE_ENV !== "production") {
    return NextResponse.next();
  }

  if (pathname === "/welcome" || pathname.startsWith("/welcome/")) {
    return NextResponse.next();
  }

  // Deployed previews: visiting with ?preview=<secret> unlocks the full site
  // for that browser (via cookie) without exposing it to everyone else.
  const previewParam = searchParams.get("preview");
  const hasBypassCookie = request.cookies.get(BYPASS_COOKIE)?.value === bypassSecret;

  if (bypassSecret && (previewParam === bypassSecret || hasBypassCookie)) {
    const response = NextResponse.next();
    if (previewParam === bypassSecret) {
      response.cookies.set(BYPASS_COOKIE, bypassSecret, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30,
      });
    }
    return response;
  }

  const url = request.nextUrl.clone();
  url.pathname = "/welcome";
  url.search = "";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|site.webmanifest|apple-touch-icon.png|og-image.png).*)",
  ],
};
