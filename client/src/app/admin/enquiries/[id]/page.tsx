"use client";

import { useEffect, useRef, useState } from "react";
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
} from "lucide-react";

import {
  assignEnquiry,
  getEnquiryById,
  updateEnquiry,
} from "@/services/enquiry.service";

import type { Enquiry, EnquiryStatus } from "@/types/enquiry";

import api from "@/lib/axios";
import useAdminAuth from "@/hooks/useAdminAuth";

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
  isActive: boolean;
}

interface AgentsResponse {
  success: boolean;
  data: {
    agents: AgentOption[];
  };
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

export default function AdminEnquiryDetailsPage() {
  const params = useParams<{ id: string }>();
  const enquiryId = params.id;

  const { user, loading: authLoading } = useAdminAuth();

  const canAssignAgent = user?.role === "admin" || user?.role === "staff";

  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const [agents, setAgents] = useState<AgentOption[]>([]);

  const [loading, setLoading] = useState(true);
  const [agentsLoading, setAgentsLoading] = useState(true);
  const [error, setError] = useState("");
  const [agentsError, setAgentsError] = useState("");

  const [selectedStatus, setSelectedStatus] = useState<EnquiryStatus>("new");

  const [internalNotes, setInternalNotes] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("");

  const [saving, setSaving] = useState(false);
  const [assigning, setAssigning] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");
  const [actionError, setActionError] = useState("");

  const [enquiryReloadKey, setEnquiryReloadKey] = useState(0);
  const [agentsReloadKey, setAgentsReloadKey] = useState(0);

  const savingRef = useRef(false);
  const assigningRef = useRef(false);

  // Load enquiry details independently.
  useEffect(() => {
    let active = true;

    const fetchEnquiry = async () => {
      try {
        setError("");

        const response = await getEnquiryById(enquiryId);

        if (!active) return;

        const record = response.data.enquiry;

        setEnquiry(record);
        setSelectedStatus(record.status);
        setInternalNotes(record.internalNotes || "");
        setSelectedAgent(record.assignedAgent?._id || "");
      } catch {
        if (active) {
          setEnquiry(null);
          setError("Unable to load enquiry details. Please try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchEnquiry();

    return () => {
      active = false;
    };
  }, [enquiryId, enquiryReloadKey]);

  // Agent options are only required by Admin and Staff.
  // A failure here must not prevent enquiry details from loading.
  useEffect(() => {
    if (authLoading || !canAssignAgent) return;

    let active = true;

    const fetchAgents = async () => {
      try {
        setAgentsError("");

        const response = await api.get<AgentsResponse>("/users/active-agents");

        if (active) {
          setAgents(response.data.data.agents);
        }
      } catch {
        if (active) {
          setAgentsError("Unable to load active Agents. Please try again.");
        }
      } finally {
        if (active) setAgentsLoading(false);
      }
    };

    void fetchAgents();

    return () => {
      active = false;
    };
  }, [authLoading, canAssignAgent, agentsReloadKey]);

  const handleRetryEnquiry = () => {
    setLoading(true);
    setError("");
    setEnquiryReloadKey((current) => current + 1);
  };

  const handleRetryAgents = () => {
    setAgentsLoading(true);
    setAgentsError("");
    setAgentsReloadKey((current) => current + 1);
  };

  const handleRefresh = () => {
    setSuccessMessage("");
    setActionError("");

    handleRetryEnquiry();

    if (canAssignAgent) {
      handleRetryAgents();
    }
  };

  const handleSaveChanges = async () => {
    if (!enquiry || savingRef.current) return;

    const trimmedNotes = internalNotes.trim();

    const statusChanged = selectedStatus !== enquiry.status;
    const notesChanged = trimmedNotes !== (enquiry.internalNotes || "");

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

    savingRef.current = true;

    try {
      setSaving(true);
      setActionError("");
      setSuccessMessage("");

      const response = await updateEnquiry(enquiryId, {
        ...(statusChanged ? { status: selectedStatus } : {}),
        ...(notesChanged ? { internalNotes: trimmedNotes } : {}),
      });

      const updatedEnquiry = response.data.enquiry;

      // The update endpoint returns an unpopulated enquiry.
      // Preserve the populated property and assigned-agent details.
      setEnquiry((current) =>
        current
          ? {
              ...current,
              ...updatedEnquiry,
              property: current.property,
              assignedAgent: current.assignedAgent,
            }
          : updatedEnquiry,
      );

      setSelectedStatus(updatedEnquiry.status);
      setInternalNotes(updatedEnquiry.internalNotes || "");

      setSuccessMessage(response.message || "Enquiry updated successfully.");
    } catch {
      setActionError("Unable to save enquiry changes. Please try again.");
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  const handleAssignAgent = async () => {
    if (
      !enquiry ||
      !selectedAgent ||
      assigningRef.current ||
      selectedAgent === enquiry.assignedAgent?._id
    ) {
      return;
    }

    assigningRef.current = true;

    try {
      setAssigning(true);
      setActionError("");
      setSuccessMessage("");

      const response = await assignEnquiry(enquiryId, {
        assignedAgent: selectedAgent,
      });

      const updatedEnquiry = response.data.enquiry;

      setEnquiry((current) =>
        current
          ? {
              ...current,
              ...updatedEnquiry,
              property: current.property,
            }
          : updatedEnquiry,
      );

      setSelectedAgent(updatedEnquiry.assignedAgent?._id || selectedAgent);

      setSuccessMessage(response.message || "Agent assigned successfully.");
    } catch {
      setActionError("Unable to assign Agent. Please try again.");
    } finally {
      assigningRef.current = false;
      setAssigning(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div
          className="flex items-center gap-3 text-[#123C32]"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle className="h-6 w-6 animate-spin" aria-hidden="true" />
          <span className="text-sm">Loading enquiry details...</span>
        </div>
      </div>
    );
  }

  if (error || !enquiry) {
    return (
      <div className="mx-auto max-w-4xl p-5 py-16 text-center md:p-8">
        <AlertCircle
          className="mx-auto mb-4 h-12 w-12 text-red-500"
          aria-hidden="true"
        />

        <h2 className="text-xl font-semibold text-[#123C32]">
          Enquiry Not Available
        </h2>

        <p className="mt-2 text-sm text-gray-500" role="alert">
          {error || "The requested enquiry could not be found."}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleRetryEnquiry}
            className="rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white hover:bg-[#1B5143] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
          >
            Try Again
          </button>

          <Link
            href="/admin/enquiries"
            className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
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
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/admin/enquiries"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#123C32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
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
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#123C32]/15 bg-white px-4 py-3 text-sm font-medium text-[#123C32] hover:bg-[#E7EEE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          Refresh
        </button>
      </div>

      {/* Enquiry heading */}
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

      {/* Messages */}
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
          aria-live="polite"
          className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          {successMessage}
        </div>
      )}

      {/* Main information */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DetailSection
          title="Customer Information"
          description="Contact information provided by the customer"
        >
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#E7EEE8] p-2">
                <UserRound
                  className="h-5 w-5 text-[#123C32]"
                  aria-hidden="true"
                />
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
                <Mail className="h-5 w-5 text-[#123C32]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-400">Email Address</p>
                <a
                  href={`mailto:${enquiry.email}`}
                  className="mt-1 block break-all text-sm font-medium text-[#123C32] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
                >
                  {enquiry.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#E7EEE8] p-2">
                <Phone className="h-5 w-5 text-[#123C32]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Phone Number</p>
                <a
                  href={`tel:${enquiry.phone}`}
                  className="mt-1 block text-sm font-medium text-[#123C32] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
                >
                  {enquiry.phone}
                </a>
              </div>
            </div>
          </div>
        </DetailSection>

        <DetailSection
          title={
            enquiry.property ? "Property Information" : "Enquiry Information"
          }
          description={
            enquiry.property
              ? "Property associated with this enquiry"
              : "This enquiry was submitted through the general contact form"
          }
        >
          {enquiry.property ? (
            <>
              <h4 className="text-base font-semibold text-[#123C32]">
                {enquiry.property.title}
              </h4>

              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]"
                    aria-hidden="true"
                  />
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

              <Link
                href={`/properties/${enquiry.property.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#123C32]/15 px-4 py-2.5 text-sm font-medium text-[#123C32] hover:bg-[#E7EEE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
              >
                View Public Property
              </Link>
            </>
          ) : (
            <div className="rounded-lg bg-[#F7F5EF] p-5">
              <p className="text-base font-semibold text-[#123C32]">
                General Contact
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                This enquiry is not associated with a specific property.
              </p>
              <DetailItem label="Enquiry Purpose" value="General" />
            </div>
          )}
        </DetailSection>
      </div>

      {/* Customer message */}
      <DetailSection
        title="Customer Message"
        description="Original message submitted through the contact form"
      >
        <div className="flex items-start gap-3">
          <MessageSquare
            className="mt-1 h-5 w-5 shrink-0 text-[#C6A15B]"
            aria-hidden="true"
          />
          <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
            {enquiry.message}
          </p>
        </div>
      </DetailSection>

      {/* Status and notes */}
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
              disabled={saving}
              onChange={(event) =>
                setSelectedStatus(event.target.value as EnquiryStatus)
              }
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#123C32] focus-visible:ring-2 focus-visible:ring-[#C6A15B]/40 disabled:cursor-not-allowed disabled:opacity-60 sm:max-w-md"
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
              disabled={saving}
              rows={5}
              maxLength={5000}
              placeholder="Add internal follow-up notes, customer discussion details, or next steps..."
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#123C32] focus-visible:ring-2 focus-visible:ring-[#C6A15B]/40 disabled:cursor-not-allowed disabled:opacity-60"
            />

            <p className="mt-1 text-right text-xs text-gray-400">
              {internalNotes.length}/5000 characters
            </p>
          </div>

          <button
            type="button"
            onClick={() => void handleSaveChanges()}
            disabled={saving || assigning}
            className="inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? (
              <LoaderCircle
                className="h-4 w-4 animate-spin"
                aria-hidden="true"
              />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </DetailSection>

      {/* Agent assignment: Admin and Staff only */}
      {canAssignAgent && (
        <DetailSection
          title="Agent Assignment"
          description="Assign this enquiry to an active property Agent"
        >
          <div className="mb-5 flex items-start gap-3">
            <div className="rounded-lg bg-[#E7EEE8] p-2">
              <UserRound
                className="h-5 w-5 text-[#123C32]"
                aria-hidden="true"
              />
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
                disabled={agentsLoading || assigning}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#123C32] focus-visible:ring-2 focus-visible:ring-[#C6A15B]/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <option value="">Select an Agent</option>

                {agents.map((agent) => (
                  <option key={agent._id} value={agent._id}>
                    {agent.name} ({agent.email})
                  </option>
                ))}
              </select>

              {agentsLoading && (
                <p
                  className="mt-2 text-xs text-gray-500"
                  role="status"
                  aria-live="polite"
                >
                  Loading active Agents...
                </p>
              )}

              {agentsError && (
                <div className="mt-2 space-y-2">
                  <p className="text-xs text-red-600" role="alert">
                    {agentsError}
                  </p>
                  <button
                    type="button"
                    onClick={handleRetryAgents}
                    className="text-xs font-medium text-[#123C32] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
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
                agentsLoading ||
                !selectedAgent ||
                selectedAgent === enquiry.assignedAgent?._id
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#123C32]/20 px-5 py-3 text-sm font-medium text-[#123C32] transition hover:bg-[#E7EEE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {assigning ? (
                <LoaderCircle
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              )}
              {assigning ? "Assigning..." : "Assign Agent"}
            </button>
          </div>
        </DetailSection>
      )}

      {/* Timeline */}
      <DetailSection
        title="Enquiry Record Timeline"
        description="Record creation and last modification information"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-[#E7EEE8] p-2">
              <CalendarDays
                className="h-5 w-5 text-[#123C32]"
                aria-hidden="true"
              />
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
              <RefreshCw
                className="h-5 w-5 text-[#C6A15B]"
                aria-hidden="true"
              />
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

      {/* Footer */}
      <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
        <Link
          href="/admin/enquiries"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Enquiries
        </Link>
      </div>
    </div>
  );
}
