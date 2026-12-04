import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { FiMessageSquare } from "react-icons/fi";

import {
  reviewChannels,
  type ReviewChannel,
} from "@/data/reviewChannels";

type ReviewChannelsProps = {
  locale: string;
  channels?: ReviewChannel[];
};

export default async function ReviewChannels({
  locale,
  channels = reviewChannels,
}: ReviewChannelsProps) {
  const t = await getTranslations({
    locale,
    namespace: "ReviewChannels",
  });

  if (channels.length === 0) return null;

  return (
    <section
      aria-labelledby="review-channels-title"
      className="review-channels-deferred w-full bg-[#f8f6f3] px-5 py-12 md:px-8 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mx-auto mb-2 max-w-[760px] text-center md:mb-7 lg:mb-10">
          <span className="text-[10px] font-light uppercase tracking-[0.25em] text-[#9d765e] md:text-xs">
            {t("label")}
          </span>

          <h2
            id="review-channels-title"
            className="mt-3 text-2xl font-light leading-tight text-[#745444] md:text-3xl lg:text-4xl"
          >
            {t("title")}
          </h2>

          <p className="mt-4 text-sm font-light leading-relaxed text-[#80766e] md:text-base">
            {t("description")}
          </p>

          <div
            aria-hidden="true"
            className="mx-auto mt-6 h-px w-12 bg-[#b9876b]"
          />
        </div>

        <ul className="grid grid-cols-2 gap-x-5 gap-y-3 sm:gap-x-8 lg:grid-cols-4 lg:gap-y-6">
          {channels.map((channel) => (
            <li key={channel.id}>
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("visitPlatform", {
                  platform: channel.name,
                })}
                className="group flex h-full flex-col items-center px-3 pb-4 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b9876b]"
              >
                <div className="flex h-[140px] w-full items-end justify-center">
                  <div
                    className="relative max-h-[145px] max-w-full shrink-0"
                    style={{
                      width: channel.logoWidth,
                      height: channel.logoHeight,
                    }}
                  >
                    <Image
                      src={channel.logo}
                      alt={channel.name}
                      fill
                      sizes={`${channel.logoWidth}px`}
                      fetchPriority="low"
                      unoptimized
                      className="object-contain drop-shadow-[0_8px_16px_rgba(70,53,42,0.08)] transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_12px_22px_rgba(70,53,42,0.16)]"
                    />
                  </div>
                </div>

                <span className="-mt-2 flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.16em] text-[#8e7c6f] transition-colors duration-300 group-hover:text-[#745444] sm:text-[11px]">
                  <FiMessageSquare aria-hidden="true" size={13} />
                  {t("cardAction")}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
