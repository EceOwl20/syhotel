export const ATTRIBUTION_COOKIE_NAME = "sy_attribution";
export const ATTRIBUTION_COOKIE_MAX_AGE_SECONDS = 30 * 60;

const MAX_ATTRIBUTION_VALUE_LENGTH = 500;
const MAX_ATTRIBUTION_COOKIE_PAIR_BYTES = 3800;

const ATTRIBUTION_PARAM_NAMES = [
  "utm_id",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_source_platform",
  "utm_creative_format",
  "utm_marketing_tactic",
  "gclid",
  "dclid",
  "gbraid",
  "wbraid",
  "gad_source",
  "gad_campaignid",
  "fbclid",
  "msclkid",
  "ttclid",
  "twclid",
  "li_fat_id",
  "sccid",
  "yclid",
  "_gl",
] as const;

function sanitizeAttributionValue(value: string | null) {
  const sanitizedValue = value?.trim();

  if (!sanitizedValue) return null;

  return sanitizedValue.slice(0, MAX_ATTRIBUTION_VALUE_LENGTH);
}

export function getAttributionParams(searchParams: URLSearchParams) {
  const attributionParams = new URLSearchParams();

  for (const name of ATTRIBUTION_PARAM_NAMES) {
    const value = sanitizeAttributionValue(searchParams.get(name));

    if (value) attributionParams.set(name, value);
  }

  return attributionParams;
}

export function serializeAttributionCookie(
  attributionParams: URLSearchParams,
) {
  const storedParams = new URLSearchParams();

  for (const [name, value] of attributionParams) {
    const candidate = new URLSearchParams(storedParams);

    candidate.set(name, value);

    // Account for the additional encoding applied by Next.js
    // when serializing the cookie value.
    const encodedCookiePair =
      `${ATTRIBUTION_COOKIE_NAME}=${encodeURIComponent(
        candidate.toString(),
      )}`;

    if (
      encodedCookiePair.length <= MAX_ATTRIBUTION_COOKIE_PAIR_BYTES
    ) {
      storedParams.set(name, value);
    }
  }

  return storedParams.toString();
}

export function parseStoredAttribution(value: string | undefined) {
  if (!value) return new URLSearchParams();

  return getAttributionParams(new URLSearchParams(value));
}

export function resolveAttributionParams(
  searchParams: URLSearchParams,
  storedAttribution: string | undefined,
) {
  const currentAttribution = getAttributionParams(searchParams);

  return currentAttribution.size > 0
    ? currentAttribution
    : parseStoredAttribution(storedAttribution);
}

export function appendAttributionParams(
  destination: URL,
  attributionParams: URLSearchParams,
) {
  for (const [name, value] of attributionParams) {
    destination.searchParams.set(name, value);
  }
}
