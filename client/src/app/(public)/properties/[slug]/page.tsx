
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import PropertyDetailsClient from "./PropertyDetailsClient";

import PropertyStructuredData from "@/components/properties/PropertyStructuredData";

import { getPublicPropertyBySlugServer } from "@/services/public-property-server.service";

interface PropertyDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export async function generateMetadata({
  params,
}: PropertyDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;

  const property = await getPublicPropertyBySlugServer(slug);

  if (!property) {
    return {
      title: "Property Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${property.title} in ${property.location.city} | Gazelle Global Properties`;

  const description = property.description
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

  const canonicalUrl = `${SITE_URL}/properties/${property.slug}`;

  const primaryImage =
    property.images.find((image) => image.isPrimary) ||
    property.images[0];

  const imageUrl = primaryImage?.url;

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      type: "website",
      url: canonicalUrl,
      title,
      description,
      siteName: "Gazelle Global Properties",
      images: imageUrl
        ? [
            {
              url: imageUrl,
              alt: property.title,
            },
          ]
        : [],
    },

    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

export default async function PropertyDetailsPage({
  params,
}: PropertyDetailsPageProps) {
  const { slug } = await params;

  const property = await getPublicPropertyBySlugServer(slug);

  if (!property) {
    notFound();
  }

  return (
    <>
      <PropertyStructuredData property={property} />

      <PropertyDetailsClient property={property} />
    </>
  );
}
