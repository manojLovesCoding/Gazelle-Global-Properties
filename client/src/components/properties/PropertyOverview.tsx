
import {
  MapPin,
  BadgeCheck,
  Tag,
} from "lucide-react";

import type { Property } from "@/types/property";

interface PropertyOverviewProps {
  property: Property;
}

const formatPrice = (
  amount: number,
  currency: string,
) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
};

const formatLabel = (value: string) => {
  return value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export default function PropertyOverview({
  property,
}: PropertyOverviewProps) {
  const priceFrequency =
    property.price.frequency === "monthly"
      ? "/ month"
      : property.price.frequency === "yearly"
        ? "/ year"
        : "";

  return (
    <section className="rounded-2xl border border-[#123C32]/10 bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-[#123C32] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
          {property.purpose}
        </span>

        {property.isFeatured && (
          <span className="rounded-full bg-[#C6A15B]/15 px-4 py-1.5 text-xs font-semibold text-[#8A692D]">
            Featured Property
          </span>
        )}

        {property.price.negotiable && (
          <span className="rounded-full bg-[#E7EEE8] px-4 py-1.5 text-xs font-medium text-[#123C32]">
            Price Negotiable
          </span>
        )}
      </div>

      <div className="mt-6">
        <p className="text-sm font-medium text-gray-500">
          Property Price
        </p>

        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <h2 className="text-3xl font-bold text-[#123C32] md:text-4xl">
            {formatPrice(
              property.price.amount,
              property.price.currency,
            )}
          </h2>

          {priceFrequency && (
            <span className="text-sm text-gray-500">
              {priceFrequency}
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3 border-t border-[#123C32]/10 pt-6">
        <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C6A15B]" />

        <div>
          <p className="font-medium text-[#252B27]">
            {property.location.locality},{" "}
            {property.location.city}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            {property.location.state},{" "}
            {property.location.country}
            {property.location.postalCode &&
              ` - ${property.location.postalCode}`}
          </p>

          <p className="mt-2 text-sm text-gray-500">
            {property.location.address}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#123C32]/10 pt-6 sm:grid-cols-2">
        <div className="flex items-center gap-3">
          <Tag className="h-5 w-5 text-[#C6A15B]" />
          <div>
            <p className="text-xs text-gray-500">
              Property Category
            </p>
            <p className="mt-1 text-sm font-semibold text-[#252B27]">
              {formatLabel(property.category)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <BadgeCheck className="h-5 w-5 text-[#C6A15B]" />
          <div>
            <p className="text-xs text-gray-500">
              Property Type
            </p>
            <p className="mt-1 text-sm font-semibold text-[#252B27]">
              {formatLabel(property.propertyType)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
