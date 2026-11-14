import {
  BUSINESS_EMAIL,
  BUSINESS_LOCATION,
  BUSINESS_PHONE_DISPLAY,
  FACEBOOK_URL,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  SORTLIST_URL,
} from "@/lib/business";
import {
  SITE_CANONICAL_HOME_URL,
  SITE_NAME,
  SITE_ORIGIN,
} from "@/lib/site";
import { getCanonicalUrl } from "@/lib/seo";

const organizationId = `${SITE_ORIGIN}/#organization`;
const organizationReference = () => ({ "@id": organizationId });

export const buildOrganizationJsonLd = (description) => ({
  "@id": organizationId,
  "@type": "Organization",
  name: SITE_NAME,
  ...(description ? { description } : {}),
  url: SITE_CANONICAL_HOME_URL,
  logo: `${SITE_ORIGIN}/android-chrome-512x512.png`,
  email: BUSINESS_EMAIL,
  telephone: BUSINESS_PHONE_DISPLAY,
  sameAs: [INSTAGRAM_URL, FACEBOOK_URL, LINKEDIN_URL, GOOGLE_MAPS_URL, SORTLIST_URL],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: BUSINESS_EMAIL,
      availableLanguage: ["es", "en"],
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: BUSINESS_LOCATION.city,
    addressRegion: BUSINESS_LOCATION.region,
    addressCountry: BUSINESS_LOCATION.countryCode,
  },
});

const buildLocationServiceJsonLd = ({ city, description, name, serviceType, url }) => ({
  "@type": "Service",
  name,
  serviceType,
  description,
  url,
  provider: organizationReference(),
  areaServed: {
    "@type": "City",
    name: city,
    containedInPlace: { "@type": "State", name: "Córdoba" },
  },
});

export const buildVillaCarlosPazJsonLd = ({ locale, url }) => {
  const isEs = locale === "es";

  return buildLocationServiceJsonLd({
    city: "Villa Carlos Paz",
    description: isEs
      ? "Desarrollo web para empresas y negocios de Villa Carlos Paz."
      : "Web development for companies and businesses in Villa Carlos Paz.",
    name: isEs
      ? "Desarrollo web en Villa Carlos Paz"
      : "Web development in Villa Carlos Paz",
    serviceType: isEs ? "Desarrollo web" : "Web development",
    url,
  });
};

export const buildCordobaJsonLd = ({ locale, url }) => {
  const isEs = locale === "es";

  return buildLocationServiceJsonLd({
    city: "Córdoba",
    description: isEs
      ? "Desarrollo web para empresas, pymes y profesionales de Córdoba."
      : "Web development for companies, SMEs and professionals in Córdoba.",
    name: isEs ? "Desarrollo web en Córdoba" : "Web development in Córdoba",
    serviceType: isEs ? "Desarrollo web" : "Web development",
    url,
  });
};

export const buildWebsiteJsonLd = (options) => {
  const locale = options?.locale;
  const url = options?.url ?? SITE_CANONICAL_HOME_URL;

  return {
    "@type": "WebSite",
    name: SITE_NAME,
    url,
    ...(locale ? { inLanguage: locale } : {}),
    publisher: organizationReference(),
    ...(options?.potentialAction ? { potentialAction: options.potentialAction } : {}),
  };
};

export const buildWebPageJsonLd = ({
  type = "WebPage",
  name,
  description,
  url,
  locale,
  about,
  mainEntity,
}) => ({
  "@type": type,
  name,
  description,
  url,
  inLanguage: locale,
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: locale ? getCanonicalUrl(locale) : SITE_CANONICAL_HOME_URL,
    publisher: organizationReference(),
  },
  about,
  mainEntity,
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${SITE_ORIGIN}/android-chrome-512x512.png`,
    width: 512,
    height: 512,
  },
});

export const buildFaqPageJsonLd = (faqs) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

export const buildOfferCatalogJsonLd = (services = []) => ({
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios Synttek",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.shortLabel,
        description: service.description,
        url: service.url,
        provider: organizationReference(),
      },
    })),
  },
});

export const buildServiceJsonLd = ({ name, title, description, url }) => ({
  "@type": "Service",
  name,
  serviceType: title,
  description,
  url,
  provider: organizationReference(),
  areaServed: [
    { "@type": "Country", name: "Argentina" },
    { "@type": "AdministrativeArea", name: BUSINESS_LOCATION.region },
  ],
});

export const buildBreadcrumbJsonLd = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.item,
  })),
});

export const buildCollectionPageJsonLd = ({ name, url, description, items }) => ({
  "@type": "CollectionPage",
  name,
  url,
  description,
  mainEntity: items,
});

export const buildItemListJsonLd = (items) => ({
  "@type": "ItemList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    ...item,
  })),
});

export const buildArticleJsonLd = ({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
  authorName,
  authorUrl,
  authorSameAs,
  articleSection,
  keywords,
  locale,
  timeRequired,
}) => ({
  "@type": "Article",
  headline: title,
  description,
  url,
  image,
  datePublished,
  dateModified: dateModified ?? datePublished,
  articleSection,
  keywords,
  timeRequired,
  author: {
    "@type": "Person",
    name: authorName,
    ...(authorUrl ? { url: authorUrl } : {}),
    ...(authorSameAs?.length ? { sameAs: authorSameAs } : {}),
  },
  publisher: organizationReference(),
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": url,
  },
  inLanguage: locale,
});

export const buildCreativeWorkJsonLd = ({
  name,
  description,
  url,
  image,
  dateModified,
  locale,
}) => ({
  "@type": "CreativeWork",
  name,
  description,
  url,
  image,
  dateModified,
  author: organizationReference(),
  publisher: organizationReference(),
  inLanguage: locale,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": url,
  },
});

export const buildGraphJsonLd = (nodes) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});
