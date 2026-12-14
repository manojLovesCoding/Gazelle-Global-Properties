"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { usePublicSettings } from "@/components/layout/PublicSettingsProvider";

export default function PublicFooter() {
  const { settings } = usePublicSettings();

  const companyName =
    settings?.companyProfile.companyName || "Gazelle Global Properties";

  const tagline =
    settings?.companyProfile.tagline || "Your Property. Our Commitment.";

  const description =
    settings?.companyProfile.description ||
    "Complete real estate solutions built around trust, transparency and professional guidance.";

  const phone = settings?.businessContact.phone || "";
  const email = settings?.businessContact.email || "";
  const address = settings?.businessContact.address || "";
  const city = settings?.businessContact.city || "";
  const state = settings?.businessContact.state || "";

  const socialMedia = settings?.socialMedia;

  const socialLinks = [
    { name: "Instagram", url: socialMedia?.instagram },
    { name: "Facebook", url: socialMedia?.facebook },
    { name: "LinkedIn", url: socialMedia?.linkedin },
    { name: "YouTube", url: socialMedia?.youtube },
  ].filter((social): social is { name: string; url: string } =>
    Boolean(social.url),
  );

  const currentYear = new Date().getFullYear();

  const footerLinkClass =
    "transition-colors hover:text-[#D6B878] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B878]";

  return (
    <footer className="bg-[#0B2922] text-[#D5E0D8]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Information */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              aria-label={`${companyName} home`}
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B878]"
            >
              <p className="text-xl font-bold tracking-[0.12em] text-white">
                {companyName}
              </p>

              <p className="mt-2 text-xs font-medium tracking-[0.2em] text-[#D6B878]">
                {tagline}
              </p>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#B9C9BF]">
              {description}
            </p>

            {socialLinks.length > 0 && (
              <nav aria-label="Social media" className="mt-7">
                <ul className="flex flex-wrap items-center gap-5">
                  {socialLinks.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${companyName} on ${social.name} (opens in a new tab)`}
                        className={`text-xs text-[#B9C9BF] ${footerLinkClass}`}
                      >
                        {social.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Explore
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-[#B9C9BF]">
              <li>
                <Link href="/" className={footerLinkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/properties" className={footerLinkClass}>
                  Properties
                </Link>
              </li>
              <li>
                <Link href="/about" className={footerLinkClass}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className={footerLinkClass}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className={footerLinkClass}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Get in Touch
            </h3>

            <div className="mt-6 space-y-4 text-sm text-[#B9C9BF]">
              {phone && (
                <p>
                  <span className="mb-1 block text-xs text-[#D6B878]">
                    Phone
                  </span>
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className={footerLinkClass}
                  >
                    {phone}
                  </a>
                </p>
              )}

              {email && (
                <p>
                  <span className="mb-1 block text-xs text-[#D6B878]">
                    Email
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className={`break-all ${footerLinkClass}`}
                  >
                    {email}
                  </a>
                </p>
              )}

              {(address || city || state) && (
                <address className="not-italic">
                  <span className="mb-1 block text-xs text-[#D6B878]">
                    Office
                  </span>
                  {[address, city, state].filter(Boolean).join(", ")}
                </address>
              )}
            </div>

            <Link
              href="/contact"
              className={`mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#D6B878] hover:text-white ${footerLinkClass}`}
            >
              Contact Our Team
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Legal Links and Copyright */}
        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/10 pt-7 md:flex-row md:items-center">
          <nav aria-label="Legal information">
            <ul className="flex flex-wrap gap-6 text-xs text-[#AEBDB3]">
              <li>
                <Link href="/privacy-policy" className={footerLinkClass}>
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="/terms-and-conditions" className={footerLinkClass}>
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </nav>

          <p className="text-xs text-[#AEBDB3]">
            © {currentYear} {companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
