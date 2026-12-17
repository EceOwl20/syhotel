import { describe, expect, it } from "vitest";

import {
  appendAttributionParams,
  getAttributionParams,
  parseStoredAttribution,
  resolveAttributionParams,
  serializeAttributionCookie,
} from "@/lib/attribution";

describe("attribution parameters", () => {
  it("keeps supported UTM and click identifiers", () => {
    const result = getAttributionParams(
      new URLSearchParams({
        utm_source: "google",
        utm_medium: "cpc",
        utm_campaign: "summer",
        gclid: "google-click",
        fbclid: "meta-click",
      }),
    );

    expect(Object.fromEntries(result)).toEqual({
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "summer",
      gclid: "google-click",
      fbclid: "meta-click",
    });
  });

  it("drops unknown and empty parameters", () => {
    const result = getAttributionParams(
      new URLSearchParams({
        utm_source: "  google  ",
        utm_medium: "   ",
        unknown: "value",
      }),
    );

    expect(Object.fromEntries(result)).toEqual({
      utm_source: "google",
    });
  });

it.each([500, 501, 600])(
  "limits an attribution value of %i characters to a maximum of 500",
  (length) => {
    const value = "x".repeat(length);

    const result = getAttributionParams(
      new URLSearchParams({
        utm_content: value,
      }),
    );

    expect(result.get("utm_content")).toBe(
      value.slice(0, 500),
    );
  },
);

  it("round-trips encoded attribution values", () => {
    const original = new URLSearchParams({
      utm_campaign: "Kış & Yaz + Özel = Fırsat",
    });
    const stored = getAttributionParams(original).toString();

    expect(parseStoredAttribution(stored).get("utm_campaign")).toBe(
      "Kış & Yaz + Özel = Fırsat",
    );
  });

  it("uses stored attribution when the current URL has none", () => {
    const result = resolveAttributionParams(
      new URLSearchParams("locale=en"),
      "utm_source=stored&utm_medium=cpc",
    );

    expect(Object.fromEntries(result)).toEqual({
      utm_source: "stored",
      utm_medium: "cpc",
    });
  });

  it("uses only current attribution when the URL contains attribution", () => {
    const result = resolveAttributionParams(
      new URLSearchParams("utm_source=current"),
      "utm_source=stored&utm_medium=cpc&utm_campaign=summer",
    );

    expect(Object.fromEntries(result)).toEqual({
      utm_source: "current",
    });
  });

  it("appends attribution without removing destination parameters", () => {
    const destination = new URL(
      "https://booking.example/en/?Adult=2&utm_source=old",
    );

    appendAttributionParams(
      destination,
      new URLSearchParams("utm_source=new&utm_campaign=winter"),
    );

    expect(destination.searchParams.get("Adult")).toBe("2");
    expect(destination.searchParams.get("utm_source")).toBe("new");
    expect(destination.searchParams.get("utm_campaign")).toBe("winter");
  });

  it("limits the encoded attribution cookie to 3800 bytes", () => {
  const params = new URLSearchParams({
    utm_id: "x".repeat(500),
    utm_source: "x".repeat(500),
    utm_medium: "x".repeat(500),
    utm_campaign: "x".repeat(500),
    utm_term: "x".repeat(500),
    utm_content: "x".repeat(500),
    gclid: "x".repeat(500),
  });

  const baseValue = params.toString();

  params.set("fbclid", "");

  const remainingBytes =
    3800 -
    `sy_attribution=${encodeURIComponent(
      params.toString(),
    )}`.length;

  params.set("fbclid", "x".repeat(remainingBytes));

  const exactLimit = serializeAttributionCookie(params);

  expect(exactLimit).toBe(params.toString());

  expect(
    `sy_attribution=${encodeURIComponent(exactLimit)}`.length,
  ).toBe(3800);

  params.set("fbclid", "x".repeat(remainingBytes + 1));

  const overLimit = serializeAttributionCookie(params);

  expect(overLimit).toBe(baseValue);
  expect(new URLSearchParams(overLimit).has("fbclid")).toBe(false);
});

it("skips oversized encoded values while preserving smaller parameters", () => {
  const params = getAttributionParams(
    new URLSearchParams({
      utm_source: "ğ".repeat(500),
      utm_medium: "cpc",
      utm_campaign: "Kış & Yaz + Özel = скидка",
      gclid: "click-id",
    }),
  );

  const stored = serializeAttributionCookie(params);

  expect(
    Object.fromEntries(parseStoredAttribution(stored)),
  ).toEqual({
    utm_medium: "cpc",
    utm_campaign: "Kış & Yaz + Özel = скидка",
    gclid: "click-id",
  });

  expect(
    `sy_attribution=${encodeURIComponent(stored)}`.length,
  ).toBeLessThanOrEqual(3800);
});
});
