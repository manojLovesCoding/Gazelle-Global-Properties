"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { FormEvent } from "react";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Eye,
  Filter,
  LoaderCircle,
  RefreshCw,
  Search,
} from "lucide-react";

import { getEnquiries } from "@/services/enquiry.service";

import type {
  Enquiry,
  EnquiryFilters,
  EnquiryPurpose,
  EnquiryStatus,
} from "@/types/enquiry";

const ITEMS_PER_PAGE = 10;

const ENQUIRY_STATUSES: {
  value: EnquiryStatus;
  label: string;
}[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "converted", label: "Converted" },
  { value: "closed", label: "Closed" },
];

const ENQUIRY_PURPOSES: {
  value: EnquiryPurpose;
  label: string;
}[] = [
  { value: "sale", label: "Sale" },
  { value: "rent", label: "Rent" },
  { value: "lease", label: "Lease" },
  { value: "general", label: "General" },
];

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  new: "bg-blue-50 text-blue-700 border-blue-100",
  contacted: "bg-amber-50 text-amber-700 border-amber-100",
  qualified: "bg-purple-50 text-purple-700 border-purple-100",
  converted: "bg-green-50 text-green-700 border-green-100",
  closed: "bg-gray-100 text-gray-600 border-gray-200",
};

const formatStatus = (status: EnquiryStatus): string =>
  status.charAt(0).toUpperCase() + status.slice(1);

const formatPurpose = (purpose: EnquiryPurpose): string =>
  purpose.charAt(0).toUpperCase() + purpose.slice(1);

const formatDate = (value: string): string => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

const EMPTY_PAGINATION = {
  total: 0,
  page: 1,
  limit: ITEMS_PER_PAGE,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

export default function AgentEnquiriesPage() {
  const requestIdRef = useRef(0);
  const mountedRef = useRef(false);

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [pagination, setPagination] = useState(EMPTY_PAGINATION);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<EnquiryStatus | "">("");
  const [purpose, setPurpose] = useState<EnquiryPurpose | "">("");

  const [appliedFilters, setAppliedFilters] = useState<EnquiryFilters>({
    page: 1,
    limit: ITEMS_PER_PAGE,
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  const loadEnquiries = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    setLoading(true);
    setError("");

    try {
      const response = await getEnquiries(appliedFilters);

      if (!mountedRef.current || requestId !== requestIdRef.current) {
        return;
      }

      setEnquiries(response.data.enquiries);
      setPagination(response.data.pagination);
    } catch {
      if (!mountedRef.current || requestId !== requestIdRef.current) {
        return;
      }

      setError("Unable to load your enquiries. Please try again.");
      setEnquiries([]);
      setPagination(EMPTY_PAGINATION);
    } finally {
      if (mountedRef.current && requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [appliedFilters]);

  useEffect(() => {
    mountedRef.current = true;

    const timer = window.setTimeout(() => {
      void loadEnquiries();
    }, 0);

    return () => {
      mountedRef.current = false;
      requestIdRef.current += 1;
      window.clearTimeout(timer);
    };
  }, [loadEnquiries, refreshKey]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setAppliedFilters({
      search: search.trim() || undefined,
      status: status || undefined,
      purpose: purpose || undefined,
      page: 1,
      limit: ITEMS_PER_PAGE,
      sortBy: "createdAt",
      sortOrder: "desc",
    });
  };

  const handleReset = () => {
    setSearch("");
    setStatus("");
    setPurpose("");

    setAppliedFilters({
      page: 1,
      limit: ITEMS_PER_PAGE,
      sortBy: "createdAt",
      sortOrder: "desc",
    });
  };

  const handlePageChange = (page: number) => {
    if (loading || page < 1 || page > pagination.totalPages) {
      return;
    }

    setAppliedFilters((previous) => ({
      ...previous,
      page,
    }));
  };

  const handleRefresh = () => {
    if (!loading) {
      setRefreshKey((previous) => previous + 1);
    }
  };

  const hasActiveFilters = Boolean(
    appliedFilters.search || appliedFilters.status || appliedFilters.purpose,
  );

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 p-5 md:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Customer Relationship Management
          </p>

          <h2 className="text-2xl font-semibold text-[#123C32] md:text-3xl">
            My Enquiries
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage your assigned customer enquiries and track follow-ups.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-[#123C32]/15 bg-white px-4 py-3 text-sm font-medium text-[#123C32] transition hover:bg-[#E7EEE8] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Assigned Enquiries</p>
              <p className="mt-2 text-3xl font-semibold text-[#123C32]">
                {pagination.total}
              </p>
            </div>

            <div className="rounded-xl bg-[#E7EEE8] p-3">
              <ClipboardList className="h-6 w-6 text-[#123C32]" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Current Page</p>
              <p className="mt-2 text-3xl font-semibold text-[#123C32]">
                {pagination.totalPages > 0
                  ? `${pagination.page} / ${pagination.totalPages}`
                  : "0"}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7F5EF] p-3">
              <Filter className="h-6 w-6 text-[#C6A15B]" />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex items-center gap-2">
          <Filter className="h-5 w-5 text-[#C6A15B]" />
          <h3 className="font-semibold text-[#123C32]">
            Search and Filter Enquiries
          </h3>
        </div>

        <form onSubmit={handleSearch}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label
                htmlFor="enquiry-search"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Search
              </label>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                <input
                  id="enquiry-search"
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Customer name, email or phone..."
                  className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-status"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Enquiry Status
              </label>

              <select
                id="enquiry-status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as EnquiryStatus | "")
                }
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#123C32]"
              >
                <option value="">All Statuses</option>
                {ENQUIRY_STATUSES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-purpose"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Purpose
              </label>

              <select
                id="enquiry-purpose"
                value={purpose}
                onChange={(event) =>
                  setPurpose(event.target.value as EnquiryPurpose | "")
                }
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#123C32]"
              >
                <option value="">All Purposes</option>
                {ENQUIRY_PURPOSES.map((item) => (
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
              className="inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143] disabled:opacity-50"
            >
              <Search className="h-4 w-4" />
              Apply Filters
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Reset Filters
            </button>

            {hasActiveFilters && (
              <span className="text-xs text-[#C6A15B]">Filters applied</span>
            )}
          </div>
        </form>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center md:px-6">
          <div>
            <h3 className="font-semibold text-[#123C32]">
              My Assigned Enquiries
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              {pagination.total} enquiries assigned to you
            </p>
          </div>

          <span className="text-xs text-gray-400">
            Showing {enquiries.length} of {pagination.total}
          </span>
        </div>

        {error && (
          <div
            role="alert"
            className="m-5 flex items-start gap-3 rounded-lg border border-red-100 bg-red-50 p-4"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

            <div className="flex-1">
              <p className="text-sm font-medium text-red-700">{error}</p>
              <button
                type="button"
                onClick={handleRefresh}
                disabled={loading}
                className="mt-2 text-xs font-semibold text-red-700 underline disabled:opacity-50"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex min-h-72 items-center justify-center">
            <div className="flex items-center gap-3 text-[#123C32]">
              <LoaderCircle className="h-6 w-6 animate-spin" />
              <span className="text-sm">Loading enquiries...</span>
            </div>
          </div>
        ) : !error && enquiries.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
            <div className="mb-4 rounded-full bg-[#E7EEE8] p-4">
              <ClipboardList className="h-8 w-8 text-[#123C32]" />
            </div>

            <h4 className="font-semibold text-[#123C32]">No enquiries found</h4>
            <p className="mt-2 max-w-md text-sm text-gray-500">
              No enquiries match your current search or filters. Assigned
              enquiries will appear here when available.
            </p>
          </div>
        ) : !error ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] border-collapse text-left">
                <thead className="bg-[#F7F5EF]">
                  <tr className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    <th scope="col" className="px-5 py-4 md:px-6">
                      Customer
                    </th>
                    <th scope="col" className="px-5 py-4">
                      Property / Enquiry
                    </th>
                    <th scope="col" className="px-5 py-4">
                      Purpose
                    </th>
                    <th scope="col" className="px-5 py-4">
                      Status
                    </th>
                    <th scope="col" className="px-5 py-4">
                      Received
                    </th>
                    <th scope="col" className="px-5 py-4 text-right">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {enquiries.map((enquiry) => {
                    const location = enquiry.property
                      ? [
                          enquiry.property.location?.locality,
                          enquiry.property.location?.city,
                        ]
                          .filter(Boolean)
                          .join(", ")
                      : "";

                    return (
                      <tr
                        key={enquiry._id}
                        className="transition hover:bg-[#F7F5EF]/60"
                      >
                        <td className="px-5 py-4 md:px-6">
                          <p className="text-sm font-semibold text-[#123C32]">
                            {enquiry.customerName}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {enquiry.email}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {enquiry.phone}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="max-w-xs truncate text-sm font-medium text-gray-700">
                            {enquiry.property?.title || "General Contact"}
                          </p>
                          <p className="mt-1 max-w-xs truncate text-xs text-gray-400">
                            {enquiry.property
                              ? location || "Location unavailable"
                              : "Website contact form"}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <span className="text-sm font-medium text-gray-700">
                            {formatPurpose(enquiry.purpose)}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${STATUS_STYLES[enquiry.status]}`}
                          >
                            {formatStatus(enquiry.status)}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span className="whitespace-nowrap text-xs text-gray-500">
                            {formatDate(enquiry.createdAt)}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/agent/enquiries/${enquiry._id}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-[#123C32]/15 px-3 py-2 text-xs font-medium text-[#123C32] transition hover:bg-[#E7EEE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]"
                          >
                            <Eye className="h-4 w-4" aria-hidden="true" />
                            View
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
                Page {pagination.page} of {pagination.totalPages || 1}
                {" · "}
                {pagination.total} assigned enquiries
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={!pagination.hasPreviousPage || loading}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={!pagination.hasNextPage || loading}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
