"use client";

import { useTranslations } from "next-intl";
import { FiPhone } from "react-icons/fi";
import TrackedPhoneLink from "@/components/analytics/TrackedPhoneLink";
import ReservationLink from "./ReservationLink";

type MobileBookingBarProps = {
  phoneNumber: string;
};

export default function MobileBookingBar({
  phoneNumber,
}: MobileBookingBarProps) {
  const t = useTranslations("MobileBookingBar");

  return (
    <div className="pointer-events-none fixed bottom-3 left-0 z-40 w-full md:hidden">
      {/* Phone Button */}
      <TrackedPhoneLink
        phoneNumber={phoneNumber}
        trackingLocation="mobile_sticky_bar"
        aria-label={t("callHotel")}
        className="
          pointer-events-auto
          absolute bottom-0 left-[5px]
          flex h-[54px] w-[54px]
          items-center justify-center
          rounded-full border border-white/80
          bg-[#292929] text-white
          shadow-[0_4px_18px_rgba(0,0,0,0.2)]
        "
      >
        <FiPhone
          size={24}
          className="animate-phone-ring"
          aria-hidden="true"
        />
      </TrackedPhoneLink>

      {/* Book Now Button */}
      <div className="mx-auto w-full max-w-[420px] px-[85px]">
        <ReservationLink
          trackingLocation="mobile_sticky_bar"
          className="
            pointer-events-auto
            flex h-[46px] w-full
            items-center justify-center
            bg-black px-3
            text-center text-[16px]
            font-semibold text-white
            shadow-[0_4px_15px_rgba(0,0,0,0.15)]
            transition-all duration-300
            active:scale-[0.97]
          "
        >
          {t("bookNow")}
        </ReservationLink>
      </div>

    </div>
  );
}
