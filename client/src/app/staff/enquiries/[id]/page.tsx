"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  Save,
  UserRound,
  UserX,
} from "lucide-react";

import {
  assignEnquiry,
  getEnquiryById,
  updateEnquiry,
} from "@/services/enquiry.service";

import type { Enquiry, EnquiryStatus } from "@/types/enquiry";

import { getActiveAgents } from "@/services/user-management.service";

import type { ActiveAgent } from "@/services/user-management.service";

const STATUS_TRANSITIONS: Record<EnquiryStatus, EnquiryStatus[]> = {
  new: ["contacted", "closed"],
  contacted: ["qualified", "closed"],
  qualified: ["converted", "closed"],
  converted: [],
  closed: [],
};

interface AgentOption {
  _id: string;
  name: string;
  email: string;
}

const formatLabel = (value?: string) => {
  if (!value) return "Not specified";

  return value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const formatDate = (value?: string) => {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const getStatusClasses = (status: EnquiryStatus) => {
  const classes: Record<EnquiryStatus, string> = {
    new: "bg-blue-50 text-blue-700",
    contacted: "bg-amber-50 text-amber-700",
    qualified: "bg-purple-50 text-purple-700",
    converted: "bg-green-50 text-green-700",
    closed: "bg-gray-100 text-gray-600",
  };

  return classes[status];
};

const getErrorMessage = (error: unknown) => {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = (
      error as {
        response?: {
          data?: {
            message?: string;
          };
        };
      }
    ).response;

    if (response?.data?.message) {
      return response.data.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
};

interface DetailItemProps {
  label: string;
  value?: string | null;
}

function DetailItem({ label, value }: DetailItemProps) {
  return (
    <div className="border-b border-gray-100 py-3 last:border-0">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 break-words text-sm font-medium text-gray-800">
        {value || "Not specified"}
      </p>
    </div>
  );
}

interface SectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

function DetailSection({ title, description, children }: SectionProps) {
  return (
    <section className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm md:p-6">
      <div className="mb-5 border-b border-gray-100 pb-4">
        <h3 className="font-semibold text-[#123C32]">{title}</h3>
        {description && (
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        )}
      </div>

      {children}
    </section>
  );
}

export default function StaffEnquiryDetailsPage() {
  const params = useParams<{ id: string }>();
  const enquiryId = params.id;

  const requestIdRef = useRef(0);
  const mountedRef = useRef(false);

  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const [agents, setAgents] = useState<AgentOption[]>([]);

  const [loading, setLoading] = useState(true);
  const [agentsLoading, setAgentsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState("");
  const [agentsError, setAgentsError] = useState("");

  const [selectedStatus, setSelectedStatus] = useState<EnquiryStatus>("new");
  const [internalNotes, setInternalNotes] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("");

  const [saving, setSaving] = useState(false);
  const [assigning, setAssigning] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");
  const [actionError, setActionError] = useState("");

  const loadEnquiry = useCallback(
    async (isRefresh = false) => {
      const requestId = ++requestIdRef.current;

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      try {
        const response = await getEnquiryById(enquiryId);

        if (!mountedRef.current || requestId !== requestIdRef.current) {
          return;
        }

        const record = response.data.enquiry;

        setEnquiry(record);
        setSelectedStatus(record.status);
        setInternalNotes(record.internalNotes || "");
        setSelectedAgent(record.assignedAgent?._id || "");
      } catch (fetchError) {
        if (!mountedRef.current || requestId !== requestIdRef.current) {
          return;
        }

        setError(getErrorMessage(fetchError));

        if (!isRefresh) {
          setEnquiry(null);
        }
      } finally {
        if (mountedRef.current && requestId === requestIdRef.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [enquiryId],
  );

  const loadAgents = useCallback(async () => {
    setAgentsLoading(true);
    setAgentsError("");

    try {
      const activeAgents = await getActiveAgents();

      if (!mountedRef.current) return;

      setAgents(
        activeAgents.map((agent: ActiveAgent) => ({
          _id: agent._id,
          name: agent.name,
          email: agent.email,
        })),
      );
    } catch (fetchError) {
      if (!mountedRef.current) return;

      setAgentsError(getErrorMessage(fetchError));
    } finally {
      if (mountedRef.current) {
        setAgentsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    const timer = window.setTimeout(() => {
      void Promise.all([loadEnquiry(), loadAgents()]);
    }, 0);

    return () => {
      mountedRef.current = false;
      requestIdRef.current += 1;
      window.clearTimeout(timer);
    };
  }, [loadEnquiry, loadAgents]);

  const refreshPage = useCallback(async () => {
    if (refreshing || saving || assigning) return;

    setActionError("");
    setSuccessMessage("");

    await Promise.all([loadEnquiry(true), loadAgents()]);
  }, [refreshing, saving, assigning, loadEnquiry, loadAgents]);

  const handleSaveChanges = async () => {
    if (!enquiry || saving || assigning) return;

    const statusChanged = selectedStatus !== enquiry.status;
    const notesChanged = internalNotes !== (enquiry.internalNotes || "");

    if (!statusChanged && !notesChanged) {
      setActionError("There are no changes to save.");
      return;
    }

    if (
      statusChanged &&
      !STATUS_TRANSITIONS[enquiry.status].includes(selectedStatus)
    ) {
      setActionError("This status transition is not allowed.");
      return;
    }

    try {
      setSaving(true);
      setActionError("");
      setSuccessMessage("");

      const response = await updateEnquiry(enquiryId, {
        ...(statusChanged ? { status: selectedStatus } : {}),
        ...(notesChanged ? { internalNotes } : {}),
      });

      const updatedEnquiry = response.data.enquiry;

      setEnquiry(updatedEnquiry);
      setSelectedStatus(updatedEnquiry.status);
      setInternalNotes(updatedEnquiry.internalNotes || "");

      setSuccessMessage(response.message || "Enquiry updated successfully.");
    } catch (saveError) {
      setActionError(getErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  };

  const handleAssignAgent = async () => {
    if (!enquiry || assigning || saving || agentsLoading || agentsError) return;

    if (!selectedAgent) {
      setActionError("Please select an Agent.");
      return;
    }

    if (selectedAgent === enquiry.assignedAgent?._id) {
      setActionError("This Agent is already assigned.");
      return;
    }

    try {
      setAssigning(true);
      setActionError("");
      setSuccessMessage("");

      const response = await assignEnquiry(enquiryId, {
        assignedAgent: selectedAgent,
      });

      const updatedEnquiry = response.data.enquiry;

      setEnquiry(updatedEnquiry);
      setSelectedAgent(updatedEnquiry.assignedAgent?._id || "");

      setSuccessMessage(response.message || "Agent assigned successfully.");
    } catch (assignError) {
      setActionError(getErrorMessage(assignError));
    } finally {
      setAssigning(false);
    }
  };

  const handleUnassignAgent = async () => {
    if (!enquiry || assigning || saving || !enquiry.assignedAgent) return;

    try {
      setAssigning(true);
      setActionError("");
      setSuccessMessage("");

      const response = await assignEnquiry(enquiryId, {
        assignedAgent: null,
      });

      const updatedEnquiry = response.data.enquiry;

      setEnquiry(updatedEnquiry);
      setSelectedAgent("");

      setSuccessMessage(response.message || "Enquiry unassigned successfully.");
    } catch (assignError) {
      setActionError(getErrorMessage(assignError));
    } finally {
      setAssigning(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex items-center gap-3 text-[#123C32]">
          <LoaderCircle className="h-6 w-6 animate-spin" />
          <span className="text-sm">Loading enquiry details...</span>
        </div>
      </div>
    );
  }

  if (!enquiry) {
    return (
      <div className="mx-auto max-w-4xl p-5 py-16 text-center md:p-8">
        <AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-500" />

        <h2 className="text-xl font-semibold text-[#123C32]">
          Enquiry Not Available
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error || "The requested enquiry could not be found."}
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => void loadEnquiry()}
            className="rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white hover:bg-[#1B5143]"
          >
            Try Again
          </button>

          <Link
            href="/staff/enquiries"
            className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Back to Enquiries
          </Link>
        </div>
      </div>
    );
  }

  const allowedTransitions = STATUS_TRANSITIONS[enquiry.status];

  const propertyLocation = enquiry.property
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

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 p-5 md:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/staff/enquiries"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#123C32]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Enquiries
          </Link>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Customer Relationship Management
          </p>

          <h2 className="text-2xl font-semibold text-[#123C32] md:text-3xl">
            Enquiry Details
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Review customer information and manage this enquiry.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refreshPage()}
          disabled={refreshing || saving || assigning}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#123C32]/15 bg-white px-4 py-3 text-sm font-medium text-[#123C32] hover:bg-[#E7EEE8] disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          {error}
          <button
            type="button"
            onClick={() => void loadEnquiry(true)}
            disabled={refreshing}
            className="ml-2 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(enquiry.status)}`}
              >
                {formatLabel(enquiry.status)}
              </span>

              <span className="rounded-full bg-[#E7EEE8] px-3 py-1 text-xs font-medium text-[#123C32]">
                {formatLabel(enquiry.purpose)}
              </span>
            </div>

            <h1 className="text-xl font-semibold text-[#123C32] md:text-2xl">
              {enquiry.customerName}
            </h1>

            <p className="mt-2 break-all text-xs text-gray-400">
              Enquiry ID: {enquiry._id}
            </p>
          </div>

          <div className="shrink-0 md:text-right">
            <p className="text-xs text-gray-400">Received</p>
            <p className="mt-1 text-sm font-medium text-gray-700">
              {formatDate(enquiry.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {actionError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {actionError}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          {successMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DetailSection
          title="Customer Information"
          description="Contact information provided by the customer"
        >
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#E7EEE8] p-2">
                <UserRound className="h-5 w-5 text-[#123C32]" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Customer Name</p>
                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {enquiry.customerName}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#E7EEE8] p-2">
                <Mail className="h-5 w-5 text-[#123C32]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-400">Email Address</p>
                <a
                  href={`mailto:${enquiry.email}`}
                  className="mt-1 block break-all text-sm font-medium text-[#123C32] hover:underline"
                >
                  {enquiry.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#E7EEE8] p-2">
                <Phone className="h-5 w-5 text-[#123C32]" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Phone Number</p>
                <a
                  href={`tel:${enquiry.phone}`}
                  className="mt-1 block text-sm font-medium text-[#123C32] hover:underline"
                >
                  {enquiry.phone}
                </a>
              </div>
            </div>
          </div>
        </DetailSection>

        <DetailSection
          title={enquiry.property ? "Property Information" : "Enquiry Context"}
          description={
            enquiry.property
              ? "Property associated with this enquiry"
              : "General enquiry submitted through the website"
          }
        >
          {enquiry.property ? (
            <>
              <h4 className="text-base font-semibold text-[#123C32]">
                {enquiry.property.title}
              </h4>

              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
                  <p className="text-sm leading-6 text-gray-600">
                    {propertyLocation || "Location not available"}
                  </p>
                </div>

                <DetailItem
                  label="Property Purpose"
                  value={formatLabel(enquiry.property.purpose)}
                />
                <DetailItem
                  label="Enquiry Purpose"
                  value={formatLabel(enquiry.purpose)}
                />
              </div>

              {enquiry.property.slug && (
                <Link
                  href={`/properties/${enquiry.property.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#123C32]/15 px-4 py-2.5 text-sm font-medium text-[#123C32] hover:bg-[#E7EEE8]"
                >
                  View Public Property
                </Link>
              )}
            </>
          ) : (
            <div className="rounded-lg border border-[#123C32]/10 bg-[#F7F5EF] p-5">
              <div className="mb-3 inline-flex rounded-lg bg-[#E7EEE8] p-3">
                <MessageSquare className="h-6 w-6 text-[#123C32]" />
              </div>

              <h4 className="text-base font-semibold text-[#123C32]">
                General Contact
              </h4>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                This enquiry was submitted through the website contact form and
                is not linked to a specific property.
              </p>

              <DetailItem
                label="Enquiry Purpose"
                value={formatLabel(enquiry.purpose)}
              />
            </div>
          )}
        </DetailSection>
      </div>

      <DetailSection
        title="Customer Message"
        description={
          enquiry.property
            ? "Original message submitted through the property enquiry form"
            : "Original message submitted through the website contact form"
        }
      >
        <div className="flex items-start gap-3">
          <MessageSquare className="mt-1 h-5 w-5 shrink-0 text-[#C6A15B]" />
          <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
            {enquiry.message || "No message provided."}
          </p>
        </div>
      </DetailSection>

      <DetailSection
        title="Enquiry Status and Internal Notes"
        description="Update the enquiry progress and maintain internal records"
      >
        <div className="space-y-5">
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
              disabled={saving || assigning}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#123C32] disabled:bg-gray-50 sm:max-w-md"
            >
              <option value={enquiry.status}>
                {formatLabel(enquiry.status)} (Current)
              </option>

              {allowedTransitions.map((status) => (
                <option key={status} value={status}>
                  {formatLabel(status)}
                </option>
              ))}
            </select>

            {allowedTransitions.length === 0 && (
              <p className="mt-2 text-xs text-gray-500">
                This enquiry has reached a final status. No further transitions
                are available.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="internal-notes"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Internal Notes
            </label>

            <textarea
              id="internal-notes"
              value={internalNotes}
              onChange={(event) => setInternalNotes(event.target.value)}
              rows={5}
              maxLength={5000}
              disabled={saving || assigning}
              placeholder="Add internal follow-up notes, customer discussion details, or next steps..."
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#123C32] disabled:bg-gray-50"
            />

            <p className="mt-1 text-right text-xs text-gray-400">
              {internalNotes.length}/5000 characters
            </p>
          </div>

          <button
            type="button"
            onClick={() => void handleSaveChanges()}
            disabled={saving || assigning}
            className="inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </DetailSection>

      <DetailSection
        title="Agent Assignment"
        description="Assign, reassign, or remove an active property Agent"
      >
        <div className="mb-5 flex items-start gap-3">
          <div className="rounded-lg bg-[#E7EEE8] p-2">
            <UserRound className="h-5 w-5 text-[#123C32]" />
          </div>

          <div>
            <p className="text-xs text-gray-400">Currently Assigned Agent</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {enquiry.assignedAgent?.name || "Unassigned"}
            </p>
            {enquiry.assignedAgent?.email && (
              <p className="mt-1 text-xs text-gray-500">
                {enquiry.assignedAgent.email}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label
              htmlFor="assigned-agent"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Select Active Agent
            </label>

            <select
              id="assigned-agent"
              value={selectedAgent}
              onChange={(event) => setSelectedAgent(event.target.value)}
              disabled={agentsLoading || !!agentsError || assigning || saving}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#123C32] disabled:cursor-not-allowed disabled:bg-gray-50"
            >
              <option value="">Select an Agent</option>

              {agents.map((agent) => (
                <option key={agent._id} value={agent._id}>
                  {agent.name} ({agent.email})
                </option>
              ))}
            </select>

            {agentsLoading && (
              <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                Loading active Agents...
              </p>
            )}

            {agentsError && (
              <div className="mt-2">
                <p className="text-xs text-red-600">{agentsError}</p>
                <button
                  type="button"
                  onClick={() => void loadAgents()}
                  className="mt-1 text-xs font-semibold text-[#123C32] underline"
                >
                  Retry loading Agents
                </button>
              </div>
            )}

            {!agentsLoading && !agentsError && agents.length === 0 && (
              <p className="mt-2 text-xs text-gray-500">
                No active Agents are currently available.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => void handleAssignAgent()}
            disabled={
              assigning ||
              saving ||
              agentsLoading ||
              !!agentsError ||
              !selectedAgent ||
              selectedAgent === enquiry.assignedAgent?._id
            }
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#123C32]/20 px-5 py-3 text-sm font-medium text-[#123C32] transition hover:bg-[#E7EEE8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {assigning ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : (
              <CheckCircle2 className="h-4 w-4" />
            )}
            {assigning
              ? "Updating..."
              : enquiry.assignedAgent
                ? "Reassign Agent"
                : "Assign Agent"}
          </button>

          {enquiry.assignedAgent && (
            <button
              type="button"
              onClick={() => void handleUnassignAgent()}
              disabled={assigning || saving}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-5 py-3 text-sm font-medium text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {assigning ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : (
                <UserX className="h-4 w-4" />
              )}
              Unassign
            </button>
          )}
        </div>
      </DetailSection>

      <DetailSection
        title="Enquiry Record Timeline"
        description="Record creation and last modification information"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-[#E7EEE8] p-2">
              <CalendarDays className="h-5 w-5 text-[#123C32]" />
            </div>

            <div>
              <p className="text-xs text-gray-400">Created At</p>
              <p className="mt-1 text-sm font-medium text-gray-800">
                {formatDate(enquiry.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-[#F7F5EF] p-2">
              <RefreshCw className="h-5 w-5 text-[#C6A15B]" />
            </div>

            <div>
              <p className="text-xs text-gray-400">Last Updated At</p>
              <p className="mt-1 text-sm font-medium text-gray-800">
                {formatDate(enquiry.updatedAt)}
              </p>
            </div>
          </div>
        </div>
      </DetailSection>

      <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
        <Link
          href="/staff/enquiries"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Enquiries
        </Link>
      </div>
    </div>
  );
}
