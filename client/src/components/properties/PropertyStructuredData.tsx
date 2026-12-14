
import type { Property } from "@/types/property";

interface PropertyStructuredDataProps {
  property: Property;
}

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export default function PropertyStructuredData({
  property,
}: PropertyStructuredDataProps) {
  const propertyUrl = `${SITE_URL}/properties/${property.slug}`;

  const primaryImage =
    property.images.find((image) => image.isPrimary) ||
    property.images[0];

  const businessFunction =
    property.purpose === "sale"
      ? "https://schema.org/Sell"
      : "https://schema.org/LeaseOut";

  const address = {
    "@type": "PostalAddress",
    streetAddress: property.location.address,
    addressLocality: property.location.locality,
    addressRegion: property.location.state,
    postalCode: property.location.postalCode || undefined,
    addressCountry: property.location.country,
  };

  const location = {
    "@type": "Place",
    address,
    ...(typeof property.location.latitude === "number" &&
    typeof property.location.longitude === "number"
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: property.location.latitude,
            longitude: property.location.longitude,
          },
        }
      : {}),
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description,
    url: propertyUrl,
    ...(primaryImage?.url
      ? {
          image: property.images
            .filter((image) => Boolean(image.url))
            .map((image) => image.url),
        }
      : {}),
    ...(property.publishedAt
      ? { datePosted: property.publishedAt }
      : {}),
    contentLocation: location,
    offers: {
      "@type": "Offer",
      businessFunction,
      price: property.price.amount,
      priceCurrency: property.price.currency,
      availability: "https://schema.org/InStock",
      url: propertyUrl,
      itemOffered: {
        "@type": "Accommodation",
        name: property.title,
        description: property.description,
        address,
      },
      ...(property.price.frequency !== "one_time"
        ? {
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: property.price.amount,
              priceCurrency: property.price.currency,
              unitText:
                property.price.frequency === "monthly"
                  ? "MONTH"
                  : "YEAR",
            },
          }
        : {}),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
