
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileCheck2,
  Handshake,
  KeyRound,
  Scale,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Real Estate Services",
  description:
    "Explore property buying and selling, leasing and renting, property management, legal and documentation assistance, and real estate investment consultancy with Gazelle Global Properties.",
};

const services = [
  {
    number: "01",
    icon: Building2,
    title: "Property Buying & Selling",
    description:
      "Whether you are searching for your next property or planning to sell an existing one, we help coordinate the process with a focus on your requirements.",
    offerings: [
      "Residential and commercial property discovery",
      "Buyer and seller requirement coordination",
      "Property listing and presentation assistance",
      "Site visit coordination",
      "Negotiation and transaction coordination",
    ],
  },
  {
    number: "02",
    icon: KeyRound,
    title: "Leasing & Renting",
    description:
      "We assist property owners, tenants and businesses in finding suitable rental and lease opportunities through a structured property search and coordination process.",
    offerings: [
      "Residential rental assistance",
      "Commercial leasing support",
      "Tenant and owner coordination",
      "Property visit scheduling",
      "Rental and lease documentation coordination",
    ],
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Property Management",
    description:
      "Our property management services aim to make ownership more convenient through organized communication, coordination and ongoing property-related support.",
    offerings: [
      "Property owner communication",
      "Tenant coordination",
      "Rental and occupancy coordination",
      "Maintenance request coordination",
      "Property status and management assistance",
    ],
  },
  {
    number: "04",
    icon: Scale,
    title: "Legal & Documentation Assistance",
    description:
      "Property documentation can be complex. We help coordinate documentation-related requirements with qualified advocates and relevant professionals.",
    offerings: [
      "Documentation requirement coordination",
      "Coordination with qualified legal professionals",
      "Assistance with property document review",
      "Support for transaction-related documentation",
      "Guidance on the next steps in the documentation process",
    ],
  },
  {
    number: "05",
    icon: TrendingUp,
    title: "Investment Advisory & Property Consultancy",
    description:
      "We help clients explore real estate opportunities by understanding their objectives, evaluating available property options and providing property consultancy.",
    offerings: [
      "Property opportunity identification",
      "Residential and commercial property consultancy",
      "Location and property comparison",
      "Investment requirement assessment",
      "Property acquisition assistance",
    ],
  },
];

const benefits = [
  {
    icon: Handshake,
    title: "Client-Focused Approach",
    description:
      "We begin by understanding your requirements, priorities and expectations.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Communication",
    description:
      "Clear information and regular coordination throughout the service process.",
  },
  {
    icon: FileCheck2,
    title: "Structured Assistance",
    description:
      "Organized support to help you navigate different property-related requirements.",
  },
  {
    icon: Building2,
    title: "Comprehensive Solutions",
    description:
      "Multiple real estate services coordinated through one professional platform.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-[#F7F5EF] text-[#252B27]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#123C32] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border border-[#C6A15B]/20" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#D8BC83]">
            Our Services
          </p>

          <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Complete Real Estate
            <br />
            <span className="text-[#D8BC83]">
              Solutions. One Commitment.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            From buying and selling to property management and
            investment consultancy, we bring essential real estate
            services together to support your property journey.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 bg-[#C6A15B] px-7 py-4 text-sm font-semibold text-[#123C32] transition hover:bg-[#D8BC83]"
          >
            Discuss Your Requirements
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              How We Help
            </p>

            <h2 className="font-serif text-3xl leading-tight text-[#123C32] md:text-4xl">
              Every Property Requirement Deserves the Right Attention.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
            <p>
              Real estate decisions involve more than finding a
              property. They can include research, coordination,
              documentation, ongoing management and long-term planning.
            </p>

            <p>
              Gazelle Global Properties brings these requirements
              together through a range of services designed for
              property owners, buyers, tenants, landlords and investors.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="border-y border-[#123C32]/10 bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              What We Offer
            </p>

            <h2 className="font-serif text-3xl text-[#123C32] md:text-4xl">
              Our Core Real Estate Services
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              Explore our services and discover how we can assist
              with your property requirements.
            </p>
          </div>

          <div className="mt-14 space-y-6">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="grid gap-8 border border-[#123C32]/10 bg-[#F7F5EF] p-7 md:grid-cols-[100px_1fr] md:gap-10 md:p-10"
                >
                  <div className="flex items-start justify-between md:block">
                    <div className="flex h-16 w-16 items-center justify-center border border-[#C6A15B]/50 bg-white">
                      <Icon
                        size={30}
                        strokeWidth={1.5}
                        className="text-[#123C32]"
                      />
                    </div>

                    <span className="font-serif text-3xl text-[#C6A15B]/80 md:mt-7 md:block">
                      {service.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-[#123C32] md:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-600">
                      {service.description}
                    </p>

                    <div className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                      {service.offerings.map((offering) => (
                        <div
                          key={offering}
                          className="flex items-start gap-3 text-sm leading-6 text-[#454D47]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A15B]" />
                          {offering}
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] transition hover:text-[#9A783E]"
                    >
                      Enquire About This Service
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#E7EEE8] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              Our Approach
            </p>

            <h2 className="font-serif text-3xl text-[#123C32] md:text-4xl">
              Service Built Around Trust and Professionalism.
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              We believe good real estate service starts with
              understanding people and continues with clear,
              responsible and consistent support.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article key={benefit.title}>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C6A15B]/50 bg-white">
                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      className="text-[#123C32]"
                    />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-[#123C32]">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#123C32] px-6 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D8BC83]">
            Start a Conversation
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight md:text-5xl">
            Let Us Understand Your Property Needs.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/70">
            Tell us what you are looking for. Our team will help
            identify the appropriate service and discuss the next steps.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 bg-[#C6A15B] px-7 py-4 text-sm font-semibold text-[#123C32] transition hover:bg-[#D8BC83]"
          >
            Contact Gazelle Global Properties
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
