export const PROPERTY_PURPOSES = ["sale", "rent", "lease"] as const;

export type PropertyPurpose = (typeof PROPERTY_PURPOSES)[number];

export const PROPERTY_CATEGORIES = [
  "residential",
  "commercial",
  "plot",
] as const;

export type PropertyCategory = (typeof PROPERTY_CATEGORIES)[number];

export const PROPERTY_TYPES = [
  "apartment",
  "independent_house",
  "villa",
  "penthouse",
  "studio",
  "builder_floor",
  "office",
  "retail_shop",
  "showroom",
  "warehouse",
  "industrial",
  "coworking_space",
  "residential_plot",
  "commercial_plot",
  "agricultural_land",
  "other",
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const PROPERTY_STATUSES = [
  "draft",
  "published",
  "under_offer",
  "sold",
  "rented",
  "leased",
  "archived",
] as const;

export type PropertyStatus = (typeof PROPERTY_STATUSES)[number];

export const FURNISHING_TYPES = [
  "unfurnished",
  "semi_furnished",
  "furnished",
] as const;

export type FurnishingType = (typeof FURNISHING_TYPES)[number];

export const FACING_DIRECTIONS = [
  "north",
  "south",
  "east",
  "west",
  "north_east",
  "north_west",
  "south_east",
  "south_west",
] as const;

export type FacingDirection = (typeof FACING_DIRECTIONS)[number];
