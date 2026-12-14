
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  MapPin,
} from "lucide-react";

const localities = [
  {
    name: "Whitefield",
    description: "A thriving residential and technology destination.",
    number: "01",
  },
  {
    name: "Sarjapur Road",
    description: "A growing destination for modern homes and investments.",
    number: "02",
  },
  {
    name: "Electronic City",
    description: "A well-established technology and residential corridor.",
    number: "03",
  },
  {
    name: "Hebbal",
    description: "A sought-after location with excellent connectivity.",
    number: "04",
  },
  {
    name: "Indiranagar",
    description: "An established neighbourhood with premium lifestyle options.",
    number: "05",
  },
  {
    name: "Yelahanka",
    description: "An evolving destination for residential developments.",
    number: "06",
  },
];

export default function PropertyLocalities() {
  return (
    <section
      aria-labelledby="property-localities-heading"
      className="bg-[#F7F5EF] px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              Explore Bengaluru
            </p>

            <h2
              id="property-localities-heading"
              className="mt-4 font-serif text-3xl font-medium leading-tight text-[#123C32] sm:text-4xl lg:text-5xl"
            >
              Discover Properties
              <br className="hidden sm:block" /> Across the City.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#68716B] sm:text-base">
              Explore property opportunities across some of Bengaluru&apos;s
              established and emerging neighbourhoods.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#123C32] transition hover:text-[#9A783E]"
          >
            View All Locations
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {localities.map((locality) => (
            <Link
              key={locality.name}
              href={`/properties?city=${encodeURIComponent("Bengaluru")}&locality=${encodeURIComponent(locality.name)}`}
              className="group relative flex min-h-[215px] flex-col justify-between overflow-hidden border border-[#E6E0D4] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C6A15B] hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex size-12 items-center justify-center bg-[#E7EEE8] text-[#123C32] transition duration-300 group-hover:bg-[#123C32] group-hover:text-[#D6B878]">
                  <MapPin size={23} strokeWidth={1.6} />
                </div>

                <span className="font-serif text-xl text-[#C6A15B]/70">
                  {locality.number}
                </span>
              </div>

              <div className="mt-8">
                <h3 className="font-serif text-2xl text-[#123C32]">
                  {locality.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#68716B]">
                  {locality.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#EAE6DC] pt-4">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#123C32]">
                    <Building2 size={15} />
                    Explore Properties
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-[#9A783E] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}