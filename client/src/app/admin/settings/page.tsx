"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Bell,
  Building2,
  CheckCircle2,
  LoaderCircle,
  Mail,
  MapPin,
  RefreshCw,
  Save,
  Settings as SettingsIcon,
  Share2,
} from "lucide-react";
import { toast } from "sonner";

import { getSettings, updateSettings } from "@/services/settings.service";

import type { Settings, UpdateSettingsInput } from "@/types/settings";

type SectionKey =
  | "companyProfile"
  | "businessContact"
  | "socialMedia"
  | "emailSettings"
  | "notificationSettings"
  | "generalSettings";

const sections: {
  id: SectionKey;
  label: string;
  description: string;
  icon: typeof Building2;
}[] = [
  {
    id: "companyProfile",
    label: "Company Profile",
    description: "Company identity and branding",
    icon: Building2,
  },
  {
    id: "businessContact",
    label: "Business Contact",
    description: "Contact details and address",
    icon: MapPin,
  },
  {
    id: "socialMedia",
    label: "Social Media",
    description: "Official social media profiles",
    icon: Share2,
  },
  {
    id: "emailSettings",
    label: "Email Settings",
    description: "Email sender and preferences",
    icon: Mail,
  },
  {
    id: "notificationSettings",
    label: "Notifications",
    description: "Platform notification preferences",
    icon: Bell,
  },
  {
    id: "generalSettings",
    label: "General Settings",
    description: "Currency, timezone and formats",
    icon: SettingsIcon,
  },
];

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#252B27] outline-none transition placeholder:text-gray-400 focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10";

const labelClass = "mb-2 block text-sm font-medium text-[#343B36]";

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  maxLength,
}: TextFieldProps) {
  return (
    <div>
      <label className={labelClass}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        className={inputClass}
      />
    </div>
  );
}

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: TextAreaFieldProps) {
  return (
    <div>
      <label className={labelClass}>{label}</label>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`${inputClass} resize-y`}
      />
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: {
    label: string;
    value: string;
  }[];
}

function SelectField({ label, value, onChange, options }: SelectFieldProps) {
  return (
    <div>
      <label className={labelClass}>{label}</label>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

interface ToggleFieldProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ToggleField({
  label,
  description,
  checked,
  onChange,
}: ToggleFieldProps) {
  return (
    <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-xl">
        <p className="text-sm font-semibold text-[#252B27]">{label}</p>

        <p className="mt-1.5 text-sm leading-6 text-gray-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-[#123C32]" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);

  const [activeSection, setActiveSection] =
    useState<SectionKey>("companyProfile");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getSettings();

      setSettings(response.data.settings);
    } catch {
      setError("Unable to load settings. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const fetchSettings = async () => {
      try {
        const response = await getSettings();

        if (isMounted) {
          setSettings(response.data.settings);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load settings. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void fetchSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  const updateField = (
    section: SectionKey,
    field: string,
    value: string | boolean,
  ) => {
    setSettings((previous) => {
      if (!previous) return previous;

      return {
        ...previous,
        [section]: {
          ...previous[section],
          [field]: value,
        },
      } as Settings;
    });
  };

  const saveSection = async () => {
    if (!settings || saving) return;

    let payload: UpdateSettingsInput;

    switch (activeSection) {
      case "companyProfile":
        if (settings.companyProfile.companyName.trim().length < 2) {
          toast.error("Company name must contain at least 2 characters.");
          return;
        }

        payload = {
          companyProfile: settings.companyProfile,
        };
        break;

      case "businessContact":
        payload = {
          businessContact: settings.businessContact,
        };
        break;

      case "socialMedia":
        payload = {
          socialMedia: settings.socialMedia,
        };
        break;

      case "emailSettings":
        if (settings.emailSettings.senderName.trim().length < 2) {
          toast.error("Sender name must contain at least 2 characters.");
          return;
        }

        payload = {
          emailSettings: settings.emailSettings,
        };
        break;

      case "notificationSettings":
        payload = {
          notificationSettings: settings.notificationSettings,
        };
        break;

      case "generalSettings":
        payload = {
          generalSettings: settings.generalSettings,
        };
        break;
    }

    setSaving(true);

    try {
      const response = await updateSettings(payload);

      setSettings(response.data.settings);

      toast.success("Settings saved successfully.");
    } catch {
      toast.error(
        "Unable to save settings. Please check your information and try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const currentSection = sections.find(
    (section) => section.id === activeSection,
  );

  const renderSection = () => {
    if (!settings) return null;

    switch (activeSection) {
      case "companyProfile":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                Company Information
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Manage your company&apos;s identity, branding and public
                description.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2">
              <TextField
                label="Company Name"
                value={settings.companyProfile.companyName}
                onChange={(value) =>
                  updateField("companyProfile", "companyName", value)
                }
                required
                maxLength={150}
              />

              <TextField
                label="Tagline"
                value={settings.companyProfile.tagline}
                onChange={(value) =>
                  updateField("companyProfile", "tagline", value)
                }
                maxLength={200}
              />

              <TextField
                label="Website URL"
                value={settings.companyProfile.websiteUrl}
                onChange={(value) =>
                  updateField("companyProfile", "websiteUrl", value)
                }
                placeholder="https://example.com"
              />

              <TextField
                label="Company Logo URL"
                value={settings.companyProfile.logo}
                onChange={(value) =>
                  updateField("companyProfile", "logo", value)
                }
                placeholder="https://example.com/logo.png"
              />
            </div>

            <TextAreaField
              label="Company Description"
              value={settings.companyProfile.description}
              onChange={(value) =>
                updateField("companyProfile", "description", value)
              }
              placeholder="Describe your company and services..."
              rows={5}
            />
          </div>
        );

      case "businessContact":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                Business Contact Information
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Manage the contact details displayed on your public website.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2">
              <TextField
                label="Phone Number"
                value={settings.businessContact.phone}
                onChange={(value) =>
                  updateField("businessContact", "phone", value)
                }
                placeholder="+91 00000 00000"
              />

              <TextField
                label="Business Email"
                type="email"
                value={settings.businessContact.email}
                onChange={(value) =>
                  updateField("businessContact", "email", value)
                }
                placeholder="info@example.com"
              />

              <TextField
                label="WhatsApp Number"
                value={settings.businessContact.whatsapp}
                onChange={(value) =>
                  updateField("businessContact", "whatsapp", value)
                }
                placeholder="Country code and number"
              />

              <TextField
                label="Postal Code"
                value={settings.businessContact.postalCode}
                onChange={(value) =>
                  updateField("businessContact", "postalCode", value)
                }
              />

              <TextField
                label="City"
                value={settings.businessContact.city}
                onChange={(value) =>
                  updateField("businessContact", "city", value)
                }
              />

              <TextField
                label="State"
                value={settings.businessContact.state}
                onChange={(value) =>
                  updateField("businessContact", "state", value)
                }
              />

              <TextField
                label="Country"
                value={settings.businessContact.country}
                onChange={(value) =>
                  updateField("businessContact", "country", value)
                }
              />

              <TextField
                label="Google Maps URL"
                value={settings.businessContact.googleMapsUrl}
                onChange={(value) =>
                  updateField("businessContact", "googleMapsUrl", value)
                }
                placeholder="https://maps.google.com/..."
              />
            </div>

            <TextAreaField
              label="Business Address"
              value={settings.businessContact.address}
              onChange={(value) =>
                updateField("businessContact", "address", value)
              }
              rows={3}
            />
          </div>
        );

      case "socialMedia":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                Social Media Profiles
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Add links to your official company social media accounts.
              </p>
            </div>

            <div className="grid gap-7">
              <TextField
                label="Instagram"
                value={settings.socialMedia.instagram}
                onChange={(value) =>
                  updateField("socialMedia", "instagram", value)
                }
                placeholder="https://instagram.com/yourprofile"
              />

              <TextField
                label="Facebook"
                value={settings.socialMedia.facebook}
                onChange={(value) =>
                  updateField("socialMedia", "facebook", value)
                }
                placeholder="https://facebook.com/yourpage"
              />

              <TextField
                label="LinkedIn"
                value={settings.socialMedia.linkedin}
                onChange={(value) =>
                  updateField("socialMedia", "linkedin", value)
                }
                placeholder="https://linkedin.com/company/yourcompany"
              />

              <TextField
                label="YouTube"
                value={settings.socialMedia.youtube}
                onChange={(value) =>
                  updateField("socialMedia", "youtube", value)
                }
                placeholder="https://youtube.com/@yourchannel"
              />
            </div>
          </div>
        );

      case "emailSettings":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                Email Configuration
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Configure the sender identity and enquiry email preferences.
                SMTP credentials remain securely stored in server environment
                variables.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2">
              <TextField
                label="Sender Name"
                value={settings.emailSettings.senderName}
                onChange={(value) =>
                  updateField("emailSettings", "senderName", value)
                }
                required
              />

              <TextField
                label="Sender Email"
                type="email"
                value={settings.emailSettings.senderEmail}
                onChange={(value) =>
                  updateField("emailSettings", "senderEmail", value)
                }
                placeholder="notifications@example.com"
              />
            </div>

            <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 px-5 sm:px-7">
              <ToggleField
                label="Notify Admin on Enquiry"
                description="Send an internal email notification when a new enquiry is received."
                checked={settings.emailSettings.notifyAdminOnEnquiry}
                onChange={(value) =>
                  updateField("emailSettings", "notifyAdminOnEnquiry", value)
                }
              />

              <ToggleField
                label="Customer Enquiry Confirmation"
                description="Send an acknowledgement email to customers after they submit an enquiry."
                checked={settings.emailSettings.sendCustomerEnquiryConfirmation}
                onChange={(value) =>
                  updateField(
                    "emailSettings",
                    "sendCustomerEnquiryConfirmation",
                    value,
                  )
                }
              />
            </div>
          </div>
        );

      case "notificationSettings":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                Notification Preferences
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Manage notification preferences for your platform.
              </p>
            </div>

            <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 px-5 sm:px-7">
              <ToggleField
                label="New Enquiry Notification"
                description="Enable notifications when visitors submit new property enquiries."
                checked={settings.notificationSettings.newEnquiryNotification}
                onChange={(value) =>
                  updateField(
                    "notificationSettings",
                    "newEnquiryNotification",
                    value,
                  )
                }
              />

              <ToggleField
                label="Customer Confirmation"
                description="Enable customer confirmation notifications."
                checked={settings.notificationSettings.customerConfirmation}
                onChange={(value) =>
                  updateField(
                    "notificationSettings",
                    "customerConfirmation",
                    value,
                  )
                }
              />

              <ToggleField
                label="Admin Email Notifications"
                description="Enable email notifications for administrative events."
                checked={settings.notificationSettings.adminEmailNotifications}
                onChange={(value) =>
                  updateField(
                    "notificationSettings",
                    "adminEmailNotifications",
                    value,
                  )
                }
              />
            </div>
          </div>
        );

      case "generalSettings":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                General Platform Settings
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Configure currency, timezone and display preferences.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2">
              <SelectField
                label="Currency"
                value={settings.generalSettings.currency}
                onChange={(value) =>
                  updateField("generalSettings", "currency", value)
                }
                options={[
                  { label: "Indian Rupee (INR)", value: "INR" },
                  { label: "US Dollar (USD)", value: "USD" },
                  { label: "British Pound (GBP)", value: "GBP" },
                  { label: "Euro (EUR)", value: "EUR" },
                  { label: "UAE Dirham (AED)", value: "AED" },
                ]}
              />

              <TextField
                label="Currency Symbol"
                value={settings.generalSettings.currencySymbol}
                onChange={(value) =>
                  updateField("generalSettings", "currencySymbol", value)
                }
              />

              <TextField
                label="Timezone"
                value={settings.generalSettings.timezone}
                onChange={(value) =>
                  updateField("generalSettings", "timezone", value)
                }
                placeholder="Asia/Kolkata"
              />

              <SelectField
                label="Language"
                value={settings.generalSettings.language}
                onChange={(value) =>
                  updateField("generalSettings", "language", value)
                }
                options={[{ label: "English", value: "en" }]}
              />

              <SelectField
                label="Date Format"
                value={settings.generalSettings.dateFormat}
                onChange={(value) =>
                  updateField("generalSettings", "dateFormat", value)
                }
                options={[
                  {
                    label: "DD/MM/YYYY",
                    value: "DD/MM/YYYY",
                  },
                  {
                    label: "MM/DD/YYYY",
                    value: "MM/DD/YYYY",
                  },
                  {
                    label: "YYYY-MM-DD",
                    value: "YYYY-MM-DD",
                  },
                ]}
              />
            </div>
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F5EF] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center">
          <div className="flex items-center gap-3 text-[#123C32]">
            <LoaderCircle className="h-6 w-6 animate-spin" />
            <span className="text-sm">Loading platform settings...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !settings) {
    return (
      <div className="min-h-screen bg-[#F7F5EF] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center text-center">
          <div className="rounded-full bg-red-50 p-4">
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>

          <h2 className="mt-5 font-serif text-2xl font-semibold text-[#123C32]">
            Unable to load settings
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
            {error || "Settings data is currently unavailable."}
          </p>

          <button
            type="button"
            onClick={() => void loadSettings()}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#194D40]"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
              Administration
            </p>

            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#123C32]">
              Platform Settings
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              Manage your company&apos;s information, communication preferences
              and platform configuration.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadSettings()}
            disabled={loading || saving}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#123C32]/15 bg-white px-4 py-3 text-sm font-medium text-[#123C32] transition hover:bg-[#E7EEE8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* Settings summary */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-[#E7EEE8] p-3">
                <Building2 className="h-5 w-5 text-[#123C32]" />
              </div>

              <span className="text-xs text-gray-400">Company identity</span>
            </div>

            <p className="mt-4 text-base font-semibold text-[#123C32]">
              {settings.companyProfile.companyName}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Company profile configured
            </p>
          </div>

          <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-blue-50 p-3">
                <Mail className="h-5 w-5 text-blue-700" />
              </div>

              <span className="text-xs text-gray-400">Email identity</span>
            </div>

            <p className="mt-4 truncate text-base font-semibold text-[#123C32]">
              {settings.emailSettings.senderName}
            </p>

            <p className="mt-1 truncate text-sm text-gray-500">
              {settings.emailSettings.senderEmail ||
                "No sender email configured"}
            </p>
          </div>

          <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-amber-50 p-3">
                <SettingsIcon className="h-5 w-5 text-[#A77B32]" />
              </div>

              <span className="text-xs text-gray-400">
                Regional preferences
              </span>
            </div>

            <p className="mt-4 text-base font-semibold text-[#123C32]">
              {settings.generalSettings.currency}
              {" · "}
              {settings.generalSettings.timezone}
            </p>

            <p className="mt-1 text-sm text-gray-500">Currency and timezone</p>
          </div>
        </div>

        {/* Settings workspace */}
        <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Navigation */}
          <aside className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-5 py-5">
              <h2 className="font-semibold text-[#123C32]">Settings Menu</h2>

              <p className="mt-1 text-xs text-gray-500">
                Choose a configuration section
              </p>
            </div>

            <nav className="flex gap-2 overflow-x-auto p-3 lg:flex-col">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveSection(section.id)}
                    className={`flex min-w-max items-center gap-3 rounded-lg px-3 py-3 text-left transition lg:w-full ${
                      active
                        ? "bg-[#123C32] text-white"
                        : "text-gray-600 hover:bg-[#F7F5EF] hover:text-[#123C32]"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" />

                    <span>
                      <span className="block text-sm font-medium">
                        {section.label}
                      </span>

                      <span
                        className={`mt-1 hidden text-xs leading-5 lg:block ${
                          active ? "text-white/70" : "text-gray-400"
                        }`}
                      >
                        {section.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Active settings section */}
          <section className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center md:px-7">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#123C32]">
                  {currentSection?.label}
                </h2>

                <p className="mt-1.5 text-sm text-gray-500">
                  {currentSection?.description}
                </p>
              </div>

              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-green-100 bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Admin access
              </span>
            </div>

            <div className="p-6 sm:p-8 lg:p-9">{renderSection()}</div>

            <div className="flex flex-col-reverse justify-between gap-4 border-t border-gray-100 bg-[#FCFBF8] px-5 py-5 sm:flex-row sm:items-center md:px-7">
              <p className="text-xs leading-5 text-gray-500">
                Changes are saved to your platform configuration.
              </p>

              <button
                type="button"
                onClick={() => void saveSection()}
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123C32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#194D40] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}

                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </section>
        </div>

        <p className="pb-2 text-xs text-gray-400">
          Gazelle Global Properties · Platform Configuration
        </p>
      </div>
    </div>
  );
}
