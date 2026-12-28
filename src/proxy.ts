import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "@/i18n/routing";

const handleI18nRouting = createMiddleware(routing);

/**
 * `/` and `/ar` are owned by next.config redirects/rewrites so we avoid
 * proxy rewrite↔redirect loops. Everything else (e.g. `/en`) goes
 * through next-intl.
 *
 * Next.js 16+: `proxy.ts` replaces the deprecated `middleware.ts` convention.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/studio") ||
    pathname.startsWith("/en/studio") ||
    pathname.startsWith("/api/")
  ) {
    return NextResponse.next();
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);
  const routedRequest = new NextRequest(request, { headers: requestHeaders });

  return pathname === "/" || pathname === "/ar" || pathname.startsWith("/ar/")
    ? NextResponse.next({ request: { headers: requestHeaders } })
    : handleI18nRouting(routedRequest);
}

export const config = {
  matcher: ["/", "/(ar|en)/:path*", "/((?!_next|_vercel|studio|api|.*\\..*).*)"],
};
