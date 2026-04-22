type PageMetaInput = {
  title: string;
  description: string;
  image: string;
};

export const SITE_NAME = "Nanu's Food Factory";

export const DEFAULT_DESCRIPTION =
  "Comforting Bengali home cooking in Bashundhara, Dhaka. Discover khichuri, kala bhuna, bhorta, thali and sweet finishes at Nanu's Food Factory.";

export function buildPageMeta({ title, description, image }: PageMetaInput) {
  const fullTitle = title === SITE_NAME ? SITE_NAME : `${title} | ${SITE_NAME}`;

  return [
    { title: fullTitle },
    { name: "description", content: description },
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
