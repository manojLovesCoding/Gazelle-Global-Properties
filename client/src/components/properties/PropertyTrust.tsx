
import {
  FileCheck2,
  Handshake,
  ShieldCheck,
  Users,
} from "lucide-react";

const trustPillars = [
  {
    number: "01",
    title: "Transparency First",
    description:
      "Clear communication and honest information help clients make informed property decisions with confidence.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Professional Guidance",
    description:
      "Dedicated assistance throughout your property journey, from understanding requirements to navigating transactions.",
    icon: Handshake,
  },
  {
    number: "03",
    title: "Documentation Assistance",
    description:
      "Coordination and documentation review support through our panel of advocates, subject to professional legal assessment.",
    icon: FileCheck2,
  },
  {
    number: "04",
    title: "Client-Focused Solutions",
    description:
      "Property recommendations and services shaped around individual requirements, priorities and objectives.",
    icon: Users,
  },
];

export default function PropertyTrust() {
  return (
    <section
      aria-labelledby="property-trust-heading"
      className="bg-[#F7F5EF] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          {/* Introduction */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#C6A15B]" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B18B48]">
                Built Around Your Confidence
              </p>
            </div>

            <h2
              id="property-trust-heading"
              className="mt-6 max-w-xl font-serif text-4xl leading-tight text-[#123C32] sm:text-5xl"
            >
              Real Estate Deserves a Higher Standard of Trust.
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-[#68716B] sm:text-base">
              Every property decision matters. We believe the right experience
              begins with transparency, professional guidance and a genuine
              commitment to understanding your requirements.
            </p>

            <div className="mt-9 border-l-2 border-[#C6A15B] pl-5">
              <p className="font-serif text-xl italic leading-relaxed text-[#123C32]">
                &ldquo;Your property journey deserves clarity at every
                step.&rdquo;
              </p>
            </div>
          </div>

          {/* Trust pillars */}
          <div className="grid gap-4 sm:grid-cols-2">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <article
                  key={pillar.number}
                  className="group border border-[#E8E3D8] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C6A15B] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center bg-[#E7EEE8] text-[#123C32] transition group-hover:bg-[#123C32] group-hover:text-[#D6B878]">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>

                    <span className="font-serif text-lg text-[#C6A15B]">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-serif text-xl text-[#123C32]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#68716B]">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Closing statement */}
        <div className="mt-16 flex flex-col gap-5 border-t border-[#E8E3D8] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-2xl text-[#123C32]">
              Trust is not a promise. It is an approach.
            </p>
            <p className="mt-2 text-sm text-[#68716B]">
              Experience real estate solutions centred around your needs.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex w-fit items-center justify-center border border-[#123C32] px-6 py-3 text-sm font-semibold text-[#123C32] transition hover:bg-[#123C32] hover:text-white"
          >
            Connect With Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
