
import {getLocale } from "next-intl/server";
import HalfImageBanner from "@/components/generalComponents/HalfImageBanner";
import GeneralInformationContent from "@/components/generalInformation/GeneralInformationContent";
import StaticPageJsonLd from "@/components/seo/StaticPageJsonLd";
import { createTranslatedMetadata } from "@/lib/metadata";
import OTAChannels from "@/components/generalComponents/OTAChannels";
import ReviewChannels from "@/components/generalComponents/ReviewChannels";

export const generateMetadata = createTranslatedMetadata(
  "generalInformation",
  "/general-information",
);

export default async function GeneralInformationPage() {
   const locale = await getLocale();

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <StaticPageJsonLd
        metadataPage="generalInformation"
        pathname="/general-information"
        pageType="AboutPage"
      />

      <HalfImageBanner
        image="/images/general/maldiv-havuz-2.webp"
        overlayOpacity={0.45}
        showGradient
        gradientColor="#948475"
        gradientOpacity={1}
      />

       <OTAChannels locale={locale} />

      <GeneralInformationContent />

       <ReviewChannels locale={locale} />
    </main>
  );
}
