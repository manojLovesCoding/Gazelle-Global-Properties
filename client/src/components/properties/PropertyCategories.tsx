import Link from "next/link";
import { ArrowUpRight, Building2, LandPlot, Store } from "lucide-react";

const categories = [
  {
    title: "Residential Properties",
    description:
      "Explore apartments, villas, independent homes and thoughtfully designed living spaces.",
    category: "residential",
    icon: Building2,
    number: "01",
  },
  {
    title: "Commercial Properties",
    description:
      "Discover offices, retail spaces, showrooms and opportunities for your business.",
    category: "commercial",
    icon: Store,
    number: "02",
  },
  {
    title: "Plots & Land",
    description:
      "Explore residential plots, commercial land and agricultural land opportunities.",
    category: "plot",
    icon: LandPlot,
    number: "03",
  },
];

export default function PropertyCategories() {
  return (
    <section
      aria-labelledby="property-categories-heading"
      className="bg-white px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A783E]">
              Explore Opportunities
            </p>

            <h2
              id="property-categories-heading"
              className="mt-4 font-serif text-3xl font-medium leading-tight text-[#123C32] sm:text-4xl lg:text-5xl"
            >
              Find a Property That
              <br className="hidden sm:block" /> Fits Your Vision.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#68716B] sm:text-base">
              Whether you are looking for a place to call home, a space to grow
              your business or land for your next investment, explore our
              property categories.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#123C32] transition hover:text-[#9A783E]"
          >
            View All Properties
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.category}
                href={`/properties?category=${category.category}`}
                className="group relative flex min-h-[290px] flex-col overflow-hidden border border-[#E8E3D8] bg-[#F7F5EF] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#C6A15B] hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-14 items-center justify-center bg-[#E7EEE8] text-[#123C32] transition duration-300 group-hover:bg-[#123C32] group-hover:text-[#D6B878]">
                    <Icon size={26} strokeWidth={1.6} />
                  </div>

                  <span className="font-serif text-2xl text-[#C6A15B]/70">
                    {category.number}
                  </span>
                </div>

                <div className="mt-auto pt-10">
                  <h3 className="font-serif text-2xl text-[#123C32]">
                    {category.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#68716B]">
                    {category.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#E2DDD1] pt-5">
                    <span className="text-sm font-semibold text-[#123C32]">
                      Explore Category
                    </span>

                    <span className="flex size-9 items-center justify-center rounded-full border border-[#C6A15B] text-[#123C32] transition duration-300 group-hover:bg-[#123C32] group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
