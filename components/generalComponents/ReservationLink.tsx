"use client";

import type {
  AnchorHTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { pushAnalyticsEvent } from "@/lib/analytics";

type ReservationLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "rel" | "target"
> & {
  children: ReactNode;
  trackingLocation: string;
};

export default function ReservationLink({
  children,
  trackingLocation,
  onClick,
  ...props
}: ReservationLinkProps) {
  const locale = useLocale();
  const fallbackHref = `/api/reservation?locale=${encodeURIComponent(locale)}`;
  const [href, setHref] = useState(fallbackHref);

  useEffect(() => {
    const controller = new AbortController();
    const resolutionUrl = `${fallbackHref}&resolve=1`;

    fetch(resolutionUrl, {
      cache: "no-store",
      credentials: "same-origin",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Reservation URL could not be resolved");

        return response.json() as Promise<{ url?: string }>;
      })
      .then(({ url }) => {
        if (!url) return;

        const destination = new URL(url, window.location.origin);

        if (destination.protocol === "https:") {
          setHref(destination.toString());
        }
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;

        // The server redirect remains a fully functional fallback.
      });

    return () => controller.abort();
  }, [fallbackHref]);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    pushAnalyticsEvent({
      event: "booking_click",
      booking_engine: new URL(href, window.location.origin).hostname,
      destination_url: href,
      locale,
      page_path: window.location.pathname,
      placement: trackingLocation,
    });
    onClick?.(event);
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      {...props}
    >
      {children}
    </a>
  );
}
