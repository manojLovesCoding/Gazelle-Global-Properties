
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  KeyRound,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import { usePublicSettings } from "@/components/layout/PublicSettingsProvider";

const services = [
  {
    icon: Building2,
    title: "Buy & Sell",
    description:
      "Discover the right property or achieve the best value when selling.",
  },
  {
    icon: KeyRound,
    title: "Lease & Rent",
    description:
      "Find exceptional residential and commercial rental opportunities.",
  },
  {
    icon: ShieldCheck,
    title: "Property Management",
    description: "Professional property management with transparency and care.",
  },
  {
    icon: CheckCircle2,
    title: "Legal Verification",
    description:
      "Documentation assistance and verification through our advocate panel.",
  },
];

export default function Home() {
  const { settings } = usePublicSettings();

  const companyName =
    settings?.companyProfile.companyName || "Gazelle Global Properties";

  const tagline =
    settings?.companyProfile.tagline || "Your Property. Our Commitment.";

  const description =
    settings?.companyProfile.description ||
    "Discover exceptional properties, make confident investments and experience real estate solutions built around trust, transparency and excellence.";

  const logo = settings?.companyProfile.logo || "";

  const city = settings?.businessContact.city || "Bengaluru";
  const state = settings?.businessContact.state || "Karnataka";

  const socialMedia = settings?.socialMedia;

  const socialLinks = [
    {
      name: "Instagram",
      url: socialMedia?.instagram,
    },
    {
      name: "Facebook",
      url: socialMedia?.facebook,
    },
    {
      name: "LinkedIn",
      url: socialMedia?.linkedin,
    },
    {
      name: "YouTube",
      url: socialMedia?.youtube,
    },
  ].filter(
    (social): social is { name: string; url: string } =>
      Boolean(social.url),
  );

  return (
    <main className="min-h-screen bg-[#F7F5EF] text-[#252B27]">
      {/* Header */}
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

          <nav className="hidden items-center gap-9 text-sm font-medium text-[#454D47] lg:flex">
            <Link href="/" className="text-[#123C32]">
              Home
            </Link>
            <Link
              href="/properties"
              className="transition hover:text-[#C6A15B]"
            >
              Properties
            </Link>
            <Link href="/about" className="transition hover:text-[#C6A15B]">
              About Us
            </Link>
            <Link href="/services" className="transition hover:text-[#C6A15B]">
              Services
            </Link>
            <Link href="/contact" className="transition hover:text-[#C6A15B]">
              Contact
            </Link>
          </nav>

          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-sm bg-[#123C32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D5B49] md:flex"
          >
            Get in Touch
            <ArrowUpRight size={16} />
          </Link>

          <Link
            href="/contact"
            className="rounded-sm bg-[#123C32] px-4 py-2.5 text-sm font-semibold text-white md:hidden"
          >
            Contact
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#123C32]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2200&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2922] via-[#123C32]/90 to-[#123C32]/35" />

        <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#C6A15B]" />
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E0C58D]">
                Complete Real Estate Solutions
              </p>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight text-[#F7F5EF] sm:text-6xl lg:text-7xl">
              <span className="font-serif italic text-[#D6B878]">
                {tagline}
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#E4EAE5] sm:text-lg">
              {description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/properties"
                className="inline-flex items-center gap-3 bg-[#C6A15B] px-7 py-4 text-sm font-semibold text-[#172E25] transition hover:bg-[#D9BC7C]"
              >
                Explore Properties
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border border-white/50 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#123C32]"
              >
                Contact Our Team
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-6 text-sm text-[#E4EAE5]">
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-[#D6B878]" />
                Trust & Transparency
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#D6B878]" />
                Professional Guidance
              </span>
            </div>
          </div>

          {/* Hero information panel */}
          <div className="hidden justify-end lg:flex">
            <div className="w-full max-w-sm border border-white/20 bg-[#F7F5EF]/95 p-8 shadow-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                Find Your Next Property
              </p>

              <h2 className="mt-4 font-serif text-3xl text-[#123C32]">
                A better place to begin.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#68716B]">
                From finding your dream home to exploring property investments,
                our team is here to help.
              </p>

              <div className="mt-8 border-t border-[#E5E0D5] pt-6">
                <div className="flex items-center gap-3 text-sm text-[#123C32]">
                  <MapPin size={19} className="text-[#C6A15B]" />
                  {city}, {state}
                </div>

                <Link
                  href="/properties"
                  className="mt-7 flex w-full items-center justify-between bg-[#123C32] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#1D5B49]"
                >
                  Browse Properties
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B18B48]">
            What We Do
          </p>

          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#123C32] sm:text-5xl">
            Complete Real Estate Solutions.
          </h2>

          <p className="mt-5 leading-8 text-[#68716B]">
            Every property journey deserves expertise, clarity and personal
            attention. We bring all your real estate requirements together under
            one roof.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group border border-[#E8E3D8] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C6A15B] hover:shadow-xl"
              >
                <div className="flex size-12 items-center justify-center bg-[#E7EEE8] text-[#123C32] transition group-hover:bg-[#123C32] group-hover:text-[#D6B878]">
                  <Icon size={23} />
                </div>

                <h3 className="mt-7 text-lg font-semibold text-[#123C32]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#68716B]">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Brand statement */}
      <section className="bg-[#E7EEE8]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:items-center lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B18B48]">
              The Gazelle Difference
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#123C32] sm:text-5xl">
              More than property.
              <br />A commitment to you.
            </h2>
          </div>

          <div>
            <p className="leading-8 text-[#56635A]">
              Real estate decisions are important. Our approach combines
              professional expertise, transparent communication and dedicated
              support at every stage of your property journey.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-3 border-b border-[#C6A15B] pb-2 text-sm font-semibold text-[#123C32] transition hover:text-[#B18B48]"
            >
              Discover Our Approach
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#123C32]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-20 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6B878]">
              Let&apos;s Begin
            </p>

            <h2 className="mt-4 font-serif text-4xl text-[#F7F5EF] sm:text-5xl">
              Your next chapter starts here.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#D5E0D8]">
              Speak with our team about your property requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-3 bg-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#172E25] transition hover:bg-[#D9BC7C]"
          >
            Talk to Our Team
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B2922] px-6 py-10 text-[#D5E0D8] lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-bold tracking-[0.12em] text-white">
              {companyName}
            </p>

            <p className="mt-1 text-xs text-[#D6B878]">
              {tagline}
            </p>
          </div>

          {socialLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-5">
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

          <p className="text-xs text-[#B9C9BF]">
            © {new Date().getFullYear()} {companyName}. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
