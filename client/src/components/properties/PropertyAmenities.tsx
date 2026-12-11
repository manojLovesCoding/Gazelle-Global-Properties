
import { Check, Sparkles } from "lucide-react";

interface PropertyAmenitiesProps {
  amenities: string[];
}

export default function PropertyAmenities({
  amenities,
}: PropertyAmenitiesProps) {
  if (!amenities || amenities.length === 0) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-[#123C32]/10 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#123C32]/10">
          <Sparkles className="h-5 w-5 text-[#123C32]" />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Property Features
          </p>

          <h2 className="mt-1 text-2xl font-semibold text-[#123C32]">
            Amenities & Facilities
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {amenities.map((amenity, index) => (
          <div
            key={`${amenity}-${index}`}
            className="flex items-center gap-3 rounded-xl border border-[#123C32]/10 bg-[#F7F5EF]/50 px-4 py-3"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#123C32]/10">
              <Check className="h-4 w-4 text-[#123C32]" />
            </div>

            <span className="text-sm font-medium text-gray-700">
              {amenity}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
