import { NextRequest, NextResponse } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/reservation/route";

vi.mock("next-intl/middleware", () => ({
  default: () => () => NextResponse.next(),
}));

import {
  ATTRIBUTION_COOKIE_MAX_AGE_SECONDS,
  ATTRIBUTION_COOKIE_NAME,
} from "@/lib/attribution";
import proxy from "@/proxy";

function createRequest(
  path: string,
  options: { country?: string; cookie?: string } = {},
) {
  const headers = new Headers();

  if (options.country) headers.set("x-country-code", options.country);
  if (options.cookie) {
    headers.set(
      "cookie",
      `${ATTRIBUTION_COOKIE_NAME}=${encodeURIComponent(options.cookie)}`,
    );
  }

  return new NextRequest(`https://syhotels.com${path}`, { headers });
}

describe("attribution proxy", () => {
  it("stores landing-page attribution in a secure HTTP-only cookie", () => {
    const response = proxy(
      createRequest(
        "/en?utm_source=google&utm_medium=cpc&gclid=click-id&unknown=value",
      ),
    );
    const cookie = response.cookies.get(ATTRIBUTION_COOKIE_NAME);
    const setCookie = response.headers.get("set-cookie")!;

    expect(cookie?.value).toBe(
      "utm_source=google&utm_medium=cpc&gclid=click-id",
    );
    expect(setCookie).toContain("HttpOnly");
    expect(setCookie).toContain("Secure");
    expect(setCookie).toContain("SameSite=lax");
    expect(setCookie).toContain("Path=/");
    expect(ATTRIBUTION_COOKIE_MAX_AGE_SECONDS).toBe(1800);
    expect(setCookie).toContain(
      `Max-Age=${ATTRIBUTION_COOKIE_MAX_AGE_SECONDS}`,
    );
    expect(setCookie).not.toContain("unknown");
  });

  it("does not create an attribution cookie without attribution", () => {
    const response = proxy(createRequest("/en?ordinary=value"));

    expect(response.cookies.get(ATTRIBUTION_COOKIE_NAME)).toBeUndefined();
  });

  it("redirects a localized reservation path with stored attribution", () => {
    const response = proxy(
      createRequest("/en/reservation", {
        cookie: "utm_source=stored&utm_campaign=summer",
      }),
    );
    const destination = new URL(response.headers.get("location")!);

    expect(response.status).toBe(307);
    expect(destination.origin).toBe(
      "https://syhotelsbelek.rezervasyonal.com",
    );
    expect(destination.pathname).toBe("/en/");
    expect(destination.searchParams.get("utm_source")).toBe("stored");
    expect(destination.searchParams.get("utm_campaign")).toBe("summer");
  });

  it("keeps the Turkish reservation page local for the Turkish market", () => {
    const response = proxy(
      createRequest("/tr/rezervasyon?utm_source=test", {
        country: "TR",
      }),
    );

    expect(response.status).not.toBe(307);
    expect(response.headers.get("location")).toBeNull();
    expect(response.cookies.get(ATTRIBUTION_COOKIE_NAME)?.value).toBe(
      "utm_source=test",
    );
  });

  it("preserves encoded attribution from landing page to reservation URL", () => {
  const campaign = "Kış & Yaz + Özel = скидка %50";
  const longContent = "x".repeat(501);

  const landingParams = new URLSearchParams({
    utm_source: "google",
    utm_campaign: campaign,
    utm_content: longContent,
    unknown: "ignored",
  });

  const landingResponse = proxy(
    createRequest(`/de?${landingParams.toString()}`),
  );

  const cookie = landingResponse.cookies.get(
    ATTRIBUTION_COOKIE_NAME,
  );

  expect(cookie).toBeDefined();

  const reservationResponse = GET(
    createRequest(
      "/api/reservation?locale=de&adults=2",
      {
        country: "DE",
        cookie: cookie!.value,
      },
    ),
  );

  const destination = new URL(
    reservationResponse.headers.get("location")!,
  );

  expect(reservationResponse.status).toBe(307);

  expect(destination.origin).toBe(
    "https://syhotelsbelek.rezervasyonal.com",
  );

  expect(destination.pathname).toBe("/de/");

  expect(Object.fromEntries(destination.searchParams)).toEqual({
    Adult: "2",
    utm_source: "google",
    utm_campaign: campaign,
    utm_content: longContent.slice(0, 500),
  });
});

it("keeps the complete attribution cookie within browser size limits", () => {
  const landingParams = new URLSearchParams({
    utm_id: "x".repeat(500),
    utm_source: "x".repeat(500),
    utm_medium: "x".repeat(500),
    utm_campaign: "x".repeat(500),
    utm_term: "x".repeat(500),
    utm_content: "x".repeat(500),
    gclid: "x".repeat(500),
    fbclid: "x".repeat(500),
    _gl: "small-value",
  });

  const response = proxy(
    createRequest(`/en?${landingParams.toString()}`),
  );

  const cookie = response.cookies.get(
    ATTRIBUTION_COOKIE_NAME,
  );

  const setCookie = response.headers.get("set-cookie")!;

  expect(cookie).toBeDefined();

  expect(
    new TextEncoder().encode(setCookie).length,
  ).toBeLessThanOrEqual(4096);

  expect(
    `${ATTRIBUTION_COOKIE_NAME}=${encodeURIComponent(
      cookie!.value,
    )}`.length,
  ).toBeLessThanOrEqual(3800);

  const storedParams = new URLSearchParams(cookie!.value);

  expect(storedParams.get("utm_source")).toBe("x".repeat(500));
  expect(storedParams.get("gclid")).toBe("x".repeat(500));
  expect(storedParams.has("fbclid")).toBe(false);
  expect(storedParams.get("_gl")).toBe("small-value");

  expect(setCookie).toContain("HttpOnly");
  expect(setCookie).toContain("Secure");
  expect(setCookie).toContain("SameSite=lax");
  expect(setCookie).toContain("Max-Age=1800");
});

it("clears previous attribution when no current value fits the cookie limit", () => {
  const landingParams = new URLSearchParams({
    utm_campaign: "ğ".repeat(500),
  });

  const response = proxy(
    createRequest(`/en?${landingParams.toString()}`, {
      cookie: "utm_source=previous",
    }),
  );

  const cookie = response.cookies.get(
    ATTRIBUTION_COOKIE_NAME,
  );

  expect(cookie?.value).toBe("");

  expect(response.headers.get("set-cookie")).toContain(
    "Max-Age=0",
  );
});

it("does not apply the cookie size limit to current reservation URL attribution", () => {
  const campaign = "ğ".repeat(500);

  const searchParams = new URLSearchParams({
    utm_source: "google",
    utm_campaign: campaign,
  });

  const response = proxy(
    createRequest(
      `/en/reservation?${searchParams.toString()}`,
      { country: "DE" },
    ),
  );

  const destination = new URL(
    response.headers.get("location")!,
  );

  expect(response.status).toBe(307);

  expect(destination.searchParams.get("utm_source")).toBe(
    "google",
  );

  expect(destination.searchParams.get("utm_campaign")).toBe(
    campaign,
  );

  const cookie = response.cookies.get(
    ATTRIBUTION_COOKIE_NAME,
  );

  expect(cookie?.value).toBe("utm_source=google");
});
});
