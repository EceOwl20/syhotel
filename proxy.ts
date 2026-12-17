import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { routing } from "./i18n/routing";
import {
  appendAttributionParams,
  ATTRIBUTION_COOKIE_MAX_AGE_SECONDS,
  ATTRIBUTION_COOKIE_NAME,
  getAttributionParams,
  resolveAttributionParams,
  serializeAttributionCookie,
} from "./lib/attribution";
import {
  getExternalBookingUrl,
  getVisitorCountry,
  isTurkeyTurkishMarket,
} from "./lib/visitorMarket";

const intlMiddleware = createMiddleware(routing);

const RESERVATION_PATH_LOCALES = new Map<string, string>([
  ["/tr/rezervasyon", "tr"],
  ["/tr/reservation", "tr"],
  ["/en/reservation", "en"],
  ["/de/reservierung", "de"],
  ["/de/reservation", "de"],
  ["/ru/bronirovanie", "ru"],
  ["/ru/reservation", "ru"],
]);

export default function proxy(request: NextRequest) {
  const currentAttribution = getAttributionParams(
    request.nextUrl.searchParams,
  );
  const locale = RESERVATION_PATH_LOCALES.get(
    request.nextUrl.pathname,
  );

  if (locale) {
    const country = getVisitorCountry(request.headers);

    if (!isTurkeyTurkishMarket(country, locale)) {
      const destination = new URL(getExternalBookingUrl(locale));
      const attributionParams = resolveAttributionParams(
        request.nextUrl.searchParams,
        request.cookies.get(ATTRIBUTION_COOKIE_NAME)?.value,
      );

      appendAttributionParams(destination, attributionParams);

      const response = NextResponse.redirect(destination, 307);

      response.headers.set(
        "Cache-Control",
        "private, no-store, max-age=0",
      );
      response.headers.set(
        "Vary",
        "X-Country-Code, CF-IPCountry, X-Vercel-IP-Country",
      );
      setAttributionCookie(response, request, currentAttribution);

      return response;
    }
  }

  const response = intlMiddleware(request);

  setAttributionCookie(response, request, currentAttribution);

  return response;
}

function setAttributionCookie(
  response: NextResponse,
  request: NextRequest,
  attributionParams: URLSearchParams,
) {
  if (attributionParams.size === 0) return;

  const cookieValue = serializeAttributionCookie(
    attributionParams,
  );

  response.cookies.set({
    name: ATTRIBUTION_COOKIE_NAME,
    value: cookieValue,
    httpOnly: true,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    path: "/",
    maxAge: cookieValue
      ? ATTRIBUTION_COOKIE_MAX_AGE_SECONDS
      : 0,
  });
}

export const config = {
  matcher: [
    "/",
    "/(tr|en|de|ru)/:path*",
    "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
  ],
};
