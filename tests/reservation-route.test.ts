import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { GET } from "@/app/api/reservation/route";
import { ATTRIBUTION_COOKIE_NAME } from "@/lib/attribution";

function createRequest(
  path: string,
  options: {
    country?: string;
    cookie?: string;
    origin?: string;
  } = {},
) {
  const headers = new Headers();

  if (options.country) headers.set("x-country-code", options.country);
  if (options.cookie) {
    headers.set(
      "cookie",
      `${ATTRIBUTION_COOKIE_NAME}=${encodeURIComponent(options.cookie)}`,
    );
  }

  return new NextRequest(
    `${options.origin ?? "https://syhotels.com"}${path}`,
    { headers },
  );
}

describe("reservation route", () => {
  it("redirects foreign markets with current attribution", () => {
    const response = GET(
      createRequest(
        "/api/reservation?locale=en&utm_source=google&utm_medium=cpc&unknown=value",
      ),
    );
    const destination = new URL(response.headers.get("location")!);

    expect(response.status).toBe(307);
    expect(destination.origin).toBe(
      "https://syhotelsbelek.rezervasyonal.com",
    );
    expect(destination.pathname).toBe("/en/");
    expect(destination.searchParams.get("utm_source")).toBe("google");
    expect(destination.searchParams.get("utm_medium")).toBe("cpc");
    expect(destination.searchParams.has("unknown")).toBe(false);
  });

  it("falls back to attribution stored in the cookie", () => {
    const response = GET(
      createRequest("/api/reservation?locale=de", {
        cookie: "utm_source=newsletter&utm_campaign=winter",
      }),
    );
    const destination = new URL(response.headers.get("location")!);

    expect(destination.pathname).toBe("/de/");
    expect(destination.searchParams.get("utm_source")).toBe("newsletter");
    expect(destination.searchParams.get("utm_campaign")).toBe("winter");
  });

  it("keeps dates and guest details for the Turkish market", () => {
    const response = GET(
      createRequest(
        "/api/reservation?locale=tr&checkIn=2027-06-10&checkOut=2027-06-15&adults=2&childAge=4&childAge=9&utm_source=test",
        { country: "TR" },
      ),
    );
    const destination = new URL(response.headers.get("location")!);

    expect(destination.origin).toBe("https://syhotels.com");
    expect(destination.pathname).toBe("/tr/rezervasyon");
    expect(destination.searchParams.get("Checkin")).toBe("2027-06-10");
    expect(destination.searchParams.get("Checkout")).toBe("2027-06-15");
    expect(destination.searchParams.get("Adult")).toBe("2");
    expect(destination.searchParams.get("ChildAges")).toBe("4,9");
    expect(destination.searchParams.get("utm_source")).toBe("test");
  });

  it("uses the canonical live URL for the Turkish market on localhost", async () => {
    const response = GET(
      createRequest("/api/reservation?locale=tr&resolve=1", {
        country: "TR",
        origin: "http://localhost:3015",
      }),
    );
    const body = (await response.json()) as { url: string };

    expect(body.url).toBe("https://syhotels.com/tr/rezervasyon");
  });

  it("rejects invalid date and guest values", () => {
    const response = GET(
      createRequest(
        "/api/reservation?locale=en&checkIn=2027-06-15&checkOut=2027-06-10&adults=9&childAge=18",
      ),
    );
    const destination = new URL(response.headers.get("location")!);

    expect(destination.searchParams.has("Checkin")).toBe(false);
    expect(destination.searchParams.has("Checkout")).toBe(false);
    expect(destination.searchParams.has("Adult")).toBe(false);
    expect(destination.searchParams.has("ChildAges")).toBe(false);
  });

  it("does not forward past dates to the booking engine", () => {
    const response = GET(
      createRequest(
        "/api/reservation?locale=en&checkIn=2020-01-10&checkOut=2020-01-15",
      ),
    );
    const destination = new URL(response.headers.get("location")!);

    expect(destination.searchParams.has("Checkin")).toBe(false);
    expect(destination.searchParams.has("Checkout")).toBe(false);
  });

  it("sets private redirect cache headers", () => {
    const response = GET(createRequest("/api/reservation?locale=ru"));

    expect(response.headers.get("cache-control")).toBe(
      "private, no-store, max-age=0",
    );
    expect(response.headers.get("vary")).toContain("X-Country-Code");
  });

  it("resolves a cross-domain link without redirecting", async () => {
    const response = GET(
      createRequest(
        "/api/reservation?locale=en&resolve=1&utm_source=qa&utm_campaign=cross-domain",
      ),
    );
    const body = (await response.json()) as { url: string };
    const destination = new URL(body.url);

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe(
      "private, no-store, max-age=0",
    );
    expect(destination.origin).toBe(
      "https://syhotelsbelek.rezervasyonal.com",
    );
    expect(destination.pathname).toBe("/en/");
    expect(destination.searchParams.get("utm_source")).toBe("qa");
    expect(destination.searchParams.get("utm_campaign")).toBe(
      "cross-domain",
    );
    expect(destination.searchParams.has("resolve")).toBe(false);
  });

  it.each([
  {
    country: "DE",
    locale: "de",
    expectedPath: "/de/",
  },
  {
    country: "RU",
    locale: "ru",
    expectedPath: "/ru/",
  },
  {
    country: "DE",
    locale: "tr",
    expectedPath: "/",
  },
  {
    country: "TR",
    locale: "en",
    expectedPath: "/en/",
  },
  {
    country: undefined,
    locale: "tr",
    expectedPath: "/",
  },
])(
  "preserves booking details for country $country and locale $locale",
  ({ country, locale, expectedPath }) => {
    const searchParams = new URLSearchParams({
      locale,
      checkIn: "2027-06-10",
      checkOut: "2027-06-15",
      adults: "3",
      utm_source: "google",
      unknown: "ignored",
    });

    searchParams.append("childAge", "0");
    searchParams.append("childAge", "17");

    const response = GET(
      createRequest(
        `/api/reservation?${searchParams.toString()}`,
        { country },
      ),
    );

    const destination = new URL(
      response.headers.get("location")!,
    );

    expect(response.status).toBe(307);

    expect(destination.origin).toBe(
      "https://syhotelsbelek.rezervasyonal.com",
    );

    expect(destination.pathname).toBe(expectedPath);

    expect(Object.fromEntries(destination.searchParams)).toEqual({
      Checkin: "2027-06-10",
      Checkout: "2027-06-15",
      Adult: "3",
      ChildAges: "0,17",
      utm_source: "google",
    });
  },
);
});
