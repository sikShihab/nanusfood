type PageMetaInput = {
  title: string;
  description: string;
  image: string;
};

export const SITE_NAME = "Nanu's Food Factory";
export const SITE_TAGLINE = "Cooked the way Nanu would.";
export const BRAND_TITLE = `${SITE_NAME} - ${SITE_TAGLINE}`;
export const LOGO_PATH = "/nanu-logo.jpg";
export const REMOTE_LOGO_URL =
  "https://www.photo-pick.com/online/api/v1/albums/c03f210f-db3f-4636-a792-0bceb3904128.jpg";
export const FOODPANDA_URL = "https://www.foodpanda.com.bd/restaurant/way7/nanus-food-factory-way7";
export const SEARCH_KEYWORDS = [
  "Nanu's Food Factory",
  "Nanu's Kitchen",
  "nanuskitchen",
  "nanusfoodfactory",
  "nanusfood",
  "khichuri",
  "khichuri in Bashundhara",
  "Bangla food Bashundhara",
  "Bengali food Bashundhara",
  "Bangla food in Bashundhara",
  "Bashundhara restaurant",
  "Bengali restaurant Dhaka",
] as const;

export const DEFAULT_DESCRIPTION =
  "Official website of Nanu's Food Factory, a Bangla food restaurant in Bashundhara, Dhaka known for khichuri, bhorta, kala bhuna, thali, and home delivery.";

export const RESTAURANT_STRUCTURED_DATA = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE_NAME,
  alternateName: "Nanu's Kitchen",
  image: [REMOTE_LOGO_URL],
  logo: REMOTE_LOGO_URL,
  description: DEFAULT_DESCRIPTION,
  telephone: "+8801754500400",
  priceRange: "৳200-400",
  servesCuisine: ["Bengali", "Bangladeshi", "Bangla food"],
  menu: FOODPANDA_URL,
  sameAs: [FOODPANDA_URL],
  keywords: SEARCH_KEYWORDS.join(", "),
  address: {
    "@type": "PostalAddress",
    streetAddress: "532 Evercare Hospital Rd",
    addressLocality: "Dhaka",
    postalCode: "1229",
    addressCountry: "BD",
  },
  areaServed: ["Bashundhara", "Vatara", "Dhaka"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "12:00:00",
      closes: "23:00:00",
    },
  ],
});

export function buildPageMeta({ title, description, image }: PageMetaInput) {
  const fullTitle = title === BRAND_TITLE ? BRAND_TITLE : `${title} | ${BRAND_TITLE}`;

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { name: "keywords", content: SEARCH_KEYWORDS.join(", ") },
    { name: "robots", content: "index, follow" },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { property: "og:image", content: image },
    { name: "twitter:image", content: image },
  ];
}
