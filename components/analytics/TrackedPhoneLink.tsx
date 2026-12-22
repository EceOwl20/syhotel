"use client";

import type {
  AnchorHTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import { useLocale } from "next-intl";

import { pushAnalyticsEvent } from "@/lib/analytics";

type TrackedPhoneLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> & {
  children: ReactNode;
  phoneNumber: string;
  trackingLocation: string;
};

export default function TrackedPhoneLink({
  children,
  phoneNumber,
  trackingLocation,
  onClick,
  ...props
}: TrackedPhoneLinkProps) {
  const locale = useLocale();
  const normalizedPhoneNumber = phoneNumber.replace(/[^\d+]/g, "");
  const href = `tel:${normalizedPhoneNumber}`;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    pushAnalyticsEvent({
      event: "phone_click",
      destination_url: href,
      locale,
      page_path: window.location.pathname,
      phone_number: normalizedPhoneNumber,
      placement: trackingLocation,
    });
    onClick?.(event);
  }

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
