"use client";

import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";

import { pushAnalyticsEvent } from "@/lib/analytics";

type WhatsAppButtonProps = {
  phoneNumber: string;
};

export default function WhatsAppButton({
  phoneNumber,
}: WhatsAppButtonProps) {
  const t = useTranslations("WhatsAppButton");
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, "")}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("label")}
      onClick={() => {
        pushAnalyticsEvent({
          event: "whatsapp_click",
          destination_url: whatsappUrl,
          locale: document.documentElement.lang,
          page_path: window.location.pathname,
          placement: "floating_whatsapp",
        });
      }}
      className="fixed left-[7px] bottom-[72px] z-[9999] flex h-14 w-14 items-center justify-center rounded-full border border-white/80 bg-[#25d366] text-white shadow-[0_6px_22px_rgba(0,0,0,0.24)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25d366] md:left-[20px] md:bottom-[22px]"
    >
      <FaWhatsapp size={27} aria-hidden="true" />
    </a>
  );
}
