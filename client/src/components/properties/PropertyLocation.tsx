
import { ExternalLink, MapPin } from "lucide-react";

import type { PropertyLocation as PropertyLocationType } from "@/types/property";

interface PropertyLocationProps {
  location: PropertyLocationType;
}

export default function PropertyLocation({
  location,
}: PropertyLocationProps) {
  const addressParts = [
    location.address,
    location.locality,
    location.city,
    location.state,
    location.postalCode,
    location.country,
  ].filter(Boolean);

  const coordinatesAvailable =
    typeof location.latitude === "number" &&
    typeof location.longitude === "number";

  const mapQuery = coordinatesAvailable
    ? `${location.latitude},${location.longitude}`
    : addressParts.join(", ");

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  return (
    <section className="rounded-2xl border border-[#123C32]/10 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#123C32]/10">
          <MapPin className="h-5 w-5 text-[#123C32]" />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Property Address
          </p>

          <h2 className="mt-1 text-2xl font-semibold text-[#123C32]">
            Location
          </h2>
        </div>
      </div>

      <div className="rounded-xl bg-[#F7F5EF] p-5">
        <div className="flex items-start gap-3">
          <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C6A15B]" />

          <div>
            <p className="text-sm leading-7 text-gray-700">
              {addressParts.length > 0
                ? addressParts.join(", ")
                : "Location details unavailable."}
            </p>

            {coordinatesAvailable && (
              <p className="mt-2 text-xs text-gray-500">
                Coordinates: {location.latitude},{" "}
                {location.longitude}
              </p>
            )}
          </div>
        </div>
      </div>

      {addressParts.length > 0 && (
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143]"
        >
          View on Google Maps
          <ExternalLink className="h-4 w-4" />
        </a>
      )}
    </section>
  );
}
