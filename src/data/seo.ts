import { MENU_CATEGORIES, MENU_ITEMS, WHATSAPP_NUMBER } from "./kala";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://kalaroastery.id";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "KALA ROASTERY",
  legalName: "Kala Roastery Nusantara",
  tagline: "Specialty Coffee & Micro-Roastery Bandung",
  title: "KALA ROASTERY — Specialty Coffee & Micro-Roastery Bandung",
  description:
    "Seduhan lambat dari biji single origin pilihan Nusantara. Micro-roastery, slow bar manual brew, artisan pastry, dan ruang kerja nyaman di Jl. Progo, Bandung.",
  locale: "id_ID",
  language: "id",
  themeColor: "#161210",
  ogImage: "/og-image.jpg",
  phoneDisplay: "+62 812-3456-7890",
  phoneE164: `+${WHATSAPP_NUMBER}`,
  priceRange: "Rp 34.000 - Rp 52.000",
  address: {
    streetAddress: "Jl. Progo No. 28, Citarum, Kec. Bandung Wetan",
    addressLocality: "Bandung",
    addressRegion: "Jawa Barat",
    postalCode: "40115",
    addressCountry: "ID",
  },
  geo: {
    latitude: -6.9061,
    longitude: 107.6191,
  },
  sameAs: ["https://instagram.com/kalaroastery.id"],
} as const;

export function buildStructuredData() {
  const menuSections = MENU_CATEGORIES.filter((cat) => cat !== "Semua").map(
    (category) => ({
      "@type": "MenuSection",
      name: category,
      hasMenuItem: MENU_ITEMS.filter((item) => item.category === category).map(
        (item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.notes,
          image: `${SITE_URL}${item.image}`,
          offers: {
            "@type": "Offer",
            price: item.price,
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
        })
      ),
    })
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.description,
        inLanguage: "id-ID",
        publisher: {
          "@id": `${SITE_URL}/#coffeeshop`,
        },
      },
      {
        "@type": "CafeOrCoffeeShop",
        "@id": `${SITE_URL}/#coffeeshop`,
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.legalName,
        description: SITE_CONFIG.description,
        url: SITE_URL,
        telephone: SITE_CONFIG.phoneE164,
        priceRange: SITE_CONFIG.priceRange,
        servesCuisine: [
          "Specialty Coffee",
          "Indonesian Single Origin Coffee",
          "Manual Brew",
          "Artisan Pastry",
        ],
        acceptsReservations: true,
        image: [
          `${SITE_URL}${SITE_CONFIG.ogImage}`,
          `${SITE_URL}/images/hero-coffee.webp`,
          `${SITE_URL}/images/space-indoor.webp`,
          `${SITE_URL}/images/space-bar.webp`,
        ],
        address: {
          "@type": "PostalAddress",
          ...SITE_CONFIG.address,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE_CONFIG.geo.latitude,
          longitude: SITE_CONFIG.geo.longitude,
        },
        hasMap: "https://maps.google.com/?q=Jalan+Progo,+Bandung",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "07:00",
            closes: "22:00",
          },
        ],
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "Wi-Fi 150 Mbps",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Stopkontak Tiap Meja",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Area Parkir Luas",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Musala Ber-AC",
            value: true,
          },
        ],
        hasMenu: {
          "@type": "Menu",
          name: "Menu Signature Kala Roastery",
          url: `${SITE_URL}/#menu`,
          hasMenuSection: menuSections,
        },
        sameAs: [...SITE_CONFIG.sameAs],
      },
    ],
  };
}
