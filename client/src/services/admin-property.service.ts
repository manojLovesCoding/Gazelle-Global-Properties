
import api from "@/lib/axios";

import type {
  Property,
  PropertyPurpose,
  PropertyCategory,
  PropertyType,
} from "@/types/property";

export type AdminPropertyStatus =
  | "draft"
  | "published"
  | "under_offer"
  | "sold"
  | "rented"
  | "leased"
  | "archived";

export interface AdminProperty extends Property {
  status: AdminPropertyStatus;
  updatedAt?: string;

  assignedAgent?: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
  } | null;

  createdBy?: {
    _id: string;
    name: string;
    email: string;
    role: string;
  };

  updatedBy?: {
    _id: string;
    name: string;
    email: string;
    role: string;
  };

  isDeleted?: boolean;
  deletedAt?: string;
}

export interface AdminPropertyFilters {
  search?: string;
  purpose?: PropertyPurpose;
  category?: PropertyCategory;
  propertyType?: PropertyType;
  status?: AdminPropertyStatus;
  city?: string;
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "price";
  sortOrder?: "asc" | "desc";
}

export interface AdminPropertyPagination {
  currentPage: number;
  limit: number;
  totalProperties: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AdminPropertiesResponse {
  success: boolean;
  message: string;
  data: {
    properties: AdminProperty[];
    pagination: AdminPropertyPagination;
  };
}

export interface AdminPropertyDetailsResponse {
  success: boolean;
  message: string;
  data: {
    property: AdminProperty;
  };
}

export interface UpdateAdminPropertyInput {
  title?: string;
  description?: string;
  purpose?: PropertyPurpose;
  category?: PropertyCategory;
  propertyType?: PropertyType;

  price?: {
    amount: number;
    currency: string;
    frequency: "one_time" | "monthly" | "yearly";
    negotiable: boolean;
  };

  location?: {
    address: string;
    locality: string;
    city: string;
    state: string;
    country: string;
    postalCode?: string;
    latitude?: number;
    longitude?: number;
  };

  area?: {
    carpetArea?: number;
    builtUpArea?: number;
    superBuiltUpArea?: number;
    plotArea?: number;
    unit: "sqft" | "sqm";
  };

  bedrooms?: number;
  bathrooms?: number;
  balconies?: number;
  furnishing?: "unfurnished" | "semi_furnished" | "furnished";
  facing?:
    | "north"
    | "south"
    | "east"
    | "west"
    | "north_east"
    | "north_west"
    | "south_east"
    | "south_west";
  floorNumber?: number;
  totalFloors?: number;
  parkingSpaces?: number;
  amenities?: string[];
  assignedAgent?: string;
  isFeatured?: boolean;
}

export const getAdminProperties = async (
  filters: AdminPropertyFilters = {},
): Promise<AdminPropertiesResponse> => {
  const response = await api.get<AdminPropertiesResponse>(
    "/properties",
    {
      params: filters,
    },
  );

  return response.data;
};

export const getAdminPropertyById = async (
  id: string,
): Promise<AdminPropertyDetailsResponse> => {
  const response = await api.get<AdminPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}`,
  );

  return response.data;
};

export const updateAdminProperty = async (
  id: string,
  data: UpdateAdminPropertyInput,
): Promise<AdminPropertyDetailsResponse> => {
  const response = await api.patch<AdminPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}`,
    data,
  );

  return response.data;
};

export const updateAdminPropertyStatus = async (
  id: string,
  status: AdminPropertyStatus,
): Promise<AdminPropertyDetailsResponse> => {
  const response = await api.patch<AdminPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}/status`,
    { status },
  );

  return response.data;
};