import {
  CONTACT_INFO,
  FAQ_ITEMS,
  OFFER_CATALOG,
  OFFICE_LOCATIONS,
  SITE_URL,
} from "../data/siteData";

export default function StructuredData() {
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const catalogId = `${SITE_URL}/#offer-catalog`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Perioxia Technology",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.svg`,
        },
        email: CONTACT_INFO.email,
        telephone: CONTACT_INFO.phoneSchema,
        sameAs: [
          CONTACT_INFO.linkedinHref,
          "https://visiblo.in/",
          "https://crm.perioxia.com",
        ],
        owns: [
          {
            "@type": "SoftwareApplication",
            name: "Visiblo",
            url: "https://visiblo.in/",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
          },
          {
            "@type": "SoftwareApplication",
            name: "Perioxia CRM",
            url: "https://crm.perioxia.com",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
          },
        ],
        location: OFFICE_LOCATIONS.map((office) => ({
          "@type": "Place",
          name: office.label,
          address: {
            "@type": "PostalAddress",
            addressLocality: office.locality,
            addressRegion: office.region,
            addressCountry: office.country,
          },
        })),
        description:
          "Developing intelligent software infrastructure, AI visibility analytics, modular CRM platforms, and scalable data systems.",
        hasOfferCatalog: {
          "@id": catalogId,
        },
      },
      ...OFFICE_LOCATIONS.map((office) => ({
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#office-${office.id}`,
        name: office.name,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        email: CONTACT_INFO.email,
        telephone: CONTACT_INFO.phoneSchema,
        parentOrganization: {
          "@id": organizationId,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: office.locality,
          addressRegion: office.region,
          addressCountry: office.country,
        },
        areaServed: [
          "New Delhi",
          "Gurugram, Haryana",
          "Noida, Uttar Pradesh",
          "Delhi NCR",
          "India",
          "Global",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "09:30",
            closes: "18:30",
          },
        ],
      })),
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: "Perioxia Technology",
        description:
          "Intelligent Software Infrastructure: AI Systems, Data Platforms, Visiblo & Perioxia CRM.",
        publisher: {
          "@id": organizationId,
        },
        inLanguage: "en",
      },
      {
        "@type": "OfferCatalog",
        "@id": catalogId,
        name: "Perioxia Technology Software & AI Solutions",
        itemListElement: OFFER_CATALOG.map((item, index) => {
          const baseItem: Record<string, unknown> = {
            "@type": item.category,
            name: item.name,
            description: item.description,
            url: item.url,
          };

          if (item.category === "SoftwareApplication") {
            baseItem.applicationCategory =
              item.applicationCategory ?? "BusinessApplication";
            baseItem.operatingSystem = item.operatingSystem ?? "Web";
            baseItem.offers = {
              "@type": "Offer",
              url: item.url,
              availability: "https://schema.org/OnlineOnly",
            };
          }

          return {
            "@type": "Offer",
            position: index + 1,
            itemOffered: baseItem,
          };
        }),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
