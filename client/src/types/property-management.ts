
import type {
  Property,
  PropertyPurpose,
  PropertyCategory,
  PropertyType,
} from "@/types/property";

export type PropertyManagementStatus =
  | "draft"
  | "published"
  | "under_offer"
  | "sold"
  | "rented"
  | "leased"
  | "archived";

export interface ManagedProperty extends Property {
  status: PropertyManagementStatus;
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

export interface PropertyManagementFilters {
  search?: string;
  purpose?: PropertyPurpose;
  category?: PropertyCategory;
  propertyType?: PropertyType;
  status?: PropertyManagementStatus;
  city?: string;
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "price";
  sortOrder?: "asc" | "desc";
}

export interface PropertyManagementPagination {
  currentPage: number;
  limit: number;
  totalProperties: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ManagedPropertiesResponse {
  success: boolean;
  message: string;
  data: {
    properties: ManagedProperty[];
    pagination: PropertyManagementPagination;
  };
}

export interface ManagedPropertyDetailsResponse {
  success: boolean;
  message: string;
  data: {
    property: ManagedProperty;
  };
}

export interface UpdateManagedPropertyInput {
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
  assignedAgent?: string | null;
  isFeatured?: boolean;
}
