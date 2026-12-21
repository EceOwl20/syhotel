import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  appendAttributionParams,
  ATTRIBUTION_COOKIE_NAME,
  resolveAttributionParams,
} from "@/lib/attribution";
import {
  getExternalBookingUrl,
  getTurkeyTurkishBookingUrl,
  getVisitorCountry,
  isTurkeyTurkishMarket,
} from "@/lib/visitorMarket";
import {
  getReservationDate,
  isBookableStay,
} from "@/lib/reservationDates";

function getIntegerParam(
  value: string | null,
  minimum: number,
  maximum: number,
) {
  if (!value || !/^\d+$/.test(value)) return null;

  const parsedValue = Number(value);

  return parsedValue >= minimum && parsedValue <= maximum
    ? parsedValue
    : null;
}

export function GET(request: NextRequest) {
  const locale = request.nextUrl.searchParams.get("locale") ?? "";
  const country = getVisitorCountry(request.headers);
  const destination = isTurkeyTurkishMarket(country, locale)
    ? new URL(getTurkeyTurkishBookingUrl())
    : new URL(getExternalBookingUrl(locale));

  const checkIn = getReservationDate(
    request.nextUrl.searchParams.get("checkIn"),
  );
  const checkOut = getReservationDate(
    request.nextUrl.searchParams.get("checkOut"),
  );
  const adults = getIntegerParam(
    request.nextUrl.searchParams.get("adults"),
    1,
    6,
  );
  const childAges = request.nextUrl.searchParams
    .getAll("childAge")
    .map((age) => getIntegerParam(age, 0, 17))
    .filter((age): age is number => age !== null)
    .slice(0, 6);

  if (checkIn && checkOut && isBookableStay(checkIn, checkOut)) {
    destination.searchParams.set("Checkin", checkIn);
    destination.searchParams.set("Checkout", checkOut);
  }

  if (adults) {
    destination.searchParams.set("Adult", String(adults));
  }

  if (childAges.length > 0) {
    destination.searchParams.set("ChildAges", childAges.join(","));
  }

  const attributionParams = resolveAttributionParams(
    request.nextUrl.searchParams,
    request.cookies.get(ATTRIBUTION_COOKIE_NAME)?.value,
  );

  appendAttributionParams(destination, attributionParams);

  if (request.nextUrl.searchParams.get("resolve") === "1") {
    return NextResponse.json(
      { url: destination.toString() },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
          Vary: "X-Country-Code, CF-IPCountry, X-Vercel-IP-Country",
        },
      },
    );
  }

  const response = NextResponse.redirect(destination, 307);

  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  response.headers.set(
    "Vary",
    "X-Country-Code, CF-IPCountry, X-Vercel-IP-Country",
  );

  return response;
}

