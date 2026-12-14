
export const ENQUIRY_PURPOSES = [
  "sale",
  "rent",
  "lease",
  "general",
] as const;

export type EnquiryPurpose =
  (typeof ENQUIRY_PURPOSES)[number];

export const ENQUIRY_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "converted",
  "closed",
] as const;

export type EnquiryStatus =
  (typeof ENQUIRY_STATUSES)[number];

export interface EnquiryProperty {
  _id: string;
  title: string;
  slug: string;
  purpose: EnquiryPurpose;
  location: {
    address: string;
    locality: string;
    city: string;
    state: string;
    country: string;
  };
}

export interface EnquiryAgent {
  _id: string;
  name: string;
  email: string;
}

export interface Enquiry {
  _id: string;
  property: EnquiryProperty | null;
  customerName: string;
  email: string;
  phone: string;
  message: string;
  purpose: EnquiryPurpose;
  status: EnquiryStatus;
  assignedAgent?: EnquiryAgent | null;
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface EnquiryFilters {
  search?: string;
  status?: EnquiryStatus;
  purpose?: EnquiryPurpose;
  property?: string;
  assignedAgent?: string;
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "updatedAt";
  sortOrder?: "asc" | "desc";
}

export interface EnquiriesResponse {
  success: boolean;
  message: string;
  data: {
    enquiries: Enquiry[];
    pagination: EnquiryPagination;
  };
}

export interface EnquiryDetailsResponse {
  success: boolean;
  message: string;
  data: {
    enquiry: Enquiry;
  };
}

export interface UpdateEnquiryInput {
  status?: EnquiryStatus;
  internalNotes?: string;
}

export interface AssignEnquiryInput {
  assignedAgent: string | null;
}
