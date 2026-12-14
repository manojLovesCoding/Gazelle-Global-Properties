import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, Bath, BedDouble, MapPin, Maximize2 } from "lucide-react";

import type { Property } from "@/types/property";

interface PropertyCardProps {
  property: Property;
  priority?: boolean;
}

const formatPrice = (amount: number, currency: string, frequency: string) => {
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

  if (frequency === "monthly") {
    return `${formatted}/month`;
  }

  if (frequency === "yearly") {
    return `${formatted}/year`;
  }

  return formatted;
};

const formatLabel = (value: string) =>
  value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export default function PropertyCard({
  property,
  priority = false,
}: PropertyCardProps) {
  const primaryImage =
    property.images.find((image) => image.isPrimary) ??
    [...property.images].sort((a, b) => a.order - b.order)[0];

  const propertyArea =
    property.area.carpetArea ??
    property.area.builtUpArea ??
    property.area.superBuiltUpArea ??
    property.area.plotArea;

  return (
    <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/properties/${property.slug}`}
        className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B]"
        aria-label={`View ${property.title}`}
      >
        <div className="relative h-60 overflow-hidden bg-[#E7EEE8]">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt || `${property.title} property`}
              fill
              priority={priority}
              loading={priority ? undefined : "lazy"}
              unoptimized
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className="flex h-full items-center justify-center text-sm text-gray-500"
              role="img"
              aria-label={`No image available for ${property.title}`}
            >
              Property image unavailable
            </div>
          )}

          <div className="absolute left-4 top-4 flex gap-2">
            <span className="rounded-full bg-[#123C32] px-3 py-1.5 text-xs font-semibold capitalize text-white">
              {formatLabel(property.purpose)}
            </span>

            {property.isFeatured && (
              <span className="rounded-full bg-[#C6A15B] px-3 py-1.5 text-xs font-semibold text-[#252B27]">
                Featured
              </span>
            )}
          </div>

          <div
            className="absolute bottom-4 right-4 rounded-full bg-white p-2 text-[#123C32] shadow-md transition group-hover:bg-[#C6A15B]"
            aria-hidden="true"
          >
            <ArrowUpRight size={19} />
          </div>
        </div>

        <div className="p-5">
          <div className="mb-2 flex items-center gap-1.5 text-sm text-gray-500">
            <MapPin
              size={15}
              className="shrink-0 text-[#C6A15B]"
              aria-hidden="true"
            />
            <span>
              {property.location.locality}, {property.location.city}
            </span>
          </div>

          <h2 className="mb-2 line-clamp-2 min-h-14 text-lg font-semibold leading-7 text-[#123C32] transition group-hover:text-[#9A783E]">
            {property.title}
          </h2>

          <p className="mb-4 text-sm text-gray-500">
            {formatLabel(property.propertyType)}
          </p>

          <div className="mb-4 flex items-center justify-between gap-2 border-b border-gray-100 pb-4">
            <p className="text-xl font-bold text-[#123C32]">
              {formatPrice(
                property.price.amount,
                property.price.currency,
                property.price.frequency,
              )}
            </p>

            {property.price.negotiable && (
              <span className="text-xs font-medium text-[#9A783E]">
                Negotiable
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-gray-600">
            {property.bedrooms !== undefined && (
              <span className="flex items-center gap-1.5">
                <BedDouble
                  size={17}
                  className="text-[#9A783E]"
                  aria-hidden="true"
                />
                {property.bedrooms} Beds
              </span>
            )}

            {property.bathrooms !== undefined && (
              <span className="flex items-center gap-1.5">
                <Bath size={17} className="text-[#9A783E]" aria-hidden="true" />
                {property.bathrooms} Baths
              </span>
            )}

            {propertyArea !== undefined && (
              <span className="flex items-center gap-1.5">
                <Maximize2
                  size={16}
                  className="text-[#9A783E]"
                  aria-hidden="true"
                />
                {propertyArea.toLocaleString("en-IN")} {property.area.unit}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
