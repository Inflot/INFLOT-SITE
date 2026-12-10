import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const hasLocalePrefix = routing.locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (!hasLocalePrefix) {
    const url = request.nextUrl.clone();
    url.pathname = `/${routing.defaultLocale}${pathname}`;
    const headers = new Headers(request.headers);
    headers.set("x-inflot-root-rewrite", "1");

    return NextResponse.rewrite(url, { request: { headers } });
  }

  // Keep the internal rewrite from being redirected to the unprefixed URL.
  if (
    pathname.startsWith(`/${routing.defaultLocale}/`) &&
    request.headers.get("x-inflot-root-rewrite") === "1"
  ) {
    return NextResponse.next();
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
