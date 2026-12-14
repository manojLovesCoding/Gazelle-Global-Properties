"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  ImagePlus,
  LoaderCircle,
  MapPin,
  Pencil,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
  UserRound,
} from "lucide-react";

import PropertyStatusBadge from "@/components/admin/PropertyStatusBadge";
import api from "@/lib/axios";

import {
  getAdminPropertyById,
  updateAdminPropertyStatus,
  type AdminProperty,
  type AdminPropertyStatus,
} from "@/services/admin-property.service";

import { getTeamMembers } from "@/services/user-management.service";
import type { TeamMemberListItem } from "@/types/user-management";

import useAdminAuth from "@/hooks/useAdminAuth";

const ALLOWED_STATUS_TRANSITIONS: Record<
  AdminPropertyStatus,
  AdminPropertyStatus[]
> = {
  draft: ["published", "archived"],
  published: ["under_offer", "sold", "rented", "leased", "archived"],
  under_offer: ["published", "sold", "archived"],
  sold: ["archived"],
  rented: ["archived"],
  leased: ["archived"],
  archived: ["draft"],
};

const getInitialImageIndex = (images: AdminProperty["images"]): number => {
  const primaryIndex = images.findIndex((image) => image.isPrimary);
  return primaryIndex >= 0 ? primaryIndex : 0;
};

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

const formatLabel = (value?: string): string => {
  if (!value) return "Not specified";

  return value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const formatDate = (value?: string): string => {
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

interface DetailItemProps {
  label: string;
  value?: string | number | null;
}

function DetailItem({ label, value }: DetailItemProps) {
  return (
    <div className="border-b border-gray-100 py-3 last:border-0">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 text-sm font-medium text-gray-800">
        {value !== undefined && value !== null && value !== ""
          ? value
          : "Not specified"}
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

export default function AdminPropertyDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const propertyId = params.id;

  const { user } = useAdminAuth();

  const canManageStatus = user?.role === "admin" || user?.role === "staff";

  const canDeleteProperty = user?.role === "admin";

  const canManageImageControls =
    user?.role === "admin" || user?.role === "staff";

  const [property, setProperty] = useState<AdminProperty | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeImage, setActiveImage] = useState(0);

  const [statusUpdating, setStatusUpdating] = useState(false);
  const [statusError, setStatusError] = useState("");
  const [statusSuccess, setStatusSuccess] = useState("");

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [imageUploading, setImageUploading] = useState(false);
  const [imageActionId, setImageActionId] = useState("");
  const [imageError, setImageError] = useState("");
  const [imageSuccess, setImageSuccess] = useState("");

  const [propertyDeleting, setPropertyDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Agent assignment state
  const [agents, setAgents] = useState<TeamMemberListItem[]>([]);
  const [agentsLoading, setAgentsLoading] = useState(false);
  const [agentsError, setAgentsError] = useState("");
  const [selectedAgentId, setSelectedAgentId] = useState("");
  const [assignmentSaving, setAssignmentSaving] = useState(false);
  const [assignmentError, setAssignmentError] = useState("");
  const [assignmentSuccess, setAssignmentSuccess] = useState("");

  const loadProperty = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAdminPropertyById(propertyId);
      const loadedProperty = response.data.property;

      setProperty(loadedProperty);
      setActiveImage(getInitialImageIndex(loadedProperty.images || []));
      setSelectedAgentId(loadedProperty.assignedAgent?._id || "");
      setAssignmentError("");
      setAssignmentSuccess("");
    } catch {
      setProperty(null);
      setError("Unable to load property details. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [propertyId]);

  // Load active Agents for assignment.
  useEffect(() => {
    let active = true;

    const fetchAgents = async () => {
      try {
        setAgentsLoading(true);
        setAgentsError("");

        const response = await getTeamMembers({
          role: "agent",
          status: "active",
          page: 1,
          limit: 100,
        });

        if (!active) return;

        setAgents(response.data.users);
      } catch {
        if (active) {
          setAgentsError(
            "Unable to load active Agents. Please refresh and try again.",
          );
        }
      } finally {
        if (active) {
          setAgentsLoading(false);
        }
      }
    };

    void fetchAgents();

    return () => {
      active = false;
    };
  }, []);

  // Load property details.
  useEffect(() => {
    let active = true;

    const fetchProperty = async () => {
      try {
        setLoading(true);

        const response = await getAdminPropertyById(propertyId);

        if (!active) return;

        const loadedProperty = response.data.property;

        setProperty(loadedProperty);
        setActiveImage(getInitialImageIndex(loadedProperty.images || []));
        setSelectedAgentId(loadedProperty.assignedAgent?._id || "");
        setError("");
      } catch {
        if (active) {
          setProperty(null);
          setError("Unable to load property details. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void fetchProperty();

    return () => {
      active = false;
    };
  }, [propertyId]);

  const updateImagesInState = (images: AdminProperty["images"]) => {
    setProperty((current) => (current ? { ...current, images } : current));

    const sorted = [...images].sort((a, b) => a.order - b.order);
    const primaryIndex = sorted.findIndex((image) => image.isPrimary);

    setActiveImage(primaryIndex >= 0 ? primaryIndex : 0);
  };

  // Save Agent assignment.
  const handleSaveAssignment = async () => {
    if (!property || assignmentSaving) return;

    const currentAgentId = property.assignedAgent?._id || "";

    if (selectedAgentId === currentAgentId) {
      return;
    }

    try {
      setAssignmentSaving(true);
      setAssignmentError("");
      setAssignmentSuccess("");

      const response = await api.patch<{
        success: boolean;
        message: string;
        data: {
          property: AdminProperty;
        };
      }>(`/properties/${encodeURIComponent(propertyId)}`, {
        assignedAgent: selectedAgentId || null,
      });

      const updatedProperty = response.data.data.property;

      setProperty(updatedProperty);
      setSelectedAgentId(updatedProperty.assignedAgent?._id || "");

      setAssignmentSuccess(
        response.data.message || "Agent assignment updated successfully.",
      );
    } catch (assignmentError: unknown) {
      const message =
        typeof assignmentError === "object" &&
        assignmentError !== null &&
        "response" in assignmentError &&
        typeof assignmentError.response === "object" &&
        assignmentError.response !== null &&
        "data" in assignmentError.response &&
        typeof assignmentError.response.data === "object" &&
        assignmentError.response.data !== null &&
        "message" in assignmentError.response.data &&
        typeof assignmentError.response.data.message === "string"
          ? assignmentError.response.data.message
          : "Unable to update Agent assignment. Please try again.";

      setAssignmentError(message);
    } finally {
      setAssignmentSaving(false);
    }
  };

  const handleUploadImages = async () => {
    if (!property || selectedFiles.length === 0 || imageUploading) return;

    if (selectedFiles.length > 10) {
      setImageError("You can upload a maximum of 10 images at a time.");
      return;
    }

    if (property.images.length + selectedFiles.length > 30) {
      setImageError("A property cannot have more than 30 images.");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    const invalidFile = selectedFiles.find(
      (file) =>
        !allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024,
    );

    if (invalidFile) {
      setImageError(
        "Only JPEG, PNG, or WebP images up to 5 MB each are allowed.",
      );
      return;
    }

    try {
      setImageUploading(true);
      setImageError("");
      setImageSuccess("");

      const formData = new FormData();

      selectedFiles.forEach((file) => {
        formData.append("images", file);
      });

      const response = await api.post<{
        success: boolean;
        message: string;
        data: { images: AdminProperty["images"] };
      }>(`/properties/${encodeURIComponent(propertyId)}/images`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      updateImagesInState(response.data.data.images);
      setSelectedFiles([]);
      setFileInputKey((key) => key + 1);

      setImageSuccess(response.data.message || "Images uploaded successfully.");
    } catch (uploadError: unknown) {
      const message =
        typeof uploadError === "object" &&
        uploadError !== null &&
        "response" in uploadError &&
        typeof uploadError.response === "object" &&
        uploadError.response !== null &&
        "data" in uploadError.response &&
        typeof uploadError.response.data === "object" &&
        uploadError.response.data !== null &&
        "message" in uploadError.response.data &&
        typeof uploadError.response.data.message === "string"
          ? uploadError.response.data.message
          : "Unable to upload images. Please try again.";

      setImageError(message);
    } finally {
      setImageUploading(false);
    }
  };

  const handleSetPrimaryImage = async (publicId?: string) => {
    if (!publicId || imageActionId) return;

    try {
      setImageActionId(publicId);
      setImageError("");
      setImageSuccess("");

      const response = await api.patch<{
        success: boolean;
        message: string;
        data: { images: AdminProperty["images"] };
      }>(`/properties/${encodeURIComponent(propertyId)}/images/primary`, {
        publicId,
      });

      updateImagesInState(response.data.data.images);

      setImageSuccess(response.data.message || "Primary image updated.");
    } catch {
      setImageError("Unable to set the primary image. Please try again.");
    } finally {
      setImageActionId("");
    }
  };

  const handleReorderImage = async (
    index: number,
    direction: "up" | "down",
  ) => {
    const sortedImages = [...(property?.images || [])].sort(
      (a, b) => a.order - b.order,
    );

    const targetIndex = direction === "up" ? index - 1 : index + 1;

    if (
      targetIndex < 0 ||
      targetIndex >= sortedImages.length ||
      imageActionId
    ) {
      return;
    }

    const currentImage = sortedImages[index];
    const targetImage = sortedImages[targetIndex];

    if (!currentImage?.publicId || !targetImage?.publicId) {
      setImageError(
        "Image identifiers are missing. Refresh the property and try again.",
      );
      return;
    }

    const reordered = [...sortedImages];

    [reordered[index], reordered[targetIndex]] = [
      reordered[targetIndex],
      reordered[index],
    ];

    const requestImages = reordered.map((image, order) => ({
      publicId: image.publicId as string,
      order,
    }));

    try {
      setImageActionId(currentImage.publicId);
      setImageError("");
      setImageSuccess("");

      const response = await api.patch<{
        success: boolean;
        message: string;
        data: { images: AdminProperty["images"] };
      }>(`/properties/${encodeURIComponent(propertyId)}/images/reorder`, {
        images: requestImages,
      });

      updateImagesInState(response.data.data.images);

      setImageSuccess(response.data.message || "Gallery order updated.");
    } catch {
      setImageError("Unable to reorder images. Please try again.");
    } finally {
      setImageActionId("");
    }
  };

  const handleDeleteImage = async (publicId?: string) => {
    if (!publicId || imageActionId) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this property image?",
    );

    if (!confirmed) return;

    try {
      setImageActionId(publicId);
      setImageError("");
      setImageSuccess("");

      const response = await api.delete<{
        success: boolean;
        message: string;
        data: { images: AdminProperty["images"] };
      }>(`/properties/${encodeURIComponent(propertyId)}/images`, {
        data: { publicId },
      });

      updateImagesInState(response.data.data.images);

      setImageSuccess(response.data.message || "Image deleted successfully.");
    } catch {
      setImageError("Unable to delete this image. Please try again.");
    } finally {
      setImageActionId("");
    }
  };

  const handleDeleteProperty = async () => {
    if (!property || !canDeleteProperty || propertyDeleting) return;

    if (property.status !== "draft" && property.status !== "archived") {
      setDeleteError(
        "Only draft or archived properties can be deleted. Archive this property first.",
      );
      return;
    }

    const confirmed = window.confirm(
      `This will permanently remove "${property.title}" from active property records. The property will be soft-deleted and will no longer appear in listings. Continue?`,
    );

    if (!confirmed) return;

    const confirmation = window.prompt("Type DELETE to confirm this action.");

    if (confirmation !== "DELETE") {
      if (confirmation !== null) {
        setDeleteError('Deletion cancelled. You must type exactly "DELETE".');
      }
      return;
    }

    try {
      setPropertyDeleting(true);
      setDeleteError("");

      await api.delete(`/properties/${encodeURIComponent(propertyId)}`, {
        data: { confirmation: "DELETE" },
      });

      router.push("/admin/properties");
    } catch (deleteError: unknown) {
      const message =
        typeof deleteError === "object" &&
        deleteError !== null &&
        "response" in deleteError &&
        typeof deleteError.response === "object" &&
        deleteError.response !== null &&
        "data" in deleteError.response &&
        typeof deleteError.response.data === "object" &&
        deleteError.response.data !== null &&
        "message" in deleteError.response.data &&
        typeof deleteError.response.data.message === "string"
          ? deleteError.response.data.message
          : "Unable to delete this property. Please try again.";

      setDeleteError(message);
    } finally {
      setPropertyDeleting(false);
    }
  };

  const handleStatusChange = async (nextStatus: AdminPropertyStatus) => {
    if (!property || !canManageStatus || statusUpdating) return;

    const allowedTransitions = ALLOWED_STATUS_TRANSITIONS[property.status];

    if (!allowedTransitions.includes(nextStatus)) return;

    const confirmationRequired: AdminPropertyStatus[] = [
      "published",
      "archived",
      "sold",
      "rented",
      "leased",
    ];

    if (confirmationRequired.includes(nextStatus)) {
      const confirmed = window.confirm(
        `Are you sure you want to change this property's status to "${formatLabel(nextStatus)}"?`,
      );

      if (!confirmed) return;
    }

    try {
      setStatusUpdating(true);
      setStatusError("");
      setStatusSuccess("");

      const response = await updateAdminPropertyStatus(propertyId, nextStatus);

      setProperty(response.data.property);

      setStatusSuccess(
        `Property status updated to ${formatLabel(nextStatus)}.`,
      );
    } catch {
      setStatusError("Unable to update property status. Please try again.");
    } finally {
      setStatusUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex items-center gap-3 text-[#123C32]">
          <LoaderCircle className="h-6 w-6 animate-spin" />
          <span className="text-sm">Loading property details...</span>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="mx-auto max-w-4xl p-5 py-16 text-center md:p-8">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
          <AlertCircle className="h-8 w-8 text-red-600" />
        </div>

        <h2 className="text-xl font-semibold text-[#123C32]">
          Property Not Available
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error || "The requested property could not be found."}
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => void loadProperty()}
            className="rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white hover:bg-[#1B5143]"
          >
            Try Again
          </button>

          <Link
            href="/admin/properties"
            className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  const images = [...(property.images || [])].sort((a, b) => a.order - b.order);

  const mainImageIndex = activeImage;
  const selectedImage = images[mainImageIndex];

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 p-5 md:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/admin/properties"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#123C32]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Properties
          </Link>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Property Administration
          </p>

          <h2 className="text-2xl font-semibold text-[#123C32] md:text-3xl">
            Property Details
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Review complete property information and listing details.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void loadProperty()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-[#123C32]/15 bg-white px-4 py-3 text-sm font-medium text-[#123C32] hover:bg-[#E7EEE8] disabled:opacity-50"
          >
            <LoaderCircle
              className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </button>

          <Link
            href={`/admin/properties/${property._id}/edit`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143]"
          >
            <Pencil className="h-4 w-4" />
            Edit Property
          </Link>

          {canDeleteProperty && (
            <button
              type="button"
              onClick={() => void handleDeleteProperty()}
              disabled={propertyDeleting}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-5 py-3 text-sm font-medium text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {propertyDeleting ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
              {propertyDeleting ? "Deleting..." : "Delete Property"}
            </button>
          )}
        </div>
      </div>

      {/* Property title and status */}
      <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <PropertyStatusBadge status={property.status} />

              {property.isFeatured && (
                <span className="rounded-full bg-[#C6A15B]/15 px-3 py-1 text-xs font-medium text-[#967337]">
                  Featured
                </span>
              )}

              {property.price.negotiable && (
                <span className="rounded-full bg-[#E7EEE8] px-3 py-1 text-xs font-medium text-[#123C32]">
                  Negotiable
                </span>
              )}
            </div>

            <h1 className="text-xl font-semibold text-[#123C32] md:text-2xl">
              {property.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#C6A15B]" />
                {property.location.locality
                  ? `${property.location.locality}, `
                  : ""}
                {property.location.city}
              </span>

              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-[#C6A15B]" />
                {formatLabel(property.propertyType)}
              </span>

              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-[#C6A15B]" />
                ID: {property._id}
              </span>
            </div>
          </div>

          <div className="shrink-0 lg:text-right">
            <p className="text-xs text-gray-400">Listed Price</p>
            <p className="mt-1 text-2xl font-semibold text-[#123C32]">
              {formatPrice(property)}
            </p>
            <p className="mt-1 text-xs capitalize text-gray-400">
              For {property.purpose}
            </p>
          </div>
        </div>
      </div>

      {/* Listing status management */}
      <DetailSection
        title="Listing Status Management"
        description="Control the property's publication and availability status."
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-gray-600">Current status:</span>
            <PropertyStatusBadge status={property.status} />
          </div>

          {canManageStatus ? (
            <>
              {ALLOWED_STATUS_TRANSITIONS[property.status].length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {ALLOWED_STATUS_TRANSITIONS[property.status].map(
                    (nextStatus) => (
                      <button
                        key={nextStatus}
                        type="button"
                        onClick={() => void handleStatusChange(nextStatus)}
                        disabled={statusUpdating}
                        className="inline-flex items-center justify-center rounded-lg border border-[#123C32]/20 px-4 py-2.5 text-sm font-medium text-[#123C32] transition hover:bg-[#E7EEE8] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {statusUpdating && (
                          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        {formatLabel(nextStatus)}
                      </button>
                    ),
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  No further status transitions are available.
                </p>
              )}

              <p className="text-xs text-gray-500">
                Publishing, archiving, and marking a property as sold, rented,
                or leased requires confirmation.
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-500">
              You can view the listing status, but only Admin and Staff can
              change it.
            </p>
          )}

          {statusError && (
            <p role="alert" className="text-sm text-red-600">
              {statusError}
            </p>
          )}

          {statusSuccess && (
            <p role="status" className="text-sm text-green-700">
              {statusSuccess}
            </p>
          )}
        </div>
      </DetailSection>

      {/* Property image management */}
      <DetailSection
        title="Property Image Management"
        description="Upload and organize property photos. JPEG, PNG, and WebP files up to 5 MB each; maximum 30 images per property."
      >
        <div className="space-y-5">
          <div className="rounded-xl border border-dashed border-[#123C32]/25 bg-[#F7F5EF]/60 p-4 md:p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="property-images"
                  className="mb-2 block text-sm font-semibold text-[#123C32]"
                >
                  Add property images
                </label>

                <input
                  key={fileInputKey}
                  id="property-images"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(event) => {
                    setSelectedFiles(Array.from(event.target.files || []));
                    setImageError("");
                    setImageSuccess("");
                  }}
                  disabled={imageUploading}
                  className="block w-full cursor-pointer text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-[#123C32] file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-white hover:file:bg-[#1B5143] disabled:opacity-50"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Select up to 10 images per upload. {property.images.length}/30
                  images currently stored.
                </p>

                {selectedFiles.length > 0 && (
                  <p className="mt-1 text-xs font-medium text-[#123C32]">
                    {selectedFiles.length} file
                    {selectedFiles.length === 1 ? "" : "s"} selected
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => void handleUploadImages()}
                disabled={
                  selectedFiles.length === 0 ||
                  imageUploading ||
                  property.images.length >= 30
                }
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {imageUploading ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                {imageUploading ? "Uploading..." : "Upload Images"}
              </button>
            </div>
          </div>

          {imageError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {imageError}
            </div>
          )}

          {imageSuccess && (
            <div
              role="status"
              className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
            >
              {imageSuccess}
            </div>
          )}

          {images.length > 0 ? (
            <>
              <div className="overflow-hidden rounded-xl bg-[#F7F5EF]">
                <div className="relative flex h-[260px] items-center justify-center md:h-[480px]">
                  {selectedImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={selectedImage.url}
                      alt={selectedImage.alt || property.title}
                      className="h-full w-full object-contain"
                    />
                  )}

                  {selectedImage?.isPrimary && (
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#123C32] px-3 py-1.5 text-xs font-semibold text-white">
                      Primary image
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {images.map((image, index) => (
                  <div
                    key={image.publicId || image.url}
                    className={`overflow-hidden rounded-xl border bg-white ${
                      mainImageIndex === index
                        ? "border-[#C6A15B] ring-1 ring-[#C6A15B]"
                        : "border-gray-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`Preview property image ${index + 1}`}
                      className="relative block h-40 w-full bg-[#F7F5EF]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image.url}
                        alt={
                          image.alt || `${property.title} image ${index + 1}`
                        }
                        className="h-full w-full object-cover"
                      />

                      {image.isPrimary && (
                        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#123C32] px-2.5 py-1 text-[11px] font-semibold text-white">
                          <Star className="h-3 w-3 fill-current" />
                          Primary
                        </span>
                      )}
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-2 p-3">
                      <span className="text-xs font-medium text-gray-600">
                        Image {index + 1}
                      </span>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {canManageImageControls && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                void handleReorderImage(index, "up")
                              }
                              disabled={
                                index === 0 ||
                                Boolean(imageActionId) ||
                                !image.publicId
                              }
                              aria-label={`Move image ${index + 1} earlier`}
                              title="Move earlier"
                              className="rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              <ChevronUp className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                void handleReorderImage(index, "down")
                              }
                              disabled={
                                index === images.length - 1 ||
                                Boolean(imageActionId) ||
                                !image.publicId
                              }
                              aria-label={`Move image ${index + 1} later`}
                              title="Move later"
                              className="rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              <ChevronDown className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                void handleSetPrimaryImage(image.publicId)
                              }
                              disabled={
                                image.isPrimary ||
                                Boolean(imageActionId) ||
                                !image.publicId
                              }
                              className="inline-flex items-center gap-1 rounded-md border border-[#C6A15B]/40 px-2.5 py-2 text-xs font-medium text-[#967337] hover:bg-[#C6A15B]/10 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              {imageActionId === image.publicId ? (
                                <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <Star className="h-3.5 w-3.5" />
                              )}
                              {image.isPrimary ? "Primary" : "Set primary"}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                void handleDeleteImage(image.publicId)
                              }
                              disabled={
                                Boolean(imageActionId) || !image.publicId
                              }
                              aria-label={`Delete image ${index + 1}`}
                              title="Delete image"
                              className="rounded-md border border-red-200 p-2 text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              {imageActionId === image.publicId ? (
                                <LoaderCircle className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4" />
                              )}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex min-h-56 flex-col items-center justify-center rounded-xl bg-[#F7F5EF] px-5 text-center text-gray-400">
              <ImagePlus className="mb-3 h-12 w-12" />

              <p className="text-sm font-medium text-gray-600">
                No property images uploaded yet.
              </p>

              <p className="mt-1 text-xs">
                Choose image files above to add the first photos.
              </p>
            </div>
          )}
        </div>
      </DetailSection>

      {/* Main details grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DetailSection
          title="Property Overview"
          description="Basic classification and listing information"
        >
          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            <DetailItem label="Purpose" value={formatLabel(property.purpose)} />
            <DetailItem
              label="Category"
              value={formatLabel(property.category)}
            />
            <DetailItem
              label="Property Type"
              value={formatLabel(property.propertyType)}
            />
            <DetailItem label="Status" value={formatLabel(property.status)} />
            <DetailItem
              label="Featured Listing"
              value={property.isFeatured ? "Yes" : "No"}
            />
            <DetailItem
              label="Price Negotiable"
              value={property.price.negotiable ? "Yes" : "No"}
            />
            <DetailItem label="Currency" value={property.price.currency} />
            <DetailItem
              label="Price Frequency"
              value={formatLabel(property.price.frequency)}
            />
          </div>
        </DetailSection>

        <DetailSection
          title="Location Information"
          description="Registered property address and locality"
        >
          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            <DetailItem label="Address" value={property.location.address} />
            <DetailItem label="Locality" value={property.location.locality} />
            <DetailItem label="City" value={property.location.city} />
            <DetailItem label="State" value={property.location.state} />
            <DetailItem label="Country" value={property.location.country} />
            <DetailItem
              label="Postal Code"
              value={property.location.postalCode}
            />
            <DetailItem label="Latitude" value={property.location.latitude} />
            <DetailItem label="Longitude" value={property.location.longitude} />
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              property.location.latitude !== undefined &&
                property.location.longitude !== undefined
                ? `${property.location.latitude},${property.location.longitude}`
                : [
                    property.location.address,
                    property.location.locality,
                    property.location.city,
                    property.location.state,
                    property.location.country,
                  ]
                    .filter(Boolean)
                    .join(", "),
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#123C32]/15 px-4 py-2.5 text-sm font-medium text-[#123C32] hover:bg-[#E7EEE8]"
          >
            <MapPin className="h-4 w-4" />
            View on Google Maps
          </a>
        </DetailSection>

        <DetailSection
          title="Property Specifications"
          description="Area measurements and physical features"
        >
          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            <DetailItem
              label="Carpet Area"
              value={
                property.area.carpetArea
                  ? `${property.area.carpetArea.toLocaleString("en-IN")} ${property.area.unit}`
                  : undefined
              }
            />
            <DetailItem
              label="Built-up Area"
              value={
                property.area.builtUpArea
                  ? `${property.area.builtUpArea.toLocaleString("en-IN")} ${property.area.unit}`
                  : undefined
              }
            />
            <DetailItem
              label="Super Built-up Area"
              value={
                property.area.superBuiltUpArea
                  ? `${property.area.superBuiltUpArea.toLocaleString("en-IN")} ${property.area.unit}`
                  : undefined
              }
            />
            <DetailItem
              label="Plot Area"
              value={
                property.area.plotArea
                  ? `${property.area.plotArea.toLocaleString("en-IN")} ${property.area.unit}`
                  : undefined
              }
            />
            <DetailItem label="Bedrooms" value={property.bedrooms} />
            <DetailItem label="Bathrooms" value={property.bathrooms} />
            <DetailItem label="Balconies" value={property.balconies} />
            <DetailItem
              label="Furnishing"
              value={formatLabel(property.furnishing)}
            />
            <DetailItem
              label="Facing Direction"
              value={formatLabel(property.facing)}
            />
            <DetailItem label="Parking Spaces" value={property.parkingSpaces} />
            <DetailItem label="Floor Number" value={property.floorNumber} />
            <DetailItem label="Total Floors" value={property.totalFloors} />
          </div>
        </DetailSection>

        <DetailSection
          title="Property Description"
          description="Full description provided for this listing"
        >
          <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
            {property.description || "No description available."}
          </p>
        </DetailSection>
      </div>

      {/* Amenities */}
      <DetailSection
        title="Amenities and Facilities"
        description="Features available with this property"
      >
        {property.amenities.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {property.amenities.map((amenity) => (
              <span
                key={amenity}
                className="inline-flex items-center gap-2 rounded-lg bg-[#E7EEE8] px-4 py-2.5 text-sm text-[#123C32]"
              >
                <CheckCircle2 className="h-4 w-4 text-[#C6A15B]" />
                {amenity}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400">No amenities have been added.</p>
        )}
      </DetailSection>

      {/* Audit information */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DetailSection
          title="Assignment and Administration"
          description="Internal ownership and record management"
        >
          {/* Agent assignment management */}
          <div className="border-b border-gray-100 py-4">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#E7EEE8] p-2">
                <UserRound className="h-5 w-5 text-[#123C32]" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-400">
                  Currently Assigned Agent
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {property.assignedAgent?.name || "Unassigned"}
                </p>

                {property.assignedAgent?.email && (
                  <p className="mt-1 text-xs text-gray-500">
                    {property.assignedAgent.email}
                  </p>
                )}

                {property.assignedAgent?.phone && (
                  <p className="mt-1 text-xs text-gray-500">
                    {property.assignedAgent.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <label
                htmlFor="assigned-agent"
                className="block text-sm font-medium text-gray-700"
              >
                Assign or Reassign Agent
              </label>

              <select
                id="assigned-agent"
                value={selectedAgentId}
                onChange={(event) => {
                  setSelectedAgentId(event.target.value);
                  setAssignmentError("");
                  setAssignmentSuccess("");
                }}
                disabled={agentsLoading || assignmentSaving}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10 disabled:cursor-not-allowed disabled:bg-gray-50"
              >
                <option value="">Unassigned</option>

                {agents.map((agent) => (
                  <option key={agent._id} value={agent._id}>
                    {agent.name} ({agent.email})
                  </option>
                ))}
              </select>

              {agentsLoading && (
                <p className="flex items-center gap-2 text-xs text-gray-500">
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                  Loading active Agents...
                </p>
              )}

              {agentsError && (
                <p role="alert" className="text-xs text-red-600">
                  {agentsError}
                </p>
              )}

              <p className="text-xs text-gray-500">
                Select an active Agent or choose Unassigned to remove the
                current assignment.
              </p>

              {assignmentError && (
                <p role="alert" className="text-sm text-red-600">
                  {assignmentError}
                </p>
              )}

              {assignmentSuccess && (
                <p role="status" className="text-sm text-green-700">
                  {assignmentSuccess}
                </p>
              )}

              <button
                type="button"
                onClick={() => void handleSaveAssignment()}
                disabled={
                  agentsLoading ||
                  assignmentSaving ||
                  selectedAgentId === (property.assignedAgent?._id || "")
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123C32] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {assignmentSaving && (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                )}

                {assignmentSaving ? "Saving Assignment..." : "Save Assignment"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            <DetailItem label="Created By" value={property.createdBy?.name} />
            <DetailItem
              label="Created By Email"
              value={property.createdBy?.email}
            />
            <DetailItem
              label="Last Updated By"
              value={property.updatedBy?.name}
            />
            <DetailItem
              label="Updated By Email"
              value={property.updatedBy?.email}
            />
          </div>
        </DetailSection>

        <DetailSection
          title="Record Timeline"
          description="Creation and last modification timestamps"
        >
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#E7EEE8] p-2">
                <CalendarDays className="h-5 w-5 text-[#123C32]" />
              </div>

              <div>
                <p className="text-xs text-gray-400">Created At</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {formatDate(property.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#F7F5EF] p-2">
                <Pencil className="h-5 w-5 text-[#C6A15B]" />
              </div>

              <div>
                <p className="text-xs text-gray-400">Last Updated At</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {formatDate(property.updatedAt)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#E7EEE8] p-2">
                <ShieldCheck className="h-5 w-5 text-[#123C32]" />
              </div>

              <div>
                <p className="text-xs text-gray-400">Property Record ID</p>
                <p className="mt-1 break-all text-sm font-medium text-gray-800">
                  {property._id}
                </p>
              </div>
            </div>
          </div>
        </DetailSection>
      </div>

      {deleteError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {deleteError}
        </div>
      )}

      {/* Footer actions */}
      <div className="flex flex-wrap justify-between gap-3 rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
        <Link
          href="/admin/properties"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Properties
        </Link>

        <Link
          href={`/admin/properties/${property._id}/edit`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white hover:bg-[#1B5143]"
        >
          <Pencil className="h-4 w-4" />
          Edit Property
        </Link>
      </div>
    </div>
  );
}
