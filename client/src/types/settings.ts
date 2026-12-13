
export type Currency = "INR" | "USD" | "GBP" | "EUR" | "AED";

export type Language = "en";

export type DateFormat =
  | "DD/MM/YYYY"
  | "MM/DD/YYYY"
  | "YYYY-MM-DD";

export interface CompanyProfile {
  companyName: string;
  tagline: string;
  description: string;
  logo: string;
  websiteUrl: string;
}

export interface BusinessContact {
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

export interface SocialMedia {
  instagram: string;
  facebook: string;
  linkedin: string;
  youtube: string;
}

export interface EmailSettings {
  senderName: string;
  senderEmail: string;
  notifyAdminOnEnquiry: boolean;
  sendCustomerEnquiryConfirmation: boolean;
}

export interface NotificationSettings {
  newEnquiryNotification: boolean;
  customerConfirmation: boolean;
  adminEmailNotifications: boolean;
}

export interface GeneralSettings {
  currency: Currency;
  currencySymbol: string;
  timezone: string;
  language: Language;
  dateFormat: DateFormat;
}

export interface Settings {
  _id?: string;
  companyProfile: CompanyProfile;
  businessContact: BusinessContact;
  socialMedia: SocialMedia;
  emailSettings: EmailSettings;
  notificationSettings: NotificationSettings;
  generalSettings: GeneralSettings;
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateSettingsInput {
  companyProfile?: CompanyProfile;
  businessContact?: BusinessContact;
  socialMedia?: SocialMedia;
  emailSettings?: EmailSettings;
  notificationSettings?: NotificationSettings;
  generalSettings?: GeneralSettings;
}

export interface PublicSettings {
  companyProfile: CompanyProfile;
  businessContact: BusinessContact;
  socialMedia: SocialMedia;
}

export interface SettingsApiResponse {
  success: boolean;
  message: string;
  data: {
    settings: Settings;
  };
}

export interface PublicSettingsApiResponse {
  success: boolean;
  message: string;
  data: {
    settings: PublicSettings;
  };
}
