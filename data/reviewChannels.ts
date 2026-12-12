export type ReviewChannel = {
  id: string;
  name: string;
  logo: string;
  href: string;
  logoWidth: number;
  logoHeight: number;
};

export const reviewChannels: ReviewChannel[] = [
  {
    id: "booking",
    name: "Booking.com",
    logo: "/images/ota/booking.svg",
    href: "https://www.booking.com/hotel/tr/sy-hotels-belek.html",
    logoWidth: 250,
    logoHeight: 145,
  },
  {
    id: "expedia",
    name: "Expedia",
    logo: "/images/ota/expedia.svg",
    href: "https://www.expedia.com/Serik-Hotels-Sy-Hotels-Belek.h112329850.Hotel-Information",
    logoWidth: 155,
    logoHeight: 135,
  },
  {
    id: "hyperguest",
    name: "HyperGuest",
    logo: "/images/ota/HyperGuest.svg",
    href: "https://www.hyperguest.com/",
    logoWidth: 230,
    logoHeight: 140,
  },
  {
    id: "agoda",
    name: "Agoda",
    logo: "/images/ota/agoda.svg",
    href: "https://www.agoda.com/sy-hotels-belek/hotel/akkinlar-tr.html",
    logoWidth: 215,
    logoHeight: 145,
  },
  {
    id: "emergingtravel",
    name: "Emerging Travel",
    logo: "/images/ota/emerging-travel.svg",
    href: "https://www.emergingtravel.com/",
    logoWidth: 200,
    logoHeight: 95,
  },
  {
    id: "tripadvisor",
    name: "Tripadvisor",
    logo: "/images/ota/tripadvisor.svg",
    href: "https://www.tripadvisor.com.tr/Hotel_Review-g7380333-d32974936-Reviews-SY_Luxury_Belek-Kadriye_Belek_Serik_District_Turkish_Mediterranean_Coast.html",
    logoWidth: 165,
    logoHeight: 105,
  },
  {
    id: "holidaycheck",
    name: "HolidayCheck",
    logo: "/images/ota/HolidayCheck.svg",
    href: "https://www.holidaycheck.de/hi/sy-luxury-belek/3c0937bc-b1d6-42a8-9280-0644000c2a43",
    logoWidth: 185,
    logoHeight: 105,
  },
  {
    id: "google",
    name: "Google",
    logo: "/images/ota/google.svg",
    href: "https://www.google.com/maps/search/?api=1&query=SY+Hotels+Luxury+Belek",
    logoWidth: 210,
    logoHeight: 115,
  },
];
