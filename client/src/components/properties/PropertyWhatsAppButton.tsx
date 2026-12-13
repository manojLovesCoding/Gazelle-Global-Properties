"use client";

import { MessageCircle } from "lucide-react";

import { usePublicSettings } from "@/components/layout/PublicSettingsProvider";

import type { Property } from "@/types/property";

interface PropertyWhatsAppButtonProps {
  property: Property;
}

const INDIA_COUNTRY_CODE = "91";

const normalizeWhatsAppNumber = (value: string): string => {
  const digits = value.replace(/\D/g, "");

  if (digits.length === 10) {
    return `${INDIA_COUNTRY_CODE}${digits}`;
  }

  return digits;
};

export default function PropertyWhatsAppButton({
  property,
}: PropertyWhatsAppButtonProps) {
  const { settings } = usePublicSettings();

  const whatsappNumber = normalizeWhatsAppNumber(
    settings?.businessContact.whatsapp || "",
  );

  const handleWhatsAppClick = () => {
    if (!whatsappNumber) return;

    const formattedPrice = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: property.price.currency,
      maximumFractionDigits: 0,
    }).format(property.price.amount);

    const frequency =
      property.price.frequency === "monthly"
        ? " per month"
        : property.price.frequency === "yearly"
          ? " per year"
          : "";

    const message = [
      "Hello Gazelle Global Properties,",
      "",
      "I am interested in the following property:",
      "",
      `Property: ${property.title}`,
      `Location: ${property.location.locality}, ${property.location.city}`,
      `Price: ${formattedPrice}${frequency}`,
      "",
      "Please share more details about this property.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `${message}\n\nProperty Link: ${window.location.href}`,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={handleWhatsAppClick}
      disabled={!whatsappNumber}
      className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-[#25D366] bg-[#25D366] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#1DA851] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
    >
      <MessageCircle className="h-5 w-5" />
      Enquire on WhatsApp
    </button>
  );
}
