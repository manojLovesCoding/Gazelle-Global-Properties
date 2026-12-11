
export type PropertyPurpose = "sale" | "rent" | "lease";

export type PropertyCategory =
  | "residential"
  | "commercial"
  | "plot";

export type PropertyType =
  | "apartment"
  | "independent_house"
  | "villa"
  | "penthouse"
  | "studio"
  | "builder_floor"
  | "office"
  | "retail_shop"
  | "showroom"
  | "warehouse"
  | "industrial"
  | "coworking_space"
  | "residential_plot"
  | "commercial_plot"
  | "agricultural_land"
  | "other";

export interface PropertyPrice {
  amount: number;
  currency: string;
  frequency: "one_time" | "monthly" | "yearly";
  negotiable: boolean;
}

export interface PropertyLocation {
  address: string;
  locality: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
}

export interface PropertyArea {
  carpetArea?: number;
  builtUpArea?: number;
  superBuiltUpArea?: number;
  plotArea?: number;
  unit: "sqft" | "sqm";
}

export interface PropertyImage {
  url: string;
  publicId?: string;
  alt?: string;
  isPrimary: boolean;
  order: number;
}

export interface Property {
  _id: string;
  title: string;
  slug: string;
  description: string;
  purpose: PropertyPurpose;
  category: PropertyCategory;
  propertyType: PropertyType;
  price: PropertyPrice;
  location: PropertyLocation;
  area: PropertyArea;
  bedrooms?: number;
  bathrooms?: number;
  balconies?: number;
  furnishing?: "unfurnished" | "semi_furnished" | "furnished";
  facing?: string;
  floorNumber?: number;
  totalFloors?: number;
  parkingSpaces?: number;
  amenities: string[];
  images: PropertyImage[];
  isFeatured: boolean;
  publishedAt?: string;
  createdAt?: string;
}

export interface PropertyPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PublicPropertyResponse {
  success: boolean;
  message: string;
  data: {
    properties: Property[];
    pagination: PropertyPagination;
  };
}


export interface PublicPropertyDetailsResponse {
  success: boolean;
  message: string;
  data: {
    property: Property;
  };
}


export interface PublicPropertyFilters {
  search?: string;
  purpose?: PropertyPurpose;
  category?: PropertyCategory;
  propertyType?: PropertyType;
  city?: string;
  locality?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  isFeatured?: boolean;
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "price";
  sortOrder?: "asc" | "desc";
}
