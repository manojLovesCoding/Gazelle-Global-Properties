"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  LoaderCircle,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import PropertyCard from "@/components/properties/PropertyCard";
import { usePublicSettings } from "@/components/layout/PublicSettingsProvider";
import { getPublicProperties } from "@/services/property.service";

import type {
  Property,
  PropertyCategory,
  PropertyPagination,
  PropertyPurpose,
  PropertyType,
  PublicPropertyFilters,
} from "@/types/property";

interface FilterForm {
  search: string;
  purpose: string;
  category: string;
  propertyType: string;
  city: string;
  locality: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  sortBy: "createdAt" | "price";
  sortOrder: "asc" | "desc";
}

const initialForm: FilterForm = {
  search: "",
  purpose: "",
  category: "",
  propertyType: "",
  city: "Bengaluru",
  locality: "",
  minPrice: "",
  maxPrice: "",
  bedrooms: "",
  sortBy: "createdAt",
  sortOrder: "desc",
};

const validCategories: PropertyCategory[] = [
  "residential",
  "commercial",
  "plot",
];

const propertyTypes: {
  value: PropertyType;
  label: string;
}[] = [
  { value: "apartment", label: "Apartment" },
  { value: "independent_house", label: "Independent House" },
  { value: "villa", label: "Villa" },
  { value: "penthouse", label: "Penthouse" },
  { value: "studio", label: "Studio" },
  { value: "builder_floor", label: "Builder Floor" },
  { value: "office", label: "Office" },
  { value: "retail_shop", label: "Retail Shop" },
  { value: "showroom", label: "Showroom" },
  { value: "warehouse", label: "Warehouse" },
  { value: "industrial", label: "Industrial" },
  { value: "coworking_space", label: "Coworking Space" },
  { value: "residential_plot", label: "Residential Plot" },
  { value: "commercial_plot", label: "Commercial Plot" },
  { value: "agricultural_land", label: "Agricultural Land" },
  { value: "other", label: "Other" },
];

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#252B27] outline-none transition focus:border-[#C6A15B] focus:ring-2 focus:ring-[#C6A15B]/20";

const labelClass = "mb-2 block text-sm font-medium text-[#252B27]";

const parseOptionalNumber = (value: string): number | undefined => {
  if (!value.trim()) return undefined;

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : undefined;
};

function PropertiesPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { settings } = usePublicSettings();

  const companyName =
    settings?.companyProfile.companyName?.trim() || "Gazelle Global Properties";

  const companyDescription =
    settings?.companyProfile.description?.trim() ||
    `Explore carefully presented residential and commercial properties with ${companyName}.`;

  const city = settings?.businessContact.city?.trim() || "Bengaluru";

  const state = settings?.businessContact.state?.trim() || "Karnataka";

  const locationLabel = [city, state].filter(Boolean).join(", ");

  const requestedCategory = searchParams.get("category");
  const requestedCity = searchParams.get("city")?.trim() || "";
  const requestedLocality = searchParams.get("locality")?.trim() || "";

  const initialCategory = validCategories.includes(
    requestedCategory as PropertyCategory,
  )
    ? (requestedCategory as PropertyCategory)
    : "";

  const initialCity =
    requestedCity.length >= 2 && requestedCity.length <= 100
      ? requestedCity
      : "Bengaluru";

  const initialLocality =
    requestedLocality.length >= 2 && requestedLocality.length <= 100
      ? requestedLocality
      : "";

  const [form, setForm] = useState<FilterForm>(() => ({
    ...initialForm,
    city: initialCity,
    locality: initialLocality,
    category: initialCategory,
  }));

  const [filters, setFilters] = useState<PublicPropertyFilters>(() => ({
    page: 1,
    limit: 12,
    sortBy: "createdAt",
    sortOrder: "desc",
    city: initialCity,
    ...(initialLocality ? { locality: initialLocality } : {}),
    ...(initialCategory ? { category: initialCategory } : {}),
  }));

  const [properties, setProperties] = useState<Property[]>([]);
  const [pagination, setPagination] = useState<PropertyPagination | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const fetchProperties = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPublicProperties(filters);

        if (!isActive) return;

        setProperties(response.data.properties);
        setPagination(response.data.pagination);
      } catch {
        if (!isActive) return;

        setError("We couldn't load properties right now. Please try again.");
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    void fetchProperties();

    return () => {
      isActive = false;
    };
  }, [filters]);

  const updateForm = (field: keyof FilterForm, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const minPrice = parseOptionalNumber(form.minPrice);
    const maxPrice = parseOptionalNumber(form.maxPrice);

    if (
      minPrice !== undefined &&
      maxPrice !== undefined &&
      minPrice > maxPrice
    ) {
      setError("Minimum price cannot exceed maximum price.");
      return;
    }

    const nextFilters: PublicPropertyFilters = {
      page: 1,
      limit: 12,
      sortBy: form.sortBy,
      sortOrder: form.sortOrder,
    };

    if (form.search.trim()) {
      nextFilters.search = form.search.trim();
    }

    if (form.purpose) {
      nextFilters.purpose = form.purpose as PropertyPurpose;
    }

    if (form.category) {
      nextFilters.category = form.category as PropertyCategory;
    }

    if (form.propertyType) {
      nextFilters.propertyType = form.propertyType as PropertyType;
    }

    if (form.city.trim()) {
      nextFilters.city = form.city.trim();
    }

    if (form.locality.trim()) {
      nextFilters.locality = form.locality.trim();
    }

    if (minPrice !== undefined) {
      nextFilters.minPrice = minPrice;
    }

    if (maxPrice !== undefined) {
      nextFilters.maxPrice = maxPrice;
    }

    const bedrooms = parseOptionalNumber(form.bedrooms);

    if (bedrooms !== undefined) {
      nextFilters.bedrooms = bedrooms;
    }

    setFilters(nextFilters);
  };

  const clearFilters = () => {
    setForm({
      ...initialForm,
      city,
    });

    setFilters({
      page: 1,
      limit: 12,
      sortBy: "createdAt",
      sortOrder: "desc",
      city,
    });

    if (
      searchParams.has("category") ||
      searchParams.has("city") ||
      searchParams.has("locality")
    ) {
      router.replace("/properties", { scroll: false });
    }
  };

  const changePage = (page: number) => {
    setFilters((previous) => ({
      ...previous,
      page,
    }));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen bg-[#F7F5EF]">
      {/* Page Heading */}
      <section className="bg-[#123C32] px-6 py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
            Find Your Perfect Property
          </p>

          <h1 className="font-serif text-4xl leading-tight md:text-5xl">
            Discover Properties
            <br />
            <span className="text-[#D8BC83]">That Feel Like Home.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
            {companyDescription}
          </p>

          <p className="mt-3 text-sm text-white/60">
            Explore properties in {locationLabel}.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[290px_1fr]">
            {/* Filters */}
            <aside className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-[#123C32]">
                  <SlidersHorizontal size={19} className="text-[#C6A15B]" />
                  Filters
                </h2>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-[#9A783E] hover:underline"
                >
                  Clear All
                </button>
              </div>

              <form onSubmit={handleSearch} className="space-y-5">
                {/* Search */}
                <div>
                  <label htmlFor="property-search" className={labelClass}>
                    Search Properties
                  </label>

                  <div className="relative">
                    <Search
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="property-search"
                      type="search"
                      placeholder="Property name or location"
                      value={form.search}
                      onChange={(event) =>
                        updateForm("search", event.target.value)
                      }
                      className={`${inputClass} pl-10`}
                      maxLength={150}
                    />
                  </div>
                </div>

                {/* Purpose */}
                <div>
                  <label htmlFor="purpose" className={labelClass}>
                    Property Purpose
                  </label>

                  <select
                    id="purpose"
                    value={form.purpose}
                    onChange={(event) =>
                      updateForm("purpose", event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">All Purposes</option>
                    <option value="sale">Buy</option>
                    <option value="rent">Rent</option>
                    <option value="lease">Lease</option>
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label htmlFor="category" className={labelClass}>
                    Property Category
                  </label>

                  <select
                    id="category"
                    value={form.category}
                    onChange={(event) =>
                      updateForm("category", event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">All Categories</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="plot">Plots &amp; Land</option>
                  </select>
                </div>

                {/* Property Type */}
                <div>
                  <label htmlFor="property-type" className={labelClass}>
                    Property Type
                  </label>

                  <select
                    id="property-type"
                    value={form.propertyType}
                    onChange={(event) =>
                      updateForm("propertyType", event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">All Property Types</option>

                    {propertyTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* City */}
                <div>
                  <label htmlFor="city" className={labelClass}>
                    City
                  </label>

                  <input
                    id="city"
                    type="text"
                    value={form.city}
                    onChange={(event) => updateForm("city", event.target.value)}
                    className={inputClass}
                    maxLength={100}
                    minLength={2}
                  />
                </div>

                {/* Locality */}
                <div>
                  <label htmlFor="locality" className={labelClass}>
                    Locality
                  </label>

                  <input
                    id="locality"
                    type="text"
                    placeholder="e.g. Whitefield"
                    value={form.locality}
                    onChange={(event) =>
                      updateForm("locality", event.target.value)
                    }
                    className={inputClass}
                    maxLength={100}
                    minLength={2}
                  />
                </div>

                {/* Price Range */}
                <div>
                  <label className={labelClass}>Price Range (₹)</label>

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      min="0"
                      placeholder="Minimum"
                      aria-label="Minimum price"
                      value={form.minPrice}
                      onChange={(event) =>
                        updateForm("minPrice", event.target.value)
                      }
                      className={inputClass}
                    />

                    <input
                      type="number"
                      min="0"
                      placeholder="Maximum"
                      aria-label="Maximum price"
                      value={form.maxPrice}
                      onChange={(event) =>
                        updateForm("maxPrice", event.target.value)
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Bedrooms */}
                <div>
                  <label htmlFor="bedrooms" className={labelClass}>
                    Bedrooms
                  </label>

                  <select
                    id="bedrooms"
                    value={form.bedrooms}
                    onChange={(event) =>
                      updateForm("bedrooms", event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">Any Bedrooms</option>

                    <option value="0">Studio / 0</option>
                    {[1, 2, 3, 4, 5, 6].map((number) => (
                      <option key={number} value={number}>
                        {number}+ Bedrooms
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sorting */}
                <div>
                  <label htmlFor="sort" className={labelClass}>
                    Sort Properties
                  </label>

                  <select
                    id="sort"
                    value={`${form.sortBy}-${form.sortOrder}`}
                    onChange={(event) => {
                      const [sortBy, sortOrder] = event.target.value.split(
                        "-",
                      ) as ["createdAt" | "price", "asc" | "desc"];

                      setForm((previous) => ({
                        ...previous,
                        sortBy,
                        sortOrder,
                      }));
                    }}
                    className={inputClass}
                  >
                    <option value="createdAt-desc">Newest First</option>
                    <option value="createdAt-asc">Oldest First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123C32] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1B5143]"
                >
                  <Search size={17} />
                  Apply Filters
                </button>
              </form>
            </aside>

            {/* Property Results */}
            <div>
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-2xl font-semibold text-[#123C32]">
                    Available Properties
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {pagination
                      ? `${pagination.total} properties found`
                      : "Explore our property collection"}
                  </p>
                </div>

                {pagination && (
                  <p className="text-sm text-gray-500">
                    Page {pagination.page} of{" "}
                    {Math.max(pagination.totalPages, 1)}
                  </p>
                )}
              </div>

              {/* Error */}
              {error && (
                <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}

                  <button
                    type="button"
                    onClick={() => setFilters((previous) => ({ ...previous }))}
                    className="ml-2 font-semibold underline"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* Loading */}
              {loading ? (
                <div className="flex min-h-80 flex-col items-center justify-center gap-4">
                  <LoaderCircle
                    size={36}
                    className="animate-spin text-[#C6A15B]"
                  />

                  <p className="text-sm text-gray-500">
                    Finding properties for you...
                  </p>
                </div>
              ) : properties.length > 0 ? (
                <>
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {properties.map((property, index) => (
                      <PropertyCard
                        key={property._id}
                        property={property}
                        priority={index === 0}
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  {pagination && pagination.totalPages > 1 && (
                    <div className="mt-12 flex items-center justify-center gap-5">
                      <button
                        type="button"
                        disabled={!pagination.hasPreviousPage}
                        onClick={() => changePage(pagination.page - 1)}
                        className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-[#123C32] transition hover:border-[#C6A15B] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ArrowLeft size={16} />
                        Previous
                      </button>

                      <span className="text-sm text-gray-500">
                        {pagination.page} / {pagination.totalPages}
                      </span>

                      <button
                        type="button"
                        disabled={!pagination.hasNextPage}
                        onClick={() => changePage(pagination.page + 1)}
                        className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-[#123C32] transition hover:border-[#C6A15B] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Next
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                !error && (
                  <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 text-center">
                    <Search size={38} className="mb-4 text-[#C6A15B]" />

                    <h3 className="text-xl font-semibold text-[#123C32]">
                      No Properties Found
                    </h3>

                    <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                      We couldn&apos;t find properties matching your search. Try
                      changing your filters or clearing them to explore all
                      available properties.
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-6 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1B5143]"
                    >
                      Clear Filters
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function PropertiesPageFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F5EF]">
      <LoaderCircle size={36} className="animate-spin text-[#C6A15B]" />
    </main>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<PropertiesPageFallback />}>
      <PropertiesPageContent />
    </Suspense>
  );
}
