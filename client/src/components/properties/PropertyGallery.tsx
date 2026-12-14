"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";

import type { PropertyImage } from "@/types/property";

interface PropertyGalleryProps {
  images: PropertyImage[];
  propertyTitle: string;
}

export default function PropertyGallery({
  images,
  propertyTitle,
}: PropertyGalleryProps) {
  const sortedImages = [...images].sort((a, b) => a.order - b.order);

  const primaryImage =
    sortedImages.find((image) => image.isPrimary) ?? sortedImages[0];

  const [selectedImage, setSelectedImage] = useState<PropertyImage | undefined>(
    primaryImage,
  );

  // Derive the active image from the current property images.
  // This avoids synchronizing state through an effect.
  const activeImage =
    sortedImages.find((image) => image.url === selectedImage?.url) ??
    primaryImage;

  if (!activeImage) {
    return (
      <div
        className="flex aspect-[16/9] items-center justify-center rounded-2xl bg-[#E7EEE8]"
        role="img"
        aria-label={`No images available for ${propertyTitle}`}
      >
        <div className="text-center text-[#123C32]/60">
          <ImageOff className="mx-auto h-10 w-10" aria-hidden="true" />
          <p className="mt-3 text-sm">No property images available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#E7EEE8]">
        <Image
          src={activeImage.url}
          alt={activeImage.alt || propertyTitle}
          fill
          priority
          unoptimized
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-cover"
        />
      </div>

      {sortedImages.length > 1 && (
        <div
          role="group"
          aria-label="Property image gallery thumbnails"
          className="grid grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-6"
        >
          {sortedImages.map((image, index) => {
            const isSelected = activeImage.url === image.url;

            return (
              <button
                key={`${image.publicId || image.url}-${index}`}
                type="button"
                onClick={() => setSelectedImage(image)}
                aria-label={`View property image ${index + 1}`}
                aria-pressed={isSelected}
                className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] ${
                  isSelected
                    ? "border-[#C6A15B]"
                    : "border-transparent hover:border-[#123C32]/30"
                }`}
              >
                <Image
                  src={image.url}
                  alt=""
                  fill
                  unoptimized
                  sizes="160px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
