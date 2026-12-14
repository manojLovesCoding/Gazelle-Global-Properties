"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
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
  RefreshCw,
  Search,
} from "lucide-react";

import PropertyStatusBadge from "@/components/admin/PropertyStatusBadge";

import {
  getAgentProperties,
  type AgentProperty,
  type AgentPropertyFilters,
  type AgentPropertyStatus,
} from "@/services/agent-property.service";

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
  value: AgentPropertyStatus;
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

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-[#252B27] outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2";

const formatPrice = (property: AgentProperty): string => {
  const amount = property.price.amount;
  const currency = property.price.currency || "INR";

  let formattedAmount: string;

  try {
    formattedAmount = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    formattedAmount = `${currency} ${new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(amount)}`;
  }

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

const getPrimaryImage = (property: AgentProperty) => {
  return (
    property.images?.find((image) => image.isPrimary) ||
    [...(property.images || [])].sort((a, b) => a.order - b.order)[0]
  );
};

const initialFilters: AgentPropertyFilters = {
  page: 1,
  limit: ITEMS_PER_PAGE,
  sortBy: "createdAt",
  sortOrder: "desc",
};

export default function AgentPropertiesPage() {
  const [properties, setProperties] = useState<AgentProperty[]>([]);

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

  const [search, setSearch] = useState("");
  const [purpose, setPurpose] = useState<PropertyPurpose | "">("");
  const [category, setCategory] = useState<PropertyCategory | "">("");
  const [propertyType, setPropertyType] = useState<PropertyType | "">("");
  const [status, setStatus] = useState<AgentPropertyStatus | "">("");

  const [appliedFilters, setAppliedFilters] =
    useState<AgentPropertyFilters>(initialFilters);

  const requestIdRef = useRef(0);

  useEffect(() => {
    let active = true;
    const requestId = ++requestIdRef.current;

    const fetchProperties = async () => {
      try {
        setError("");

        const response = await getAgentProperties(appliedFilters);

        if (!active || requestId !== requestIdRef.current) return;

        setProperties(response.data.properties);
        setPagination(response.data.pagination);
      } catch {
        if (active && requestId === requestIdRef.current) {
          setError("Unable to load your properties. Please try again.");
        }
      } finally {
        if (active && requestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    };

    void fetchProperties();

    return () => {
      active = false;
    };
  }, [appliedFilters]);

  const loadProperties = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    try {
      setLoading(true);
      setError("");

      const response = await getAgentProperties(appliedFilters);

      if (requestId !== requestIdRef.current) return;

      setProperties(response.data.properties);
      setPagination(response.data.pagination);
    } catch {
      if (requestId === requestIdRef.current) {
        setError("Unable to load your properties. Please try again.");
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [appliedFilters]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setLoading(true);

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

    setError("");
    setLoading(true);

    setAppliedFilters({ ...initialFilters });
  };

  const handlePageChange = (page: number) => {
    if (
      loading ||
      page < 1 ||
      page > pagination.totalPages ||
      page === pagination.currentPage
    ) {
      return;
    }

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
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Agent Workspace
          </p>

          <h2 className="text-2xl font-semibold text-[#123C32] md:text-3xl">
            My Properties
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            View and manage properties assigned to you.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadProperties()}
          disabled={loading}
          className={`inline-flex items-center justify-center gap-2 rounded-lg border border-[#123C32]/15 bg-white px-4 py-3 text-sm font-medium text-[#123C32] transition hover:bg-[#E7EEE8] disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
        >
          <RefreshCw
            aria-hidden="true"
            className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">My Properties</p>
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

      <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex items-center gap-2">
          <Filter aria-hidden="true" className="h-5 w-5 text-[#C6A15B]" />
          <h3 className="font-semibold text-[#123C32]">
            Search and Filter My Properties
          </h3>
        </div>

        <form onSubmit={handleSearch}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <label
                htmlFor="agent-property-search"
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
                  id="agent-property-search"
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  maxLength={150}
                  placeholder="Search by property title or location..."
                  className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm text-[#252B27] outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10 focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="agent-property-purpose"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Purpose
              </label>

              <select
                id="agent-property-purpose"
                value={purpose}
                onChange={(event) =>
                  setPurpose(event.target.value as PropertyPurpose | "")
                }
                className={inputClass}
              >
                <option value="">All Purposes</option>
                {PROPERTY_PURPOSES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="agent-property-category"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Category
              </label>

              <select
                id="agent-property-category"
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value as PropertyCategory | "")
                }
                className={inputClass}
              >
                <option value="">All Categories</option>
                {PROPERTY_CATEGORIES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="agent-property-type"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Property Type
              </label>

              <select
                id="agent-property-type"
                value={propertyType}
                onChange={(event) =>
                  setPropertyType(event.target.value as PropertyType | "")
                }
                className={inputClass}
              >
                <option value="">All Property Types</option>
                {PROPERTY_TYPES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="agent-property-status"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Listing Status
              </label>

              <select
                id="agent-property-status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as AgentPropertyStatus | "")
                }
                className={inputClass}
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
              className={`inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
            >
              <Search aria-hidden="true" className="h-4 w-4" />
              Apply Filters
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className={`rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
            >
              Reset Filters
            </button>

            {hasActiveFilters && (
              <span className="text-xs text-[#C6A15B]" role="status">
                Filters applied
              </span>
            )}
          </div>
        </form>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center md:px-6">
          <div>
            <h3 className="font-semibold text-[#123C32]">
              Assigned Properties
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              {pagination.totalProperties} assigned properties found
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
                onClick={() => void loadProperties()}
                disabled={loading}
                className={`mt-2 text-xs font-semibold text-red-700 underline disabled:opacity-50 ${focusRing}`}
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
              <span className="text-sm">Loading your properties...</span>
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
              No assigned properties found
            </h4>

            <p className="mt-2 max-w-md text-sm text-gray-500">
              You currently have no properties matching your search or filters.
              Please contact your administrator if you expect a property to be
              assigned to you.
            </p>
          </div>
        ) : !error ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-left">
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
                    <th scope="col" className="px-5 py-4 text-right">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {properties.map((property) => {
                    const primaryImage = getPrimaryImage(property);

                    return (
                      <tr
                        key={property._id}
                        className="transition hover:bg-[#F7F5EF]/60"
                      >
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

                        <td className="px-5 py-4">
                          <p className="text-sm font-medium capitalize text-gray-700">
                            {property.purpose}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {formatPropertyType(property.propertyType)}
                          </p>
                        </td>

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

                        <td className="px-5 py-4">
                          <PropertyStatusBadge status={property.status} />
                        </td>

                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/agent/properties/${property._id}`}
                            className={`inline-flex items-center gap-2 rounded-lg border border-[#123C32]/15 px-3 py-2 text-xs font-medium text-[#123C32] transition hover:bg-[#E7EEE8] ${focusRing}`}
                          >
                            <Eye aria-hidden="true" className="h-4 w-4" />
                            View / Manage
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center md:px-6">
              <p className="text-xs text-gray-500">
                Page {pagination.currentPage} of {pagination.totalPages || 1}
                {" · "}
                {pagination.totalProperties} assigned properties
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={!pagination.hasPreviousPage || loading}
                  className={`inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={!pagination.hasNextPage || loading}
                  className={`inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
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
