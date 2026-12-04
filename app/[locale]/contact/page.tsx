import { getTranslations, getLocale } from "next-intl/server";

import HalfImageBanner from "@/components/generalComponents/HalfImageBanner";
import ContactSection from "@/components/contact/ContactSection";
import StaticPageJsonLd from "@/components/seo/StaticPageJsonLd";
import { createTranslatedMetadata } from "@/lib/metadata";
import OTAChannels from "@/components/generalComponents/OTAChannels";
import ReviewChannels from "@/components/generalComponents/ReviewChannels";

export const generateMetadata = createTranslatedMetadata(
  "contact",
  "/contact",
);

export default async function ContactPage() {
  const t = await getTranslations("Contact");
  const locale = await getLocale();

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <StaticPageJsonLd
        metadataPage="contact"
        pathname="/contact"
        pageType="ContactPage"
      />
      

      <HalfImageBanner
        image="/images/general/genel-gorunum-1.webp"
        imageAlt="SY Hotels Luxury Belek"
        logo="/logo/logo_favicon-beyaz.webp"
        overlayOpacity={0.5}
      />

      <OTAChannels locale={locale} />

      <ContactSection
        title={t("title")}
        description={t("description")}
        address={t("address")}
        reservationLabel={t("reservation")}
         hotelPhoneLabel={t("hotelPhone")}
        mapTitle={t("mapTitle")}
      />

<ReviewChannels locale={locale} />
    </main>
  );
}
