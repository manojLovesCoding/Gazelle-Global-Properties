
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  FileCheck2,
  KeyRound,
  TrendingUp,
  Wallet,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Buying & Selling",
    description:
      "Find the right property or connect with serious buyers through transparent guidance and professional assistance.",
    icon: Building2,
    href: "/properties",
    linkLabel: "Explore Properties",
  },
  {
    number: "02",
    title: "Leasing & Renting",
    description:
      "Discover suitable rental and lease opportunities with assistance throughout the property search and transaction.",
    icon: KeyRound,
    href: "/properties",
    linkLabel: "Find Rental Properties",
  },
  {
    number: "03",
    title: "Property Management",
    description:
      "Professional assistance for landlords with tenant coordination, property oversight and ongoing management.",
    icon: Wallet,
    href: "/contact",
    linkLabel: "Discuss Your Requirements",
  },
  {
    number: "04",
    title: "Legal & Documentation",
    description:
      "Documentation coordination and legal verification assistance through our panel of advocates.",
    icon: FileCheck2,
    href: "/contact",
    linkLabel: "Request Assistance",
  },
  {
    number: "05",
    title: "Investment Advisory",
    description:
      "Property consultancy and investment guidance to help you evaluate opportunities with greater clarity.",
    icon: TrendingUp,
    href: "/contact",
    linkLabel: "Explore Opportunities",
  },
];

export default function PropertyServices() {
  return (
    <section
      aria-labelledby="property-services-heading"
      className="bg-[#123C32] px-5 py-20 text-white sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6B878]">
              Complete Real Estate Solutions
            </p>

            <h2
              id="property-services-heading"
              className="mt-4 font-serif text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl"
            >
              More Than Properties.
              <br />
              A Complete Real Estate Partner.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
              From finding your next property to managing your real estate
              investments, we bring essential property services together under
              one trusted platform.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 border border-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#E5CD9D] transition hover:bg-[#C6A15B] hover:text-[#123C32]"
          >
            Talk to Our Team
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group flex min-h-[285px] flex-col bg-[#164438] p-7 transition duration-300 hover:bg-[#1B5143] sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-12 items-center justify-center border border-[#C6A15B]/40 text-[#D6B878] transition duration-300 group-hover:border-[#D6B878] group-hover:bg-[#C6A15B]/10">
                    <Icon size={23} strokeWidth={1.6} />
                  </div>

                  <span className="font-serif text-xl text-[#D6B878]/70">
                    {service.number}
                  </span>
                </div>

                <div className="mt-auto pt-10">
                  <h3 className="font-serif text-2xl text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 min-h-[72px] text-sm leading-7 text-white/65">
                    {service.description}
                  </p>

                  <Link
                    href={service.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D6B878] transition hover:text-white"
                  >
                    {service.linkLabel}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-xl text-white/90">
            Your Property. Our Commitment.
          </p>

          <p className="text-xs uppercase tracking-[0.15em] text-white/50">
            Trust · Transparency · Professionalism
          </p>
        </div>
      </div>
    </section>
  );
}
