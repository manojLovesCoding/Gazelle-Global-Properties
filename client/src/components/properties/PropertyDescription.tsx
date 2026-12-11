import { FileText } from "lucide-react";

interface PropertyDescriptionProps {
  description: string;
}

export default function PropertyDescription({
  description,
}: PropertyDescriptionProps) {
  if (!description.trim()) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-[#123C32]/10 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#123C32]/10">
            <FileText className="h-5 w-5 text-[#123C32]" />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              About This Property
            </p>

            <h2 className="mt-1 text-2xl font-semibold text-[#123C32]">
              Property Description
            </h2>
          </div>
        </div>
      </div>

      <div className="whitespace-pre-line text-sm leading-8 text-gray-600 md:text-base">
        {description}
      </div>
    </section>
  );
}
