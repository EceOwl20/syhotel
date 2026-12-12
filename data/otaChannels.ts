export type OTAChannel = {
  id: string;
  name: string;
  logo: string;
  href?: string;
  logoWidth?: number;
  logoHeight?: number;
};

export const otaChannels: OTAChannel[] = [
  {
    id: "booking",
    name: "Booking.com",
    logo: "/images/ota/booking.svg",
    logoWidth: 230,
    logoHeight: 160,
    href: "https://www.booking.com/hotel/tr/sy-hotels-belek.html",
  },
  {
    id: "expedia",
    name: "Expedia",
    logo: "/images/ota/expedia.svg",
    logoWidth: 155,
    logoHeight: 120,
    href: "https://www.expedia.com/Serik-Hotels-Sy-Hotels-Belek.h112329850.Hotel-Information",
  },
//   {
//     id: "google",
//     name: "Google",
//     logo: "/images/ota/google.svg",
//     logoWidth: 200,
//     logoHeight: 100,
//   },
//   {
//     id: "tripadvisor",
//     name: "Tripadvisor",
//     logo: "/images/ota/tripadvisor.svg",
//     logoWidth: 200,
//     logoHeight: 100,
//   },
  {
    id: "hyperguest",
    name: "HyperGuest",
    logo: "/images/ota/HyperGuest.svg",
    logoWidth: 240,
    logoHeight: 150,
    // href:"https://www.hyperguest.com/tr"
  },
  {
    id: "agoda",
    name: "Agoda",
    logo: "/images/ota/agoda.svg",
    logoWidth: 200,
    logoHeight: 140,
    href: "https://www.agoda.com/sy-hotels-belek/hotel/akkinlar-tr.html",
  },
  {
    id: "emergingtravel",
    name: "Emerging Travel",
    logo: "/images/ota/emerging-travel.svg",
    logoWidth: 170,
    logoHeight: 100,
    // href:"https://www.emergingtravel.com/"
  },
];
