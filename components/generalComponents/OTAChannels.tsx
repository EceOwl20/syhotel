import Image from "next/image";
import { getTranslations } from "next-intl/server";

import {
  otaChannels,
  type OTAChannel,
} from "@/data/otaChannels";

type Props = {
  locale: string;
  channels?: OTAChannel[];
  className?: string;
  showHeading?: boolean;
};

export default async function OTAChannels({
  locale,
  channels = otaChannels,
  className = "",
  showHeading = true,
}: Props) {
  const t = await getTranslations({
    locale,
    namespace: "OTAChannels",
  });

  if (channels.length === 0) return null;

  const logoContainerClassName = `
    group flex min-h-[110px]
    items-center justify-center px-3
    sm:min-h-[135px] sm:px-5
    lg:min-h-[155px]
  `;

  return (
    <section
      aria-label={t("title")}
      className={`
        w-full bg-[#f8f6f3]
        px-5 py-14
        md:px-8 md:py-20
        lg:pt-24
        ota-channels-deferred
        ${className}
      `}
    >
      <div className="mx-auto max-w-[1500px]">

        {/* SECTION HEADER */}
        {showHeading && (
          <div className="mx-auto mb-10 max-w-[700px] text-center md:mb-14">

            <span
              className="
                text-[10px] font-light uppercase
                tracking-[0.25em] text-[#9d765e]
                md:text-xs
              "
            >
              {t("label")}
            </span>

            <h2
              className="
                mt-3 text-2xl font-light
                leading-tight text-[#745444]
                md:text-3xl lg:text-4xl
              "
            >
              {t("title")}
            </h2>

            <p
              className="
                mt-4 text-sm font-light
                leading-relaxed text-[#80766e]
                md:text-base
              "
            >
              {t("description")}
            </p>

            <div
              aria-hidden="true"
              className="mx-auto mt-6 h-px w-12 bg-[#b9876b]"
            />
          </div>
        )}

        {/* OTA CHANNELS */}
        <ul
          className="
            grid grid-cols-2 gap-x-5 gap-y-8
            sm:grid-cols-3 sm:gap-x-8 sm:gap-y-10
            lg:grid-cols-5
          "
        >
          {channels.map((channel) => {
            const logo = (
              <div
                className="relative w-full shrink-0"
                style={{
                  maxWidth: channel.logoWidth ?? 200,
                  height: channel.logoHeight ?? 80,
                }}
              >
                <Image
                  src={channel.logo}
                  alt={channel.name}
                  fill
                  sizes={`${channel.logoWidth ?? 200}px`}
                  fetchPriority="low"
                  unoptimized
                  className="object-contain drop-shadow-[0_8px_16px_rgba(70,53,42,0.08)] transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_12px_22px_rgba(70,53,42,0.16)]"
                />
              </div>
            );

            return (
              <li key={channel.id}>
                {channel.href ? (
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("visitPlatform", {
                      platform: channel.name,
                    })}
                    className={`
                      ${logoContainerClassName}
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[#b9876b]
                    `}
                  >
                    {logo}
                  </a>
                ) : (
                  <div className={logoContainerClassName}>
                    {logo}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}
