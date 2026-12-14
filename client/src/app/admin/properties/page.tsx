"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Building2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  LoaderCircle,
  MapPin,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";

import PropertyStatusBadge from "@/components/admin/PropertyStatusBadge";

import {
  getAdminProperties,
  type AdminProperty,
  type AdminPropertyFilters,
  type AdminPropertyStatus,
} from "@/services/admin-property.service";

import type {
  PropertyCategory,
  PropertyPurpose,
  PropertyType,
} from "@/types/property";

const PROPERTY_PURPOSES: {
  value: PropertyPurpose;
  label: string;
}[] = [
  { value: "sale", label: "For Sale" },
  { value: "rent", label: "For Rent" },
  { value: "lease", label: "For Lease" },
];

const PROPERTY_CATEGORIES: {
  value: PropertyCategory;
  label: string;
}[] = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "plot", label: "Plot / Land" },
];

const PROPERTY_TYPES: {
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

const PROPERTY_STATUSES: {
  value: AdminPropertyStatus;
  label: string;
}[] = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "under_offer", label: "Under Offer" },
  { value: "sold", label: "Sold" },
  { value: "rented", label: "Rented" },
  { value: "leased", label: "Leased" },
  { value: "archived", label: "Archived" },
];

const ITEMS_PER_PAGE = 10;

const DEFAULT_FILTERS: AdminPropertyFilters = {
  page: 1,
  limit: ITEMS_PER_PAGE,
  sortBy: "createdAt",
  sortOrder: "desc",
};

const FOCUS_STYLES =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2";

const INPUT_STYLES =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10";

const formatPrice = (property: AdminProperty): string => {
  const amount = property.price.amount;
  const currency = property.price.currency || "INR";

  const formattedAmount = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

  if (property.price.frequency === "monthly") {
    return `${formattedAmount} / month`;
  }

  if (property.price.frequency === "yearly") {
    return `${formattedAmount} / year`;
  }

  return formattedAmount;
};

const formatPropertyType = (value: string): string =>
  value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<AdminProperty[]>([]);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: ITEMS_PER_PAGE,
    totalProperties: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // Filter input values.
  const [search, setSearch] = useState("");
  const [purpose, setPurpose] = useState<PropertyPurpose | "">("");
  const [category, setCategory] = useState<PropertyCategory | "">("");
  const [propertyType, setPropertyType] = useState<PropertyType | "">("");
  const [status, setStatus] = useState<AdminPropertyStatus | "">("");

  // Filters currently applied to the API request.
  const [appliedFilters, setAppliedFilters] =
    useState<AdminPropertyFilters>(DEFAULT_FILTERS);

  // A single effect owns all property fetching.
  useEffect(() => {
    let active = true;

    const fetchProperties = async () => {
      try {
        const response = await getAdminProperties(appliedFilters);

        if (!active) return;

        setProperties(response.data.properties);
        setPagination(response.data.pagination);
        setError("");
      } catch {
        if (active) {
          setError("Unable to load properties. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void fetchProperties();

    return () => {
      active = false;
    };
  }, [appliedFilters, refreshKey]);

  const handleRefresh = () => {
    setLoading(true);
    setError("");
    setRefreshKey((previous) => previous + 1);
  };

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    setAppliedFilters({
      search: search.trim() || undefined,
      purpose: purpose || undefined,
      category: category || undefined,
      propertyType: propertyType || undefined,
      status: status || undefined,
      page: 1,
      limit: ITEMS_PER_PAGE,
      sortBy: "createdAt",
      sortOrder: "desc",
    });
  };

  const handleReset = () => {
    setSearch("");
    setPurpose("");
    setCategory("");
    setPropertyType("");
    setStatus("");

    setLoading(true);
    setError("");
    setAppliedFilters({ ...DEFAULT_FILTERS });
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > pagination.totalPages || loading) return;

    setLoading(true);
    setError("");

    setAppliedFilters((previous) => ({
      ...previous,
      page,
    }));
  };

  const hasActiveFilters = Boolean(
    appliedFilters.search ||
    appliedFilters.purpose ||
    appliedFilters.category ||
    appliedFilters.propertyType ||
    appliedFilters.status,
  );

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 p-5 md:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Property Administration
          </p>

          <h2 className="text-2xl font-semibold text-[#123C32] md:text-3xl">
            Property Management
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage property listings, details, and availability.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className={`inline-flex items-center justify-center gap-2 rounded-lg border border-[#123C32]/15 bg-white px-4 py-3 text-sm font-medium text-[#123C32] transition hover:bg-[#E7EEE8] disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_STYLES}`}
          >
            <RefreshCw
              aria-hidden="true"
              className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </button>

          <Link
            href="/admin/properties/new"
            className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143] ${FOCUS_STYLES}`}
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
            Add Property
          </Link>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Properties</p>

              <p className="mt-2 text-3xl font-semibold text-[#123C32]">
                {pagination.totalProperties}
              </p>
            </div>

            <div className="rounded-xl bg-[#E7EEE8] p-3">
              <Building2
                aria-hidden="true"
                className="h-6 w-6 text-[#123C32]"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Current Page</p>

              <p className="mt-2 text-3xl font-semibold text-[#123C32]">
                {pagination.totalPages > 0
                  ? `${pagination.currentPage} / ${pagination.totalPages}`
                  : "0"}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7F5EF] p-3">
              <Filter aria-hidden="true" className="h-6 w-6 text-[#C6A15B]" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex items-center gap-2">
          <Filter aria-hidden="true" className="h-5 w-5 text-[#C6A15B]" />

          <h3 className="font-semibold text-[#123C32]">
            Search and Filter Properties
          </h3>
        </div>

        <form onSubmit={handleSearch}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Search */}
            <div className="lg:col-span-2">
              <label
                htmlFor="property-search"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Search
              </label>

              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="property-search"
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by property title or location..."
                  className={`${INPUT_STYLES} pl-10 pr-4 ${FOCUS_STYLES}`}
                />
              </div>
            </div>

            {/* Purpose */}
            <div>
              <label
                htmlFor="property-purpose"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Purpose
              </label>

              <select
                id="property-purpose"
                value={purpose}
                onChange={(event) =>
                  setPurpose(event.target.value as PropertyPurpose | "")
                }
                className={`${INPUT_STYLES} ${FOCUS_STYLES}`}
              >
                <option value="">All Purposes</option>

                {PROPERTY_PURPOSES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="property-category"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Category
              </label>

              <select
                id="property-category"
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value as PropertyCategory | "")
                }
                className={`${INPUT_STYLES} ${FOCUS_STYLES}`}
              >
                <option value="">All Categories</option>

                {PROPERTY_CATEGORIES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Property type */}
            <div>
              <label
                htmlFor="property-type"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Property Type
              </label>

              <select
                id="property-type"
                value={propertyType}
                onChange={(event) =>
                  setPropertyType(event.target.value as PropertyType | "")
                }
                className={`${INPUT_STYLES} ${FOCUS_STYLES}`}
              >
                <option value="">All Property Types</option>

                {PROPERTY_TYPES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div>
              <label
                htmlFor="property-status"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Listing Status
              </label>

              <select
                id="property-status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as AdminPropertyStatus | "")
                }
                className={`${INPUT_STYLES} ${FOCUS_STYLES}`}
              >
                <option value="">All Statuses</option>

                {PROPERTY_STATUSES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className={`inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_STYLES}`}
            >
              <Search aria-hidden="true" className="h-4 w-4" />
              Apply Filters
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className={`rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_STYLES}`}
            >
              Reset Filters
            </button>

            {hasActiveFilters && (
              <span className="text-xs text-[#C6A15B]">Filters applied</span>
            )}
          </div>
        </form>
      </div>

      {/* Property table */}
      <div className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center md:px-6">
          <div>
            <h3 className="font-semibold text-[#123C32]">All Properties</h3>

            <p className="mt-1 text-xs text-gray-500">
              {pagination.totalProperties} properties found
            </p>
          </div>

          <span className="text-xs text-gray-400">
            Showing {properties.length} of {pagination.totalProperties}
          </span>
        </div>

        {error && (
          <div
            role="alert"
            className="m-5 flex items-start gap-3 rounded-lg border border-red-100 bg-red-50 p-4"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
            />

            <div className="flex-1">
              <p className="text-sm font-medium text-red-700">{error}</p>

              <button
                type="button"
                onClick={handleRefresh}
                disabled={loading}
                className={`mt-2 text-xs font-semibold text-red-700 underline disabled:opacity-50 ${FOCUS_STYLES}`}
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div
            className="flex min-h-72 items-center justify-center"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-center gap-3 text-[#123C32]">
              <LoaderCircle
                aria-hidden="true"
                className="h-6 w-6 animate-spin"
              />

              <span className="text-sm">Loading properties...</span>
            </div>
          </div>
        ) : !error && properties.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
            <div className="mb-4 rounded-full bg-[#E7EEE8] p-4">
              <Building2
                aria-hidden="true"
                className="h-8 w-8 text-[#123C32]"
              />
            </div>

            <h4 className="font-semibold text-[#123C32]">
              No properties found
            </h4>

            <p className="mt-2 max-w-md text-sm text-gray-500">
              No properties match your current search or filters. Try changing
              your filters or create a new property.
            </p>

            <Link
              href="/admin/properties/new"
              className={`mt-5 inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143] ${FOCUS_STYLES}`}
            >
              <Plus aria-hidden="true" className="h-4 w-4" />
              Add Property
            </Link>
          </div>
        ) : !error ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] border-collapse text-left">
                <caption className="sr-only">
                  Property listings with purpose, price, status, assigned agent,
                  and management actions.
                </caption>

                <thead className="bg-[#F7F5EF]">
                  <tr className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    <th scope="col" className="px-5 py-4 md:px-6">
                      Property
                    </th>

                    <th scope="col" className="px-5 py-4">
                      Purpose / Type
                    </th>

                    <th scope="col" className="px-5 py-4">
                      Price
                    </th>

                    <th scope="col" className="px-5 py-4">
                      Status
                    </th>

                    <th scope="col" className="px-5 py-4">
                      Assigned Agent
                    </th>

                    <th scope="col" className="px-5 py-4 text-right">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {properties.map((property) => {
                    const primaryImage =
                      property.images?.find((image) => image.isPrimary) ||
                      [...(property.images || [])].sort(
                        (a, b) => a.order - b.order,
                      )[0];

                    return (
                      <tr
                        key={property._id}
                        className="transition hover:bg-[#F7F5EF]/60"
                      >
                        {/* Property details */}
                        <td className="px-5 py-4 md:px-6">
                          <div className="flex items-center gap-4">
                            <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[#E7EEE8]">
                              {primaryImage?.url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={primaryImage.url}
                                  alt={primaryImage.alt || property.title}
                                  className="h-full w-full object-cover"
                                  loading="lazy"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center">
                                  <Building2
                                    aria-hidden="true"
                                    className="h-7 w-7 text-[#123C32]/40"
                                  />
                                </div>
                              )}
                            </div>

                            <div className="min-w-0">
                              <p className="max-w-xs truncate text-sm font-semibold text-[#123C32]">
                                {property.title}
                              </p>

                              <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                <MapPin
                                  aria-hidden="true"
                                  className="h-3 w-3 shrink-0"
                                />

                                <span className="truncate">
                                  {property.location.locality
                                    ? `${property.location.locality}, `
                                    : ""}
                                  {property.location.city}
                                </span>
                              </div>

                              <p className="mt-1 text-xs text-gray-400">
                                {property.slug}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Purpose and type */}
                        <td className="px-5 py-4">
                          <p className="text-sm font-medium capitalize text-gray-700">
                            {property.purpose}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {formatPropertyType(property.propertyType)}
                          </p>
                        </td>

                        {/* Price */}
                        <td className="px-5 py-4">
                          <p className="whitespace-nowrap text-sm font-semibold text-[#123C32]">
                            {formatPrice(property)}
                          </p>

                          {property.price.negotiable && (
                            <p className="mt-1 text-xs text-gray-400">
                              Negotiable
                            </p>
                          )}
                        </td>

                        {/* Status */}
                        <td className="px-5 py-4">
                          <PropertyStatusBadge status={property.status} />
                        </td>

                        {/* Assigned agent */}
                        <td className="px-5 py-4">
                          {property.assignedAgent ? (
                            <div>
                              <p className="text-sm font-medium text-gray-700">
                                {property.assignedAgent.name}
                              </p>

                              <p className="mt-1 text-xs text-gray-400">
                                {property.assignedAgent.email}
                              </p>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400">
                              Unassigned
                            </span>
                          )}
                        </td>

                        {/* Action */}
                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/admin/properties/${property._id}`}
                            className={`inline-flex items-center gap-2 rounded-lg border border-[#123C32]/15 px-3 py-2 text-xs font-medium text-[#123C32] transition hover:bg-[#E7EEE8] ${FOCUS_STYLES}`}
                          >
                            <Eye aria-hidden="true" className="h-4 w-4" />
                            Manage
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col justify-between gap-4 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center md:px-6">
              <p className="text-xs text-gray-500">
                Page {pagination.currentPage} of {pagination.totalPages || 1}
                {" · "}
                {pagination.totalProperties} total properties
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={!pagination.hasPreviousPage || loading}
                  className={`inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS_STYLES}`}
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={!pagination.hasNextPage || loading}
                  className={`inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS_STYLES}`}
                >
                  Next
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
