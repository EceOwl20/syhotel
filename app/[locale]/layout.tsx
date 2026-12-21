
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { Montserrat } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";

import { routing } from "@/i18n/routing";

import Header from "@/components/generalComponents/Header";
import Footer from "@/components/generalComponents/Footer";
import MarketLiveChat from "@/components/generalComponents/MarketLiveChat";
import CookieConsent from "@/components/generalComponents/CookieConsent";
import GoogleTagManager from "@/components/generalComponents/GoogleTagManager";
import MobileBookingBar from "@/components/generalComponents/MobileBookingBar";
import CampaignPopup from "@/components/generalComponents/CampaignPopup";
import WebVitalsReporter from "@/components/analytics/WebVitalsReporter";
import WhatsAppButton from "@/components/generalComponents/WhatsAppButton";

import "../globals.css";
import BackToTop from "@/components/generalComponents/BackToTop";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
   metadataBase: new URL("https://syhotels.com"),
   
  title: {
    default: "SY Hotels Luxury Belek",
    template: "%s | SY Hotels Luxury Belek",
  },
  description: "SY Hotels Luxury Belek - Luxury Hotel Experience",
 icons: {
  icon: [
    {
      url: "/icon.webp",
      type: "image/webp",
    },
  ],
},
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

type LocaleLayoutProps = {
  children: ReactNode;
};

export default async function LocaleLayout({
  children,
}: LocaleLayoutProps) {
  const locale = await getRootLocale();

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body className={montserrat.variable}>
        <GoogleTagManager />
        <WebVitalsReporter />
        <NextIntlClientProvider>
          <Header />
          {children}
          <Footer />
          {locale === "tr" && <CampaignPopup />}
          <BackToTop />
          <Suspense fallback={null}>
            <MarketLiveChat />
          </Suspense>
          <MobileBookingBar phoneNumber="+902422054787" />
          {/* <WhatsAppButton phoneNumber="+902422054787" /> */}
          <CookieConsent />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
