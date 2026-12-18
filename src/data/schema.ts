import { assetUrl, site } from "./site";

/**
 * LocalBusiness / MedicalBusiness JSON-LD.
 * Geo is the salon Maps pin at Aquitaine Plaza, not Domino’s next door.
 */
export const localBusinessJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "HealthAndBeautyBusiness"],
  "@id": `${site.url}/#business`,
  name: site.name,
  legalName: site.legalName,
  alternateName: site.shortName,
  url: site.url,
  image: assetUrl(site.ogImage),
  logo: assetUrl("/images/logo-figma.png"),
  telephone: "+1-905-824-4949",
  email: site.email,
  description: `${site.name} in Winston Churchill, Mississauga — luxury hair, beauty, and med spa services.`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Unit A01004A, 6750 Winston Churchill Blvd, Aquitaine Plaza",
    addressLocality: "Mississauga",
    addressRegion: "ON",
    postalCode: "L5N 4C4",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  hasMap: site.mapsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:30",
      closes: "18:00",
    },
  ],
  sameAs: [site.facebookUrl, site.instagramUrl],
};
