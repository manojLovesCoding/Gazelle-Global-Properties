"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  LoaderCircle,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  Save,
  UserRound,
} from "lucide-react";

import { getEnquiryById, updateEnquiry } from "@/services/enquiry.service";

import type { Enquiry, EnquiryStatus } from "@/types/enquiry";

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  new: "bg-blue-50 text-blue-700 border-blue-100",
  contacted: "bg-amber-50 text-amber-700 border-amber-100",
  qualified: "bg-purple-50 text-purple-700 border-purple-100",
  converted: "bg-green-50 text-green-700 border-green-100",
  closed: "bg-gray-100 text-gray-600 border-gray-200",
};

const STATUS_TRANSITIONS: Record<EnquiryStatus, EnquiryStatus[]> = {
  new: ["contacted", "closed"],
  contacted: ["qualified", "closed"],
  qualified: ["converted", "closed"],
  converted: [],
  closed: [],
};

const formatLabel = (value: string): string =>
  value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const formatDate = (value?: string): string => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

export default function AgentEnquiryDetailsPage() {
  const params = useParams<{ id: string }>();
  const enquiryId = params.id;

  const requestIdRef = useRef(0);

  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [refreshError, setRefreshError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [selectedStatus, setSelectedStatus] = useState<EnquiryStatus>("new");
  const [internalNotes, setInternalNotes] = useState("");

  const loadEnquiry = useCallback(
    async (isRefresh = false) => {
      const requestId = ++requestIdRef.current;

      if (isRefresh) {
        setRefreshing(true);
        setRefreshError("");
      } else {
        setLoading(true);
        setError("");
      }

      try {
        const response = await getEnquiryById(enquiryId);

        if (requestId !== requestIdRef.current) return;

        const enquiryData = response.data.enquiry;

        setEnquiry(enquiryData);
        setSelectedStatus(enquiryData.status);
        setInternalNotes(enquiryData.internalNotes || "");
        setError("");
        setRefreshError("");
      } catch {
        if (requestId !== requestIdRef.current) return;

        if (isRefresh) {
          setRefreshError(
            "Unable to refresh enquiry details. Please try again.",
          );
        } else {
          setError(
            "Unable to load this enquiry. It may not exist or may not be assigned to your account.",
          );
        }
      } finally {
        if (requestId === requestIdRef.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [enquiryId],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadEnquiry();
    }, 0);

    return () => {
      window.clearTimeout(timer);
      requestIdRef.current += 1;
    };
  }, [loadEnquiry]);

  const handleRefresh = () => {
    void loadEnquiry(true);
  };

  const handleSave = async () => {
    if (!enquiry || saving) return;

    setSaving(true);
    setSaveError("");
    setSuccessMessage("");

    try {
      const response = await updateEnquiry(enquiryId, {
        status: selectedStatus,
        internalNotes: internalNotes.trim(),
      });

      const updatedEnquiry = response.data.enquiry;

      setEnquiry(updatedEnquiry);
      setSelectedStatus(updatedEnquiry.status);
      setInternalNotes(updatedEnquiry.internalNotes || "");
      setSuccessMessage("Enquiry updated successfully.");
    } catch {
      setSaveError(
        "Unable to update this enquiry. Please check your changes and try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const propertyLocation = enquiry?.property
    ? [
        enquiry.property.location?.address,
        enquiry.property.location?.locality,
        enquiry.property.location?.city,
        enquiry.property.location?.state,
        enquiry.property.location?.country,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  const availableStatuses = enquiry
    ? [enquiry.status, ...STATUS_TRANSITIONS[enquiry.status]]
    : [];

  const hasChanges =
    Boolean(enquiry) &&
    (selectedStatus !== enquiry?.status ||
      internalNotes.trim() !== (enquiry?.internalNotes || ""));

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-[#123C32]">
          <LoaderCircle className="h-7 w-7 animate-spin" />
          <span className="text-sm font-medium">
            Loading enquiry details...
          </span>
        </div>
      </div>
    );
  }

  if (error || !enquiry) {
    return (
      <div className="mx-auto max-w-3xl space-y-5 p-5 md:p-8">
        <Link
          href="/agent/enquiries"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#123C32] hover:text-[#C6A15B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2"
        >
          <ArrowLeft size={17} />
          Back to My Enquiries
        </Link>

        <div className="rounded-xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto h-10 w-10 text-red-500" />

          <h2 className="mt-4 text-lg font-semibold text-[#123C32]">
            Unable to Open Enquiry
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {error || "The requested enquiry could not be found."}
          </p>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            Try Again
          </button>

          {refreshError && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {refreshError}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-6 p-5 md:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/agent/enquiries"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#123C32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2"
          >
            <ArrowLeft size={16} />
            Back to My Enquiries
          </Link>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Customer Relationship Management
          </p>

          <h1 className="text-2xl font-semibold text-[#123C32] md:text-3xl">
            Enquiry Details
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Review customer information, manage follow-ups and update enquiry
            progress.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing || saving}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-[#123C32]/15 bg-white px-4 py-3 text-sm font-medium text-[#123C32] transition hover:bg-[#E7EEE8] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </div>

      {refreshError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-4"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <p className="text-sm text-red-700">{refreshError}</p>
        </div>
      )}

      {/* Status and reference */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            Enquiry Reference
          </p>

          <p className="mt-2 break-all font-mono text-sm font-semibold text-[#123C32]">
            {enquiry._id}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center rounded-full border px-4 py-2 text-xs font-semibold ${
              STATUS_STYLES[enquiry.status]
            }`}
          >
            {formatLabel(enquiry.status)}
          </span>

          <span className="inline-flex items-center gap-2 rounded-lg bg-[#F7F5EF] px-3 py-2 text-xs font-medium text-gray-600">
            <ClipboardList size={15} />
            {formatLabel(enquiry.purpose)}
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Customer information */}
          <section className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5 md:px-6">
              <div className="rounded-lg bg-[#E7EEE8] p-2.5">
                <UserRound className="h-5 w-5 text-[#123C32]" />
              </div>

              <div>
                <h2 className="font-semibold text-[#123C32]">
                  Customer Information
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Customer contact details
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-2 md:p-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  Customer Name
                </p>

                <p className="mt-2 text-sm font-semibold text-gray-800">
                  {enquiry.customerName}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  Phone Number
                </p>

                <a
                  href={`tel:${enquiry.phone}`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#123C32] hover:text-[#C6A15B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]"
                >
                  <Phone size={15} />
                  {enquiry.phone}
                </a>
              </div>

              <div className="md:col-span-2">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  Email Address
                </p>

                <a
                  href={`mailto:${enquiry.email}`}
                  className="mt-2 inline-flex items-center gap-2 break-all text-sm font-medium text-[#123C32] hover:text-[#C6A15B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]"
                >
                  <Mail size={15} />
                  {enquiry.email}
                </a>
              </div>
            </div>
          </section>

          {/* Property / General enquiry information */}
          <section className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5 md:px-6">
              <div className="rounded-lg bg-[#F7F5EF] p-2.5">
                <Building2 className="h-5 w-5 text-[#C6A15B]" />
              </div>

              <div>
                <h2 className="font-semibold text-[#123C32]">
                  {enquiry.property
                    ? "Property Information"
                    : "General Contact"}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  {enquiry.property
                    ? "Property related to this enquiry"
                    : "General enquiry submitted through the website"}
                </p>
              </div>
            </div>

            <div className="space-y-5 p-5 md:p-6">
              {enquiry.property ? (
                <>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                      Property Title
                    </p>

                    {enquiry.property.slug ? (
                      <Link
                        href={`/properties/${enquiry.property.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-base font-semibold text-[#123C32] transition hover:text-[#C6A15B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]"
                      >
                        {enquiry.property.title}
                      </Link>
                    ) : (
                      <p className="mt-2 text-base font-semibold text-gray-700">
                        {enquiry.property.title || "Property unavailable"}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                        Enquiry Purpose
                      </p>

                      <p className="mt-2 text-sm font-medium text-gray-700">
                        {formatLabel(enquiry.purpose)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                        Property Purpose
                      </p>

                      <p className="mt-2 text-sm font-medium text-gray-700">
                        {enquiry.property.purpose
                          ? formatLabel(enquiry.property.purpose)
                          : "—"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                      Property Location
                    </p>

                    <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-gray-600">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C6A15B]" />
                      {propertyLocation || "Location not available"}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                      Enquiry Type
                    </p>

                    <p className="mt-2 text-base font-semibold text-[#123C32]">
                      General Contact
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                      Submission Source
                    </p>

                    <p className="mt-2 text-sm font-medium text-gray-700">
                      Website contact form
                    </p>
                  </div>

                  <p className="text-sm leading-6 text-gray-500">
                    This enquiry is not linked to a specific property. Review
                    the customer message below to understand their request.
                  </p>
                </>
              )}
            </div>
          </section>

          {/* Customer message */}
          <section className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5 md:px-6">
              <div className="rounded-lg bg-[#E7EEE8] p-2.5">
                <MessageSquare className="h-5 w-5 text-[#123C32]" />
              </div>

              <div>
                <h2 className="font-semibold text-[#123C32]">
                  Customer Message
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Original enquiry submitted by the customer
                </p>
              </div>
            </div>

            <div className="p-5 md:p-6">
              <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
                {enquiry.message || "No additional message provided."}
              </p>
            </div>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Update enquiry */}
          <section className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5">
              <div className="rounded-lg bg-[#E7EEE8] p-2.5">
                <ClipboardList className="h-5 w-5 text-[#123C32]" />
              </div>

              <div>
                <h2 className="font-semibold text-[#123C32]">Manage Enquiry</h2>

                <p className="mt-1 text-xs text-gray-400">
                  Update status and internal notes
                </p>
              </div>
            </div>

            <div className="space-y-5 p-5">
              {/* Status */}
              <div>
                <label
                  htmlFor="enquiry-status"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Enquiry Status
                </label>

                <select
                  id="enquiry-status"
                  value={selectedStatus}
                  onChange={(event) =>
                    setSelectedStatus(event.target.value as EnquiryStatus)
                  }
                  disabled={saving}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-[#123C32] focus-visible:ring-2 focus-visible:ring-[#123C32]/20 disabled:cursor-not-allowed disabled:bg-gray-50"
                >
                  {availableStatuses.map((status) => (
                    <option key={status} value={status}>
                      {formatLabel(status)}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs leading-5 text-gray-400">
                  Only valid status transitions are available.
                </p>
              </div>

              {/* Internal notes */}
              <div>
                <label
                  htmlFor="internal-notes"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Internal Notes
                </label>

                <textarea
                  id="internal-notes"
                  rows={6}
                  value={internalNotes}
                  onChange={(event) => setInternalNotes(event.target.value)}
                  disabled={saving}
                  maxLength={5000}
                  placeholder="Add follow-up notes, customer preferences or discussion details..."
                  className="w-full resize-y rounded-lg border border-gray-200 px-3 py-3 text-sm leading-6 outline-none transition focus:border-[#123C32] focus-visible:ring-2 focus-visible:ring-[#123C32]/20 disabled:cursor-not-allowed disabled:bg-gray-50"
                />

                <p className="mt-1 text-right text-xs text-gray-400">
                  {internalNotes.length}/5000
                </p>
              </div>

              {/* Feedback */}
              {saveError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-3"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />

                  <p className="text-xs leading-5 text-red-700">{saveError}</p>
                </div>
              )}

              {successMessage && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-lg border border-green-100 bg-green-50 p-3"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />

                  <p className="text-xs leading-5 text-green-700">
                    {successMessage}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={handleSave}
                disabled={saving || !hasChanges}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#123C32] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Assignment information */}
          <section className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5">
              <div className="rounded-lg bg-[#F7F5EF] p-2.5">
                <UserRound className="h-5 w-5 text-[#C6A15B]" />
              </div>

              <div>
                <h2 className="font-semibold text-[#123C32]">Assignment</h2>

                <p className="mt-1 text-xs text-gray-400">
                  Enquiry assignment information
                </p>
              </div>
            </div>

            <div className="p-5">
              {enquiry.assignedAgent ? (
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {enquiry.assignedAgent.name}
                  </p>

                  <p className="mt-1 break-all text-xs text-gray-500">
                    {enquiry.assignedAgent.email}
                  </p>

                  <span className="mt-3 inline-flex rounded-full bg-[#E7EEE8] px-3 py-1 text-xs font-medium text-[#123C32]">
                    Assigned to you
                  </span>
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  Assignment information is unavailable.
                </p>
              )}
            </div>
          </section>

          {/* Timeline */}
          <section className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5">
              <div className="rounded-lg bg-[#E7EEE8] p-2.5">
                <CalendarDays className="h-5 w-5 text-[#123C32]" />
              </div>

              <div>
                <h2 className="font-semibold text-[#123C32]">
                  Enquiry Timeline
                </h2>

                <p className="mt-1 text-xs text-gray-400">Record timestamps</p>
              </div>
            </div>

            <div className="space-y-5 p-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  Received On
                </p>

                <p className="mt-2 text-sm font-medium text-gray-700">
                  {formatDate(enquiry.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  Last Updated
                </p>

                <p className="mt-2 text-sm font-medium text-gray-700">
                  {formatDate(enquiry.updatedAt)}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Back link */}
      <div className="border-t border-gray-200 pt-5">
        <Link
          href="/agent/enquiries"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#123C32] transition hover:text-[#C6A15B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2"
        >
          <ArrowLeft size={16} />
          Back to My Enquiries
        </Link>
      </div>
    </div>
  );
}
