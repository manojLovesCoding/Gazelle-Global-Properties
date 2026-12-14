
import mongoose, { Schema, Types } from "mongoose";

import {
  ENQUIRY_PURPOSES,
  ENQUIRY_STATUSES,
  type EnquiryPurpose,
  type EnquiryStatus,
} from "../types/enquiry.types.js";

export interface IEnquiry {
  property: Types.ObjectId | null;
  customerName: string;
  email: string;
  phone: string;
  message: string;
  purpose: EnquiryPurpose;
  status: EnquiryStatus;
  assignedAgent?: Types.ObjectId | null;
  internalNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const enquirySchema = new Schema<IEnquiry>(
  {
    property: {
      type: Schema.Types.ObjectId,
      ref: "Property",
      default: null,
      required: false,
      index: true,
    },

    customerName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },

    purpose: {
      type: String,
      enum: ENQUIRY_PURPOSES,
      required: true,
    },

    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: "new",
      required: true,
    },

    assignedAgent: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    internalNotes: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ assignedAgent: 1, status: 1, createdAt: -1 });
enquirySchema.index({ property: 1, createdAt: -1 });
enquirySchema.index({ email: 1, createdAt: -1 });

const Enquiry = mongoose.model<IEnquiry>(
  "Enquiry",
  enquirySchema,
);

export default Enquiry;
