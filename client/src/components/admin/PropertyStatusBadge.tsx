import type { AdminPropertyStatus } from "@/services/admin-property.service";

interface PropertyStatusBadgeProps {
  status: AdminPropertyStatus;
}

const statusStyles: Record<AdminPropertyStatus, string> = {
  draft: "bg-gray-100 text-gray-700",
  published: "bg-green-100 text-green-700",
  under_offer: "bg-amber-100 text-amber-700",
  sold: "bg-blue-100 text-blue-700",
  rented: "bg-purple-100 text-purple-700",
  leased: "bg-indigo-100 text-indigo-700",
  archived: "bg-red-100 text-red-700",
};

const statusLabels: Record<AdminPropertyStatus, string> = {
  draft: "Draft",
  published: "Published",
  under_offer: "Under Offer",
  sold: "Sold",
  rented: "Rented",
  leased: "Leased",
  archived: "Archived",
};

export default function PropertyStatusBadge({
  status,
}: PropertyStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
