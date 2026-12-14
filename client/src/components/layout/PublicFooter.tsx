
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

  return (
    <footer className="bg-[#0B2922] text-[#D5E0D8]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Information */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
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
              <div className="mt-7 flex flex-wrap items-center gap-5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#B9C9BF] transition hover:text-[#D6B878]"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Explore
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-[#B9C9BF]">
              <li>
                <Link href="/" className="transition hover:text-[#D6B878]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/properties"
                  className="transition hover:text-[#D6B878]"
                >
                  Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition hover:text-[#D6B878]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition hover:text-[#D6B878]"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-[#D6B878]"
                >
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
                    className="transition hover:text-white"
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
                    className="break-all transition hover:text-white"
                  >
                    {email}
                  </a>
                </p>
              )}

              {(address || city || state) && (
                <p>
                  <span className="mb-1 block text-xs text-[#D6B878]">
                    Office
                  </span>
                  {[address, city, state].filter(Boolean).join(", ")}
                </p>
              )}
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#D6B878] transition hover:text-white"
            >
              Contact Our Team
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Legal Links and Copyright */}
        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/10 pt-7 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-6 text-xs text-[#AEBDB3]">
            <Link
              href="/privacy-policy"
              className="transition hover:text-[#D6B878]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="transition hover:text-[#D6B878]"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="text-xs text-[#AEBDB3]">
            © {currentYear} {companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
