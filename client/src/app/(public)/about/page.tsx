import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Handshake,
  KeyRound,
  Scale,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Gazelle Global Properties, a complete real estate solutions company committed to trust, transparency and professional property services.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "We believe every property decision should be supported by clear communication, transparent information and responsible guidance.",
  },
  {
    icon: Handshake,
    title: "Client Commitment",
    description:
      "We focus on understanding each client's requirements and helping them navigate property decisions with confidence.",
  },
  {
    icon: Scale,
    title: "Professional Integrity",
    description:
      "We value ethical practices, responsible documentation assistance and appropriate professional guidance throughout the property journey.",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Perspective",
    description:
      "We look beyond individual transactions and aim to support informed property ownership, management and investment decisions.",
  },
];

const services = [
  {
    icon: Building2,
    title: "Buying & Selling",
    description:
      "Property discovery, buyer assistance, seller coordination and transaction support.",
  },
  {
    icon: KeyRound,
    title: "Leasing & Renting",
    description:
      "Assistance for property owners, tenants and businesses seeking suitable spaces.",
  },
  {
    icon: ShieldCheck,
    title: "Property Management",
    description:
      "Support for property owners through coordination, oversight and management services.",
  },
  {
    icon: Scale,
    title: "Legal & Documentation Assistance",
    description:
      "Coordination with qualified legal professionals for documentation review and property-related legal guidance.",
  },
  {
    icon: TrendingUp,
    title: "Investment Advisory",
    description:
      "Property consultancy and informed guidance to help clients evaluate real estate opportunities.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#F7F5EF] text-[#252B27]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#123C32] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-[#C6A15B]/20" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#D8BC83]">
            About Gazelle Global Properties
          </p>

          <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Real Estate Solutions
            <br />
            <span className="text-[#D8BC83]">Built Around Your Needs.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Your property journey deserves more than a transaction. It deserves
            professional guidance, transparent communication and a commitment to
            your interests.
          </p>

          <p className="mt-8 text-sm font-medium tracking-wide text-[#D8BC83]">
            Your Property. Our Commitment.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              Who We Are
            </p>

            <h2 className="font-serif text-3xl leading-tight text-[#123C32] md:text-4xl">
              A Complete Real Estate Solutions Company
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Gazelle Global Properties is focused on delivering comprehensive
                real estate solutions for individuals, families, property
                owners, tenants and investors.
              </p>

              <p>
                Our approach brings together property buying and selling,
                leasing and renting, property management, legal and
                documentation assistance, and investment consultancy within one
                professional service platform.
              </p>

              <p>
                We aim to simplify property decisions by understanding client
                requirements, presenting relevant opportunities and coordinating
                the services needed throughout the property journey.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full border border-[#C6A15B]/50" />
            <div className="relative flex min-h-[360px] flex-col justify-end overflow-hidden bg-[#E7EEE8] p-8 md:min-h-[430px] md:p-12">
              <Building2
                size={64}
                strokeWidth={1}
                className="mb-auto text-[#123C32]/60"
              />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
                Our Approach
              </p>

              <h3 className="mt-4 max-w-md font-serif text-3xl leading-tight text-[#123C32] md:text-4xl">
                One trusted destination for your property requirements.
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-gray-600">
                Connecting property needs with thoughtful guidance and
                coordinated real estate services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="border-y border-[#123C32]/10 bg-white px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div className="border-l-2 border-[#C6A15B] pl-7">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              Our Mission
            </p>

            <h2 className="font-serif text-3xl text-[#123C32]">
              Making property decisions clearer and more confident.
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              To provide accessible, professional and transparent real estate
              solutions that help clients make informed property decisions and
              manage their requirements with confidence.
            </p>
          </div>

          <div className="border-l-2 border-[#C6A15B] pl-7">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              Our Vision
            </p>

            <h2 className="font-serif text-3xl text-[#123C32]">
              Building lasting confidence in real estate.
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              To develop a trusted real estate solutions platform recognized for
              professional service, responsible practices and a client-first
              approach across markets.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              What We Do
            </p>

            <h2 className="font-serif text-3xl text-[#123C32] md:text-4xl">
              Real Estate Services Under One Roof
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              From finding the right property to managing ownership
              requirements, our services are designed to support different
              stages of the real estate journey.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group border border-[#123C32]/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/60 hover:shadow-lg"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="text-[#9A783E]"
                  />

                  <h3 className="mt-6 text-lg font-semibold text-[#123C32]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#E7EEE8] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              What Guides Us
            </p>

            <h2 className="font-serif text-3xl text-[#123C32] md:text-4xl">
              The Values Behind Our Commitment
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              The principles that shape how we approach every client
              relationship and property requirement.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article key={value.title}>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C6A15B]/50 bg-white">
                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      className="text-[#123C32]"
                    />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-[#123C32]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#123C32] px-6 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D8BC83]">
            Let Us Help You Move Forward
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight md:text-5xl">
            Your Next Property Decision Starts Here.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/70">
            Whether you are buying, selling, renting, leasing or exploring
            property opportunities, our team is ready to understand your
            requirements.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 bg-[#C6A15B] px-7 py-4 text-sm font-semibold text-[#123C32] transition hover:bg-[#D8BC83]"
          >
            Connect With Our Team
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
