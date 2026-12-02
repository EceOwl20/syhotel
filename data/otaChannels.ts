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
    logoWidth: 280,
    logoHeight: 130,
  },
  {
    id: "expedia",
    name: "Expedia",
    logo: "/images/ota/expedia.svg",
    logoWidth: 225,
    logoHeight: 120,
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
    logoHeight: 120,
  },
  {
    id: "agoda",
    name: "Agoda",
    logo: "/images/ota/agoda.svg",
    logoWidth: 180,
    logoHeight: 90,
  },
  {
    id: "emergingtravel",
    name: "Emerging Travel",
    logo: "/images/ota/emerging-travel.svg",
    logoWidth: 180,
    logoHeight: 90,
  },
];