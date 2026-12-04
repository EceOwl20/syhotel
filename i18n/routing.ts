
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["tr", "en", "de", "ru"],

  defaultLocale: "tr",

  localePrefix: "always",

  pathnames: {
    "/": "/",

    "/offers": {
      tr: "/offers",
      en: "/offers",
      de: "/angebote",
      ru: "/predlozheniya",
    },

    // Deluxe Rooms
    "/rooms/deluxe-rooms": {
      tr: "/deluxe-odalar",
      en: "/rooms/deluxe-rooms",
      de: "/deluxe-zimmer",
      ru: "/nomera-delyuks",
    },

    // Deluxe Family Rooms
    "/rooms/deluxe-family-rooms": {
      tr: "/deluxe-aile-odalari",
      en: "/rooms/deluxe-family-rooms",
      de: "/deluxe-familienzimmer",
      ru: "/semeynye-nomera-delyuks",
    },

    // Deluxe Superior Rooms
    "/rooms/deluxe-superior-rooms": {
      tr: "/deluxe-superior-odalar",
      en: "/rooms/deluxe-superior-rooms",
      de: "/deluxe-superior-zimmer",
      ru: "/nomera-delyuks-superior",
    },

    // Deluxe Swim-Up Family Rooms
    "/rooms/deluxe-swimup-family-rooms": {
      tr: "/deluxe-swimup-aile-odalari",
      en: "/rooms/deluxe-swimup-family-rooms",
      de: "/deluxe-swimup-familienzimmer",
      ru: "/semeynye-nomera-delyuks-swim-up",
    },

    // Deluxe Swim-Up Rooms
    "/rooms/deluxe-swimup-rooms": {
      tr: "/deluxe-swimup-odalar",
      en: "/rooms/deluxe-swimup-rooms",
      de: "/deluxe-swimup-zimmer",
      ru: "/nomera-delyuks-swim-up",
    },

    // Deluxe Shallow Pool Rooms
    "/rooms/deluxe-shallow-pool-rooms": {
      tr: "/deluxe-sig-havuzlu-odalar",
      en: "/rooms/deluxe-shallow-pool-rooms",
      de: "/deluxe-zimmer-mit-flachwasserpool",
      ru: "/nomera-delyuks-s-neglubokim-basseynom",
    },

    // Deluxe Duplex Family Rooms
    "/rooms/deluxe-duplex-family-rooms": {
      tr: "/deluxe-dubleks-aile-odalari",
      en: "/rooms/deluxe-duplex-family-rooms",
      de: "/deluxe-duplex-familien-zimmer",
      ru: "/dvukhurovnevye-semeynye-nomera-delyuks",
    },

    // Deluxe Accessible Rooms
    "/rooms/deluxe-handicap-rooms": {
      tr: "/deluxe-engelli-odalari",
      en: "/rooms/deluxe-handicap-rooms",
      de: "/barrierefreie-deluxe-zimmer",
      ru: "/nomera-delyuks-dlya-gostey-s-invalidnostyu",
    },

    // Dynamic fallback
    "/rooms/[slug]": "/rooms/[slug]",

  // Mevcut 8 oda tanımın burada kalacak.

  // General pages
  "/pools": {
  tr: "/havuzlar",
  en: "/pools",
  de: "/schwimmbader",
  ru: "/pools",
},

"/aquapark": {
  tr: "/aquapark",
  en: "/aquapark",
  de: "/aquapark",
  ru: "/aquapark",
},

  "/beach": {
  tr: "/sahil",
  en: "/beach",
  de: "/strand",
  ru: "/plyazh",
},

 "/activities": {
  tr: "/aktivite-eglence",
  en: "/activities-entertainment",
  de: "/aktivitaeten-unterhaltung",
  ru: "/razvlecheniya-i-aktivnosti",
},

  "/kids": {
  tr: "/cocuklar-icin",
  en: "/for-children",
  de: "/fuer-kinder",
  ru: "/dlya-detey",
},

  // Gastronomy
  "/bars": "/bars",
  "/restaurants": "/restaurants",
  "/court": "/court",
  "/restoran": "/restoran",
  "/pastane": "/pastane",

  
  "/agencies": {
  tr: "/acentalar-icin",
  en: "/for-agencies",
  de: "/fuer-reisebueros",
  ru: "/dlya-turagentstv",
},

 "/contact": {
  tr: "/iletisim",
  en: "/contact",
  de: "/kontakt",
  ru: "/kontakty",
},

 "/kvkk": {
  tr: "/kisisel-verilerin-korunmasi",
  en: "/personal-data-protection",
  de: "/schutz-personenbezogener-daten",
  ru: "/zashchita-personalnykh-dannykh",
},

  "/sustainability": {
  tr: "/surdurulebilirlik",
  en: "/sustainability",
  de: "/nachhaltigkeit",
  ru: "/ustoychivoe-razvitie",
},
  "/explore-region": {
  tr: "/bolgeyi-kesfedin",
  en: "/explore-region",
  de: "/region-entdecken",
  ru: "/otkroyte-dlya-sebya-region",
},


  "/bars/[slug]": "/bars/[slug]",
  "/restaurants/[slug]": "/restaurants/[slug]",

  "/spa-wellness": {
  tr: "/spa-wellness",
  en: "/spa-wellness",
  de: "/spa-wellness",
  ru: "/spa-wellness",
},

"/general-information": {
  tr: "/genel-bilgilendirme",
  en: "/general-information",
  de: "/allgemeine-informationen",
  ru: "/obshchaya-informatsiya",
},

"/reservation": {
  tr: "/rezervasyon",
  en: "/reservation",
  de: "/reservierung",
  ru: "/bronirovanie",
},
"/basket": {
  tr: "/sepet",
  en: "/basket",
  de: "/warenkorb",
  ru: "/korzina",
},
"/thank-you": {
  tr: "/tesekkur",
  en: "/thank-you",
  de: "/danke",
  ru: "/spasibo",
},

  },
});
