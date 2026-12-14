import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const russianSlugRedirects = [
  ["/ru/номера-делюкс", "/ru/nomera-delyuks"],
  [
    "/ru/семейные-номера-делюкс",
    "/ru/semeynye-nomera-delyuks",
  ],
  [
    "/ru/номера-делюкс-супериор",
    "/ru/nomera-delyuks-superior",
  ],
  [
    "/ru/семейные-номера-делюкс-свим-ап",
    "/ru/semeynye-nomera-delyuks-swim-up",
  ],
  [
    "/ru/номера-делюкс-свим-ап",
    "/ru/nomera-delyuks-swim-up",
  ],
  [
    "/ru/номера-делюкс-с-неглубоким-бассейном",
    "/ru/nomera-delyuks-s-neglubokim-basseynom",
  ],
  [
    "/ru/роскошные-двухуровневые-семейные-номера",
    "/ru/dvukhurovnevye-semeynye-nomera-delyuks",
  ],
  [
    "/ru/номера-делюкс-для-гостей-с-инвалидностью",
    "/ru/nomera-delyuks-dlya-gostey-s-invalidnostyu",
  ],
  ["/ru/пляж", "/ru/plyazh"],
  ["/ru/для-турагентств", "/ru/dlya-turagentstv"],
  ["/ru/контакты", "/ru/kontakty"],
  [
    "/ru/защита-персональных-данных",
    "/ru/zashchita-personalnykh-dannykh",
  ],
  ["/ru/устойчивое-развитие", "/ru/ustoychivoe-razvitie"],
  [
    "/ru/откройте-для-себя-регион",
    "/ru/otkroyte-dlya-sebya-region",
  ],
  ["/ru/общая-информация", "/ru/obshchaya-informatsiya"],
] as const;

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1600, 1920, 2048, 3840],
    qualities: [60, 75],
  },
  async redirects() {
    return [
      ...russianSlugRedirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true as const,
      })),
      {
        source:
          "/:locale(tr|en|de|ru)/bars/larimar-beach-restaurant",
        destination:
          "/:locale/restaurants/larimar-beach-restaurant",
        permanent: true,
      },
      {
  source: "/:path*",
  has: [
    {
      type: "host",
      value: "www.syhotels.com",
    },
  ],
  destination: "https://syhotels.com/:path*",
  permanent: true,
},
      {
        source: "/tr/tr-acentalar-icin",
        destination: "/tr/acentalar-icin",
        permanent: true,
      },

      {
  source: "/de/de-kontakt",
  destination: "/de/kontakt",
  statusCode: 301,
},

      {
        source: "/en/en-deluxe-swim-up-family-rooms/",
        destination: "/en/rooms/deluxe-swimup-family-rooms",
        permanent: true,
      },

      {
        source: "/en-bettelglow-patiserrie",
        destination: "/en/restaurants/bettelglow-patisserie",
        permanent: true,
      },

       {
        source: "/en/en-deluxe-suite-rooms/",
        destination: "/en/rooms/deluxe-rooms",
        permanent: true,
      },

       {
        source: "/en/en-daily-experience/",
        destination: "/en/activities-entertainment",
        permanent: true,
      },

         {
        source: "/en-daily-experience/",
        destination: "/en/activities-entertainment",
        permanent: true,
      },

         {
        source: "/tr/tr-gunluk-deneyim/",
        destination: "/tr/aktivite-eglence",
        permanent: true,
      },

           {
        source: "/tr-gunluk-deneyim/",
        destination: "/tr/aktivite-eglence",
        permanent: true,
      },
      {
  source: "/tr/tr-deluxe-engelli-odalar",
  destination: "/tr/deluxe-engelli-odalari",
  permanent: true,
},
{
  source: "/tr/tr-deluxe-odalar",
  destination: "/tr/deluxe-odalar",
  permanent: true,
},
    ];
  },
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
