
import {
  BedDouble,
  Bath,
  Maximize2,
  Car,
  Layers,
  Sofa,
  Compass,
  Building2,
} from "lucide-react";

import type { Property } from "@/types/property";

interface PropertySpecificationsProps {
  property: Property;
}

interface SpecificationItem {
  label: string;
  value: string;
  icon: React.ElementType;
}

export default function PropertySpecifications({
  property,
}: PropertySpecificationsProps) {
  const areaUnit = property.area.unit;

  const specifications: SpecificationItem[] = [];

  const addSpecification = (
    label: string,
    value: string | number | undefined,
    icon: React.ElementType,
  ) => {
    if (value !== undefined && value !== null && value !== "") {
      specifications.push({
        label,
        value: String(value),
        icon,
      });
    }
  };

  addSpecification("Bedrooms", property.bedrooms, BedDouble);
  addSpecification("Bathrooms", property.bathrooms, Bath);
  addSpecification("Balconies", property.balconies, Building2);
  addSpecification("Parking Spaces", property.parkingSpaces, Car);

  addSpecification(
    "Carpet Area",
    property.area.carpetArea !== undefined
      ? `${property.area.carpetArea.toLocaleString("en-IN")} ${areaUnit}`
      : undefined,
    Maximize2,
  );

  addSpecification(
    "Built-up Area",
    property.area.builtUpArea !== undefined
      ? `${property.area.builtUpArea.toLocaleString("en-IN")} ${areaUnit}`
      : undefined,
    Maximize2,
  );

  addSpecification(
    "Super Built-up Area",
    property.area.superBuiltUpArea !== undefined
      ? `${property.area.superBuiltUpArea.toLocaleString("en-IN")} ${areaUnit}`
      : undefined,
    Maximize2,
  );

  addSpecification(
    "Plot Area",
    property.area.plotArea !== undefined
      ? `${property.area.plotArea.toLocaleString("en-IN")} ${areaUnit}`
      : undefined,
    Maximize2,
  );

  if (property.floorNumber !== undefined) {
    addSpecification("Floor Number", property.floorNumber, Layers);
  }

  if (property.totalFloors !== undefined) {
    addSpecification("Total Floors", property.totalFloors, Layers);
  }

  if (property.furnishing) {
    addSpecification(
      "Furnishing",
      property.furnishing.replace(/_/g, " "),
      Sofa,
    );
  }

  if (property.facing) {
    addSpecification(
      "Facing Direction",
      property.facing.replace(/_/g, " "),
      Compass,
    );
  }

  if (specifications.length === 0) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-[#123C32]/10 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
          Property Details
        </p>

        <h2 className="mt-2 text-2xl font-semibold text-[#123C32]">
          Property Specifications
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Detailed information about this property.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {specifications.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-xl bg-[#F7F5EF] p-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#123C32]/10">
                <Icon className="h-5 w-5 text-[#123C32]" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-gray-500">
                  {item.label}
                </p>

                <p className="mt-1 break-words text-sm font-semibold capitalize text-[#252B27]">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
