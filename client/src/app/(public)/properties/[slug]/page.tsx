
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AlertCircle, LoaderCircle } from "lucide-react";

import { getPublicPropertyBySlug } from "@/services/property.service";

import { usePublicSettings } from "@/components/layout/PublicSettingsProvider";

import PropertyGallery from "@/components/properties/PropertyGallery";
import PropertyOverview from "@/components/properties/PropertyOverview";
import PropertySpecifications from "@/components/properties/PropertySpecifications";
import PropertyDescription from "@/components/properties/PropertyDescription";
import PropertyAmenities from "@/components/properties/PropertyAmenities";
import PropertyLocation from "@/components/properties/PropertyLocation";
import PropertyEnquiryForm from "@/components/properties/PropertyEnquiryForm";
import PropertyWhatsAppButton from "@/components/properties/PropertyWhatsAppButton";

import type { Property } from "@/types/property";

export default function PropertyDetailsPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const { settings } = usePublicSettings();

  const companyName =
    settings?.companyProfile.companyName?.trim() ||
    "Gazelle Global Properties";

  const companyPhone =
    settings?.businessContact.phone?.trim() || "";

  const companyEmail =
    settings?.businessContact.email?.trim() || "";

  const companyWhatsApp =
    settings?.businessContact.whatsapp?.trim() || "";

  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const fetchProperty = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPublicPropertyBySlug(slug);

        if (isActive) {
          setProperty(response.data.property);
        }
      } catch {
        if (isActive) {
          setProperty(null);
          setError(
            "We couldn't find this property. It may have been removed or is no longer available.",
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    if (slug) {
      void fetchProperty();
    }

    return () => {
      isActive = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#F7F5EF]">
        <div className="flex items-center gap-3 text-[#123C32]">
          <LoaderCircle className="h-6 w-6 animate-spin" />
          <span className="text-sm">
            Loading property details...
          </span>
        </div>
      </main>
    );
  }

  if (error || !property) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#F7F5EF] px-6">
        <div className="max-w-md text-center">
          <AlertCircle className="mx-auto mb-4 h-10 w-10 text-[#C6A15B]" />

          <h1 className="text-2xl font-semibold text-[#123C32]">
            Property unavailable
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            {error ||
              "This property is currently unavailable."}
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F5EF] px-6 py-12">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Property heading */}
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
            {companyName}
          </p>

          <h1 className="text-3xl font-semibold text-[#123C32] md:text-4xl">
            {property.title}
          </h1>

          <p className="mt-3 text-gray-600">
            {property.location.locality},{" "}
            {property.location.city}
          </p>
        </div>

        {/* Property image gallery */}
        <PropertyGallery
          images={property.images}
          propertyTitle={property.title}
        />

        {/* Property price and overview */}
        <PropertyOverview property={property} />

        {/* Property specifications */}
        <PropertySpecifications property={property} />

        {/* Property description */}
        <PropertyDescription
          description={property.description}
        />

        {/* Property amenities */}
        <PropertyAmenities amenities={property.amenities} />

        {/* Property location */}
        <PropertyLocation location={property.location} />

        {/* WhatsApp enquiry */}
        <section className="rounded-2xl border border-[#123C32]/10 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A783E]">
                {companyName}
              </p>

              <h2 className="text-xl font-semibold text-[#123C32]">
                Have Questions About This Property?
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Connect with our property consultants directly
                through WhatsApp.
              </p>

              {(companyPhone || companyEmail) && (
                <div className="mt-3 space-y-1 text-sm text-gray-500">
                  {companyPhone && (
                    <p>
                      Phone: {companyPhone}
                    </p>
                  )}

                  {companyEmail && (
                    <p>
                      Email: {companyEmail}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="w-full md:w-auto">
              <PropertyWhatsAppButton property={property} />
            </div>
          </div>
        </section>

        {/* Property enquiry form */}
        <PropertyEnquiryForm
          propertyId={property._id}
          propertyTitle={property.title}
          purpose={property.purpose}
        />

        {/* Company contact information */}
        {(companyPhone || companyEmail || companyWhatsApp) && (
          <section className="rounded-xl border border-[#123C32]/10 bg-[#E7EEE8] p-6">
            <h2 className="text-lg font-semibold text-[#123C32]">
              Contact {companyName}
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Our team is available to help you with property
              enquiries and assistance.
            </p>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {companyPhone && (
                <a
                  href={`tel:${companyPhone}`}
                  className="font-medium text-[#123C32] transition hover:text-[#9A783E]"
                >
                  Call Us
                </a>
              )}

              {companyEmail && (
                <a
                  href={`mailto:${companyEmail}`}
                  className="font-medium text-[#123C32] transition hover:text-[#9A783E]"
                >
                  Email Us
                </a>
              )}

              {companyWhatsApp && (
                <a
                  href={`https://wa.me/${companyWhatsApp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#123C32] transition hover:text-[#9A783E]"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
