
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { usePublicSettings } from "@/components/layout/PublicSettingsProvider";
import MobileNavigation from "@/components/layout/MobileNavigation";

export default function PublicHeader() {
  const { settings } = usePublicSettings();

  const companyName =
    settings?.companyProfile.companyName || "Gazelle Global Properties";

  const tagline =
    settings?.companyProfile.tagline || "Your Property. Our Commitment.";

  const logo = settings?.companyProfile.logo || "";

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E3D8] bg-[#F7F5EF]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="group flex items-center gap-3">
          {logo ? (
            <Image
              src={logo}
              alt={companyName}
              width={48}
              height={48}
              unoptimized
              className="h-12 w-12 object-contain"
            />
          ) : null}

          <div>
            <p className="text-xl font-bold tracking-[0.12em] text-[#123C32]">
              {companyName}
            </p>

            <p className="mt-1 text-[9px] font-medium tracking-[0.2em] text-[#C6A15B]">
              {tagline}
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 text-sm font-medium text-[#454D47] lg:flex"
        >
          <Link href="/" className="text-[#123C32]">
            Home
          </Link>

          <Link
            href="/properties"
            className="transition hover:text-[#C6A15B]"
          >
            Properties
          </Link>

          <Link
            href="/about"
            className="transition hover:text-[#C6A15B]"
          >
            About Us
          </Link>

          <Link
            href="/services"
            className="transition hover:text-[#C6A15B]"
          >
            Services
          </Link>

          <Link
            href="/contact"
            className="transition hover:text-[#C6A15B]"
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Contact CTA */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-sm bg-[#123C32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D5B49] md:flex"
        >
          Get in Touch
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Navigation */}
        <MobileNavigation />
      </div>
    </header>
  );
}
