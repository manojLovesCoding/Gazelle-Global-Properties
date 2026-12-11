
"use client";

import { MessageCircle } from "lucide-react";

import type { Property } from "@/types/property";

interface PropertyWhatsAppButtonProps {
  property: Property;
}

const WHATSAPP_NUMBER = "918431066805";

export default function PropertyWhatsAppButton({
  property,
}: PropertyWhatsAppButtonProps) {
  const handleWhatsAppClick = () => {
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

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `${message}\n\nProperty Link: ${window.location.href}`,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={handleWhatsAppClick}
      className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-[#25D366] bg-[#25D366] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#1DA851] sm:w-auto"
    >
      <MessageCircle className="h-5 w-5" />
      Enquire on WhatsApp
    </button>
  );
}
