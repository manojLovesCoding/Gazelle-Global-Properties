
import mongoose, { Schema } from "mongoose";

export interface ICompanyProfile {
  companyName: string;
  tagline: string;
  description: string;
  logo: string;
  websiteUrl: string;
}

export interface IBusinessContact {
  phone: string;
  email: string;
  whatsapp: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  googleMapsUrl: string;
}

export interface ISocialMedia {
  instagram: string;
  facebook: string;
  linkedin: string;
  youtube: string;
}

export interface IEmailSettings {
  senderName: string;
  senderEmail: string;
  notifyAdminOnEnquiry: boolean;
  sendCustomerEnquiryConfirmation: boolean;
}

export interface INotificationSettings {
  newEnquiryNotification: boolean;
  customerConfirmation: boolean;
  adminEmailNotifications: boolean;
}

export interface IGeneralSettings {
  currency: string;
  currencySymbol: string;
  timezone: string;
  language: string;
  dateFormat: string;
}

export interface ISettings {
  companyProfile: ICompanyProfile;
  businessContact: IBusinessContact;
  socialMedia: ISocialMedia;
  emailSettings: IEmailSettings;
  notificationSettings: INotificationSettings;
  generalSettings: IGeneralSettings;
  createdAt: Date;
  updatedAt: Date;
}

const companyProfileSchema = new Schema<ICompanyProfile>(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
      default: "Gazelle Global Properties",
      maxlength: 150,
    },
    tagline: {
      type: String,
      trim: true,
      default: "Your Property. Our Commitment.",
      maxlength: 200,
    },
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2000,
    },
    logo: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2048,
    },
    websiteUrl: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2048,
    },
  },
  { _id: false },
);

const businessContactSchema = new Schema<IBusinessContact>(
  {
    phone: {
      type: String,
      trim: true,
      default: "",
      maxlength: 20,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
      maxlength: 254,
    },
    whatsapp: {
      type: String,
      trim: true,
      default: "",
      maxlength: 20,
    },
    address: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500,
    },
    city: {
      type: String,
      trim: true,
      default: "Bengaluru",
      maxlength: 100,
    },
    state: {
      type: String,
      trim: true,
      default: "Karnataka",
      maxlength: 100,
    },
    country: {
      type: String,
      trim: true,
      default: "India",
      maxlength: 100,
    },
    postalCode: {
      type: String,
      trim: true,
      default: "",
      maxlength: 20,
    },
    googleMapsUrl: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2048,
    },
  },
  { _id: false },
);

const socialMediaSchema = new Schema<ISocialMedia>(
  {
    instagram: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2048,
    },
    facebook: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2048,
    },
    linkedin: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2048,
    },
    youtube: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2048,
    },
  },
  { _id: false },
);

const emailSettingsSchema = new Schema<IEmailSettings>(
  {
    senderName: {
      type: String,
      trim: true,
      default: "Gazelle Global Properties",
      maxlength: 150,
    },
    senderEmail: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
      maxlength: 254,
    },
    notifyAdminOnEnquiry: {
      type: Boolean,
      default: true,
    },
    sendCustomerEnquiryConfirmation: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false },
);

const notificationSettingsSchema = new Schema<INotificationSettings>(
  {
    newEnquiryNotification: {
      type: Boolean,
      default: true,
    },
    customerConfirmation: {
      type: Boolean,
      default: true,
    },
    adminEmailNotifications: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false },
);

const generalSettingsSchema = new Schema<IGeneralSettings>(
  {
    currency: {
      type: String,
      default: "INR",
      enum: ["INR", "USD", "GBP", "EUR", "AED"],
    },
    currencySymbol: {
      type: String,
      default: "₹",
      maxlength: 5,
    },
    timezone: {
      type: String,
      default: "Asia/Kolkata",
      maxlength: 100,
    },
    language: {
      type: String,
      default: "en",
      enum: ["en"],
    },
    dateFormat: {
      type: String,
      default: "DD/MM/YYYY",
      enum: ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"],
    },
  },
  { _id: false },
);

const settingsSchema = new Schema<ISettings>(
  {
    companyProfile: {
      type: companyProfileSchema,
      default: () => ({}),
    },
    businessContact: {
      type: businessContactSchema,
      default: () => ({}),
    },
    socialMedia: {
      type: socialMediaSchema,
      default: () => ({}),
    },
    emailSettings: {
      type: emailSettingsSchema,
      default: () => ({}),
    },
    notificationSettings: {
      type: notificationSettingsSchema,
      default: () => ({}),
    },
    generalSettings: {
      type: generalSettingsSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Settings =
  mongoose.models.Settings ||
  mongoose.model<ISettings>("Settings", settingsSchema);

export default Settings;
