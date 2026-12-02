import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { FiArrowUpRight } from "react-icons/fi";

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

  const cardClassName = `
    group relative flex min-h-[100px]
    items-center justify-center
    border border-[#e7dfd6]
    bg-white/70 px-5
    transition-colors duration-300
    sm:min-h-[115px]
    lg:min-h-[135px]
  `;

  return (
    <section
      aria-label={t("title")}
      className={`
        w-full bg-[#f8f6f3]
        px-5 py-14
        md:px-8 md:py-20
        lg:py-24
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
            grid grid-cols-2 gap-3
            sm:grid-cols-3 sm:gap-4
            lg:grid-cols-5
          "
        >
          {channels.map((channel) => {
          const logo = (
  <div
    className="relative w-full shrink-0"
    style={{
      maxWidth: channel.logoWidth ?? 160,
      height: channel.logoHeight ?? 50,
    }}
  >
    <Image
      src={channel.logo}
      alt={channel.name}
      fill
      sizes={`${channel.logoWidth ?? 160}px`}
      className="object-contain"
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
                      ${cardClassName}
                      hover:border-[#b9876b]
                      hover:bg-white
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[#b9876b]
                    `}
                  >
                    {logo}

                    <FiArrowUpRight
                      aria-hidden="true"
                      className="
                        absolute right-3 top-3
                        text-sm text-[#b9876b]
                        opacity-60 transition-opacity
                        group-hover:opacity-100
                      "
                    />
                  </a>
                ) : (
                  <div className={cardClassName}>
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