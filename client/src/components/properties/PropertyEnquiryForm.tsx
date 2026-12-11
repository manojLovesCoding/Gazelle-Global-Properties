
"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

import api from "@/lib/axios";

import type { PropertyPurpose } from "@/types/property";

interface PropertyEnquiryFormProps {
  propertyId: string;
  propertyTitle: string;
  purpose: PropertyPurpose;
}

export default function PropertyEnquiryForm({
  propertyId,
  propertyTitle,
  purpose,
}: PropertyEnquiryFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    // Capture the form before the asynchronous API request.
    const form = event.currentTarget;

    setSubmitting(true);
    setSuccess("");
    setError("");

    const formData = new FormData(form);

    const enquiryData = {
      property: propertyId,
      customerName: String(formData.get("customerName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      purpose,
    };

    try {
      const response = await api.post(
        "/public/enquiries",
        enquiryData,
      );

      setSuccess(
        response.data.message ||
          "Your enquiry has been submitted successfully. Our team will contact you soon.",
      );

      // Reset using the captured form reference.
      form.reset();
    } catch {
      setError(
        "We couldn't submit your enquiry. Please check your details and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-2xl border border-[#123C32]/10 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
          Get In Touch
        </p>

        <h2 className="mt-2 text-2xl font-semibold text-[#123C32]">
          Interested in This Property?
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          Share your details and our property consultant will
          contact you regarding {propertyTitle}.
        </p>
      </div>

      {success && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{success}</p>
        </div>
      )}

      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="customerName"
            className="mb-2 block text-sm font-medium text-[#252B27]"
          >
            Full Name
          </label>

          <input
            id="customerName"
            name="customerName"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            placeholder="Enter your full name"
            className="w-full rounded-lg border border-gray-200 bg-[#F7F5EF]/50 px-4 py-3 text-sm outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-[#252B27]"
          >
            Email Address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="Enter your email address"
            className="w-full rounded-lg border border-gray-200 bg-[#F7F5EF]/50 px-4 py-3 text-sm outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-medium text-[#252B27]"
          >
            Phone Number
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            required
            minLength={7}
            maxLength={20}
            pattern="^\+?[0-9\s()-]{7,20}$"
            autoComplete="tel"
            placeholder="Enter your phone number"
            title="Enter a valid phone number."
            className="w-full rounded-lg border border-gray-200 bg-[#F7F5EF]/50 px-4 py-3 text-sm outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-[#252B27]"
          >
            Your Message
          </label>

          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={5}
            placeholder="Tell us more about your interest in this property..."
            className="w-full resize-y rounded-lg border border-gray-200 bg-[#F7F5EF]/50 px-4 py-3 text-sm outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#123C32] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? "Submitting..." : "Submit Enquiry"}
        </button>

        <p className="text-center text-xs leading-5 text-gray-500">
          Your information will be used by our team to respond
          to your property enquiry.
        </p>
      </form>
    </section>
  );
}
