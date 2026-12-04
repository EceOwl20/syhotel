
import { getTranslations } from "next-intl/server";
import { rooms as roomConfigs } from "@/data/roomsCard";
import MainBanner from "@/components/HomeComponents/MainBanner";
import ReservationWidget from "@/components/HomeComponents/ReservationWidget";
import ParticleLogo from "@/components/generalComponents/ParticleLogo";
import TextBanner from "@/components/generalComponents/TextBanner";
import RoomsSection from "@/components/HomeComponents/RoomsSection";
import GastronomySection from "@/components/HomeComponents/GastronomySection";
import { gastronomyItems } from "@/data/gastronomy";
import backgroundImageSpa from "@/public/images/homepage/spa-1.webp";
import backgroundImagePools from "@/public/images/homepage/acik-havuz.webp";
import backgroundImageAquapark from "@/public/images/aquapark/aquapark-1.webp";
import backgroundImageShows from "@/public/images/homepage/aksam-sovlari.webp";
import backgroundImageKids from "@/public/images/kids/mini-kulup-1.webp";
import backgroundImageKids2 from "@/public/images/kids/mini-kulup-2.webp";
import backgroundImageKids4 from "@/public/images/kids/mini-kulup-4.webp";
import backgroundImageKids6 from "@/public/images/kids/mini-kulup-6.webp";
import { routing } from "@/i18n/routing";
import { createTranslatedMetadata } from "@/lib/metadata";
import JsonLd from "@/components/seo/JsonLd";
import { buildHomeJsonLd } from "@/lib/structureData/home";
import OTAChannels from "@/components/generalComponents/OTAChannels";
import ReviewChannels from "@/components/generalComponents/ReviewChannels";

type Locale = (typeof routing.locales)[number];

export const generateMetadata = createTranslatedMetadata(
  "home",
  "/",
  { absoluteTitle: true },
);

export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
const { locale } = await params;
const t = await getTranslations("HomePage");

const homeJsonLd = buildHomeJsonLd({
  locale,
  title: t("hero.title"),
  description: t("hero.description"),
});

const tRooms = await getTranslations("HomeRooms");
  
  const translatedRooms = roomConfigs.map((room) => ({
  ...room,
  title: tRooms(`roomNames.${room.id}`),
}));

const tGastronomyCard = await getTranslations({
  locale,
  namespace: "GastronomyCard",
});

const localizedGastronomyItems = gastronomyItems.map(
  ({ titleKey, ...item }) => ({
    ...item,
    title: tGastronomyCard(titleKey),
  }),
);

const newYearImages: Record<
  Locale,
  {
    desktop: string;
    mobile: string;
  }
> = {
  tr: {
    desktop: "/images/general/yilbasi.png",
    mobile: "/images/general/yilbasi-mobile.png",
  },
  en: {
    desktop: "/images/general/yilbasi-en.jpeg",
    mobile: "/images/general/yilbasi-mobile-en.jpeg",
  },
  de: {
    desktop: "/images/general/yilbasi-de.jpeg",
    mobile: "/images/general/yilbasi-mobile-de.jpeg",
  },
  ru: {
    desktop: "/images/general/yilbasi-ru.jpeg",
    mobile: "/images/general/yilbasi-mobile-ru.jpeg",
  },
};

const newYearImage = newYearImages[locale];


const slides = [
  {
  src: newYearImage.desktop,
  mobileSrc: newYearImage.mobile,
  alt: "SY Hotels - New Year",
},
  {
    src: "/images/homepage/rubby-lobi-bar-1.webp",
    mobileSrc: "/images/homepage/rubby-lobi-bar-1.webp",
    alt: "SY Hotels - Hotel view",
  },
  {
    src: "/images/homepage/rubby-lobi-bar-3.webp",
    mobileSrc: "/images/homepage/rubby-lobi-bar-3.webp",
    alt: "SY Hotels - Pool view",
  },
  {
    src: "/images/homepage/rubby-lobi-bar-7.webp",
    mobileSrc: "/images/homepage/rubby-lobi-bar-7.webp",
    alt: "SY Hotels - Beach view",
  },
];


  return (
    <main className="flex w-full flex-col items-center justify-center lg:gap-10 bg-[#f0eae5]">
      {/* Structured Data */}
    <JsonLd data={homeJsonLd} />

      {/* Main Banner */}
      <div className="w-full">
        <MainBanner slides={slides} />
        {locale !== "tr" && <ReservationWidget locale={locale} />}

        <OTAChannels locale={locale} />

      </div>

      
      {/* Particle Logo */}
      <ParticleLogo
        src="/logo/logo_favicon1.webp"
        width={135}
        height={135}
        particleGap={1}
        particleSize={0.85}
        mouseRadius={50}
        color="#877565"
      />

      <section className="w-full px-5 text-center text-[#8B7C6A] md:px-8">
        <div className="mx-auto max-w-[1100px]">
          <h1 className="text-[30px] leading-[1.2] font-normal tracking-[0.02em] md:text-[42px] lg:text-[48px]">
            {t("hero.title")}
          </h1>
          <p className="mx-auto mt-5 max-w-[900px] text-[14px] leading-[1.7] font-normal md:text-[16px]">
            {t("hero.description")}
          </p>
        </div>
      </section>

      {/* Rooms */}
     
<RoomsSection
  rooms={translatedRooms}
  title={tRooms("title")}
  description={tRooms("description")}
  discoverText={tRooms("discover")}
/>


      {/* Gastronomy */}
      <GastronomySection
        items={localizedGastronomyItems}
        title={t("gastronomy.title")}
        description={t("gastronomy.description")}
      />

      <div className="flex w-full flex-col gap-0 md:gap-20">
        {/* Pools */}
        <TextBanner
          backgroundImage={backgroundImagePools}
          span={t("pools.span")}
          header={t("pools.title")}
          text={t("pools.description")}
          buttonText={t("pools.button")}
          buttonLink="/pools"
          overlayVariant="sage"
        />

        {/* Spa & Wellness */}
        <TextBanner
          backgroundImage={backgroundImageSpa}
          span={t("spa.span")}
          header={t("spa.title")}
          text={t("spa.description")}
          buttonText={t("spa.button")}
          buttonLink="/spa-wellness"
          overlayVariant="sage"
        />

        {/* Activities & Entertainment */}
        <TextBanner
          backgroundImage={backgroundImageShows}
          span={t("entertainment.span")}
          header={t("entertainment.title")}
          text={t("entertainment.description")}
          buttonText={t("entertainment.button")}
          buttonLink="/activities"
          overlayVariant="taupe"
        />

        {/* Aquapark */}
        <TextBanner
          backgroundImage={backgroundImageAquapark}
          span={t("aquapark.span")}
          header={t("aquapark.title")}
          text={t("aquapark.description")}
          buttonText={t("aquapark.button")}
          buttonLink="/aquapark"
          overlayVariant="black"
          backgroundPosition="top"
        />

        {/* Kids Club */}
        <TextBanner
          backgroundImage={backgroundImageKids}
          slideshowImages={[
            backgroundImageKids,
            backgroundImageKids2,
            backgroundImageKids4,
            backgroundImageKids6,
          ]}
          span={t("kids.span")}
          header={t("kids.title")}
          text={t("kids.description")}
          buttonText={t("kids.button")}
          buttonLink="/kids"
          overlayVariant="sage"
        />
      </div>

      <ReviewChannels locale={locale} />

    </main>
  );
}
