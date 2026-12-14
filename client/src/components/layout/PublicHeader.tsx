"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { usePublicSettings } from "@/components/layout/PublicSettingsProvider";
import MobileNavigation from "@/components/layout/MobileNavigation";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function PublicHeader() {
  const pathname = usePathname();
  const { settings } = usePublicSettings();

  const companyName =
    settings?.companyProfile.companyName || "Gazelle Global Properties";

  const tagline =
    settings?.companyProfile.tagline || "Your Property. Our Commitment.";

  const logo = settings?.companyProfile.logo || "";

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E3D8] bg-[#F7F5EF]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link
          href="/"
          aria-label={`${companyName} home`}
          className="group flex items-center gap-3"
        >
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
          {navigationLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`transition-colors ${
                  active ? "text-[#123C32]" : "hover:text-[#C6A15B]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Contact CTA */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-sm bg-[#123C32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D5B49] lg:flex"
        >
          Get in Touch
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile and Tablet Navigation */}
        <MobileNavigation />
      </div>
    </header>
  );
}
