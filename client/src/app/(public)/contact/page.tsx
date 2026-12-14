
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { usePublicSettings } from "@/components/layout/PublicSettingsProvider";
import { createGeneralEnquiry } from "@/services/enquiry.service";

interface ContactFormData {
  customerName: string;
  email: string;
  phone: string;
  message: string;
}

const initialFormData: ContactFormData = {
  customerName: "",
  email: "",
  phone: "",
  message: "",
};

const focusStyles =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2";

export default function ContactPage() {
  const { settings, isLoading: settingsLoading } = usePublicSettings();

  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const company = settings?.companyProfile;
  const contact = settings?.businessContact;

  const fullAddress = contact
    ? [
        contact.address,
        contact.city,
        contact.state,
        contact.postalCode,
        contact.country,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  const phoneNumber = contact?.phone?.replace(/[^\d+]/g, "");
  const whatsappNumber = contact?.whatsapp?.replace(/\D/g, "");

  const whatsappMessage = encodeURIComponent(
    "Hello Gazelle Global Properties, I would like to know more about your real estate services. Please assist me.",
  );

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    const trimmedFormData: ContactFormData = {
      customerName: formData.customerName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
    };

    if (
      trimmedFormData.customerName.length < 2 ||
      trimmedFormData.email.length === 0 ||
      trimmedFormData.phone.length < 7 ||
      trimmedFormData.message.length < 10
    ) {
      setErrorMessage(
        "Please check all fields and ensure they meet the required minimum lengths.",
      );
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await createGeneralEnquiry(trimmedFormData);

      setSuccessMessage(
        "Thank you for contacting us. Our team has received your enquiry and will get in touch with you.",
      );

      setFormData(initialFormData);
    } catch {
      setErrorMessage(
        "We couldn't submit your enquiry right now. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F5EF]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#123C32] px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
            Get in touch
          </p>

          <h1 className="max-w-3xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Let&apos;s find the right way forward for your property.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
            Whether you are buying, selling, renting, leasing, or exploring a
            property investment, our team is here to understand your
            requirements and help you take the next step.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Contact information */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A17D3F]">
              Contact information
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-snug text-[#123C32] sm:text-4xl">
              We&apos;re ready to hear from you.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#626A64]">
              Tell us a little about what you are looking for. We will connect
              you with the appropriate team member to discuss your requirements.
            </p>

            <div className="mt-10 space-y-7">
              {contact?.phone && (
                <a
                  href={phoneNumber ? `tel:${phoneNumber}` : undefined}
                  className={`group flex items-start gap-4 ${focusStyles}`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E7EEE8] text-[#123C32]">
                    <Phone size={20} />
                  </span>

                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#8A918B]">
                      Phone
                    </span>
                    <span className="mt-1 block text-base font-medium text-[#252B27] transition-colors group-hover:text-[#A17D3F]">
                      {contact.phone}
                    </span>
                  </span>
                </a>
              )}

              {contact?.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className={`group flex items-start gap-4 ${focusStyles}`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E7EEE8] text-[#123C32]">
                    <Mail size={20} />
                  </span>

                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#8A918B]">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-base font-medium text-[#252B27] transition-colors group-hover:text-[#A17D3F]">
                      {contact.email}
                    </span>
                  </span>
                </a>
              )}

              {fullAddress && (
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E7EEE8] text-[#123C32]">
                    <MapPin size={20} />
                  </span>

                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#8A918B]">
                      Office address
                    </span>
                    <span className="mt-1 block text-base leading-7 text-[#252B27]">
                      {fullAddress}
                    </span>

                    {contact?.googleMapsUrl && (
                      <a
                        href={contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#98743A] hover:text-[#123C32] ${focusStyles}`}
                      >
                        View on map
                        <ArrowRight size={14} />
                      </a>
                    )}
                  </span>
                </div>
              )}

              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-start gap-4 ${focusStyles}`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E7EEE8] text-[#123C32]">
                    <MessageCircle size={20} />
                  </span>

                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#8A918B]">
                      WhatsApp
                    </span>
                    <span className="mt-1 block text-base font-medium text-[#252B27] transition-colors group-hover:text-[#A17D3F]">
                      Chat with our team
                    </span>
                  </span>
                </a>
              )}

              {settingsLoading && (
                <p className="text-sm text-[#8A918B]">
                  Loading company contact information...
                </p>
              )}

              {!settingsLoading &&
                !contact?.phone &&
                !contact?.email &&
                !fullAddress &&
                !whatsappNumber && (
                  <p className="text-sm leading-7 text-[#8A918B]">
                    Please use the enquiry form to contact our team.
                  </p>
                )}
            </div>

            {company?.companyName && (
              <div className="mt-12 border-t border-[#DDE2DB] pt-7">
                <p className="font-serif text-xl text-[#123C32]">
                  {company.companyName}
                </p>

                {company.tagline && (
                  <p className="mt-2 text-sm text-[#7B837C]">
                    {company.tagline}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Contact form */}
          <div className="rounded-2xl border border-[#E5E4DC] bg-white p-6 shadow-sm sm:p-9 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A17D3F]">
              Send an enquiry
            </p>

            <h2 className="mt-3 font-serif text-3xl text-[#123C32]">
              How can we help?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#737B74]">
              Complete the form below and our team will be in touch.
            </p>

            {successMessage && (
              <div
                role="status"
                aria-live="polite"
                className="mt-7 flex gap-3 rounded-xl border border-[#B9D7C2] bg-[#EEF7F0] p-4 text-sm leading-6 text-[#245C36]"
              >
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                <p>{successMessage}</p>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                aria-live="assertive"
                className="mt-7 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="customerName"
                  className="mb-2 block text-sm font-medium text-[#303832]"
                >
                  Full name <span className="text-red-600">*</span>
                </label>

                <input
                  id="customerName"
                  name="customerName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  value={formData.customerName}
                  onChange={(event) =>
                    handleChange("customerName", event.target.value)
                  }
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-[#DDE2DB] bg-[#FCFCFA] px-4 py-3 text-sm text-[#252B27] outline-none transition placeholder:text-[#A0A69F] focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-[#303832]"
                  >
                    Email address <span className="text-red-600">*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    value={formData.email}
                    onChange={(event) =>
                      handleChange("email", event.target.value)
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-[#DDE2DB] bg-[#FCFCFA] px-4 py-3 text-sm text-[#252B27] outline-none transition placeholder:text-[#A0A69F] focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-[#303832]"
                  >
                    Phone number <span className="text-red-600">*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    minLength={7}
                    maxLength={20}
                    pattern="[+]?[0-9 ()-]{7,20}"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(event) =>
                      handleChange("phone", event.target.value)
                    }
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-[#DDE2DB] bg-[#FCFCFA] px-4 py-3 text-sm text-[#252B27] outline-none transition placeholder:text-[#A0A69F] focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-[#303832]"
                >
                  Your message <span className="text-red-600">*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={6}
                  value={formData.message}
                  onChange={(event) =>
                    handleChange("message", event.target.value)
                  }
                  placeholder="Tell us about your property requirements..."
                  className="w-full resize-y rounded-lg border border-[#DDE2DB] bg-[#FCFCFA] px-4 py-3 text-sm leading-6 text-[#252B27] outline-none transition placeholder:text-[#A0A69F] focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
                />

                <p className="mt-2 text-right text-xs text-[#929991]">
                  {formData.message.length}/2000
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#123C32] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-60 ${focusStyles}`}
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Sending enquiry...
                  </>
                ) : (
                  <>
                    Submit enquiry
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-[#929991]">
                By submitting this form, you agree to our{" "}
                <Link
                  href="/terms-and-conditions"
                  className={`font-medium text-[#98743A] underline underline-offset-2 hover:text-[#123C32] ${focusStyles}`}
                >
                  Terms and Conditions
                </Link>{" "}
                and acknowledge our{" "}
                <Link
                  href="/privacy-policy"
                  className={`font-medium text-[#98743A] underline underline-offset-2 hover:text-[#123C32] ${focusStyles}`}
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
