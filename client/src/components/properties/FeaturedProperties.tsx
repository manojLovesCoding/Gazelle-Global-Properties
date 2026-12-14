"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import PropertyCard from "@/components/properties/PropertyCard";
import { getPublicProperties } from "@/services/property.service";

import type { Property } from "@/types/property";

export default function FeaturedProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchFeaturedProperties = async () => {
      try {
        const response = await getPublicProperties({
          isFeatured: true,
          page: 1,
          limit: 3,
          sortBy: "createdAt",
          sortOrder: "desc",
        });

        if (isMounted) {
          setProperties(response.data.properties ?? []);
        }
      } catch (error) {
        console.error("Unable to load featured properties:", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchFeaturedProperties();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!isLoading && properties.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="featured-properties-heading"
      className="bg-[#F7F5EF] px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              Exceptional Properties
            </p>

            <h2
              id="featured-properties-heading"
              className="font-serif text-3xl font-medium leading-tight text-[#123C32] sm:text-4xl lg:text-5xl"
            >
              Featured Properties
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Explore a selection of properties chosen to match different
              lifestyles, aspirations and investment opportunities.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#123C32] transition hover:text-[#9A783E]"
          >
            Explore All Properties
            <ArrowRight size={17} />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                <div className="h-60 animate-pulse bg-[#E7EEE8]" />

                <div className="space-y-4 p-5">
                  <div className="h-3 w-1/3 animate-pulse rounded bg-gray-200" />
                  <div className="h-6 w-4/5 animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200" />
                  <div className="h-7 w-2/3 animate-pulse rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property, index) => (
              <PropertyCard
                key={property._id}
                property={property}
                priority={index === 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
