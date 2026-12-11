import mongoose, { Schema, Types } from "mongoose";

import {
  PROPERTY_PURPOSES,
  PROPERTY_CATEGORIES,
  PROPERTY_TYPES,
  PROPERTY_STATUSES,
  FURNISHING_TYPES,
  FACING_DIRECTIONS,
  type PropertyPurpose,
  type PropertyCategory,
  type PropertyType,
  type PropertyStatus,
  type FurnishingType,
  type FacingDirection,
} from "../types/property.types.js";

export interface IProperty {
  title: string;
  slug: string;
  description: string;

  purpose: PropertyPurpose;
  category: PropertyCategory;
  propertyType: PropertyType;
  status: PropertyStatus;

  price: {
    amount: number;
    currency: string;
    frequency: "one_time" | "monthly" | "yearly";
    negotiable: boolean;
  };

  location: {
    address: string;
    locality: string;
    city: string;
    state: string;
    country: string;
    postalCode?: string;
    latitude?: number;
    longitude?: number;
  };

  area: {
    carpetArea?: number;
    builtUpArea?: number;
    superBuiltUpArea?: number;
    plotArea?: number;
    unit: "sqft" | "sqm";
  };

  bedrooms?: number;
  bathrooms?: number;
  balconies?: number;

  furnishing?: FurnishingType;
  facing?: FacingDirection;

  floorNumber?: number;
  totalFloors?: number;
  parkingSpaces?: number;

  amenities: string[];

  images: {
    url: string;
    publicId?: string;
    alt?: string;
    isPrimary: boolean;
    order: number;
  }[];

  assignedAgent?: Types.ObjectId;
  createdBy: Types.ObjectId;
  updatedBy?: Types.ObjectId;

  isFeatured: boolean;
  publishedAt?: Date;

  isDeleted: boolean;
  deletedAt?: Date;
  deletedBy?: Types.ObjectId;

  createdAt?: Date;
  updatedAt?: Date;
}

const propertySchema = new Schema<IProperty>(
  {
    title: {
      type: String,
      required: [true, "Property title is required."],
      trim: true,
      minlength: 5,
      maxlength: 150,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Property description is required."],
      trim: true,
      minlength: 20,
      maxlength: 10000,
    },

    purpose: {
      type: String,
      enum: PROPERTY_PURPOSES,
      required: true,
    },

    category: {
      type: String,
      enum: PROPERTY_CATEGORIES,
      required: true,
    },

    propertyType: {
      type: String,
      enum: PROPERTY_TYPES,
      required: true,
    },

    status: {
      type: String,
      enum: PROPERTY_STATUSES,
      default: "draft",
      required: true,
    },

    price: {
      amount: {
        type: Number,
        required: true,
        min: 0,
      },
      currency: {
        type: String,
        default: "INR",
        uppercase: true,
        trim: true,
      },
      frequency: {
        type: String,
        enum: ["one_time", "monthly", "yearly"],
        required: true,
      },
      negotiable: {
        type: Boolean,
        default: false,
      },
    },

    location: {
      address: {
        type: String,
        required: true,
        trim: true,
      },
      locality: {
        type: String,
        required: true,
        trim: true,
      },
      city: {
        type: String,
        required: true,
        trim: true,
        default: "Bengaluru",
      },
      state: {
        type: String,
        required: true,
        trim: true,
        default: "Karnataka",
      },
      country: {
        type: String,
        required: true,
        trim: true,
        default: "India",
      },
      postalCode: {
        type: String,
        trim: true,
      },
      latitude: {
        type: Number,
        min: -90,
        max: 90,
      },
      longitude: {
        type: Number,
        min: -180,
        max: 180,
      },
    },

    area: {
      carpetArea: { type: Number, min: 0 },
      builtUpArea: { type: Number, min: 0 },
      superBuiltUpArea: { type: Number, min: 0 },
      plotArea: { type: Number, min: 0 },
      unit: {
        type: String,
        enum: ["sqft", "sqm"],
        default: "sqft",
        required: true,
      },
    },

    bedrooms: { type: Number, min: 0 },
    bathrooms: { type: Number, min: 0 },
    balconies: { type: Number, min: 0 },

    furnishing: {
      type: String,
      enum: FURNISHING_TYPES,
    },

    facing: {
      type: String,
      enum: FACING_DIRECTIONS,
    },

    floorNumber: { type: Number, min: 0 },
    totalFloors: { type: Number, min: 0 },
    parkingSpaces: { type: Number, min: 0 },

    amenities: {
      type: [String],
      default: [],
    },

    images: [
      {
        _id: false,
        url: {
          type: String,
          required: true,
          trim: true,
        },
        publicId: {
          type: String,
          trim: true,
        },
        alt: {
          type: String,
          trim: true,
          maxlength: 200,
        },
        isPrimary: {
          type: Boolean,
          default: false,
        },
        order: {
          type: Number,
          default: 0,
          min: 0,
        },
      },
    ],

    assignedAgent: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    publishedAt: {
      type: Date,
    },

    isDeleted: {
      type: Boolean,
      default: false,
      required: true,
    },

    deletedAt: {
      type: Date,
    },

    deletedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);

// Indexes for property search and filtering
propertySchema.index({ status: 1, purpose: 1, category: 1 });
propertySchema.index({ "location.city": 1, "location.locality": 1 });
propertySchema.index({ "price.amount": 1 });
propertySchema.index({ assignedAgent: 1 });
propertySchema.index({ createdAt: -1 });
propertySchema.index({ isDeleted: 1, status: 1 });

const Property =
  mongoose.models.Property ||
  mongoose.model<IProperty>("Property", propertySchema);

export default Property;
