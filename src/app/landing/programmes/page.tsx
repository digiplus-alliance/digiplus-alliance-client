import Image from "next/image";
import Link from "next/link";
import { getDeadline, isOpen, programmePath, programmes } from "@/lib/programmes";
import ApplyButton from "./widgets/apply-button";

export const metadata = {
  title: "Programmes - DigiPlus Alliance",
  description: "Open DigiPlus Alliance programmes and events, and how to apply.",
};

export default function ProgrammesPage() {
  // Open programmes first; each group keeps the order of the data file.
  const sorted = [...programmes].sort((a, b) => Number(isOpen(b)) - Number(isOpen(a)));

  return (
    <main>
      <section className="py-12 px-4 text-center">
        <span className="inline-block bg-[#0E5F7D] text-white px-6 py-2 rounded-full text-xs md:text-sm font-medium mb-6">
          Programmes &amp; events
        </span>
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-normal text-[#171616] mb-4">DigiPlus Programmes</h1>
        <p className="text-base md:text-xl text-[#5E5B5B] max-w-3xl mx-auto">
          Training, incubation, acceleration and showcase opportunities from the DigiPlus Alliance. Find one that
          fits you and apply.
        </p>
      </section>

      <ul className="max-w-4xl mx-auto px-4 pb-16 space-y-4">
        {sorted.map((p) => {
          const open = isOpen(p);
          const deadline = getDeadline(p);
          const keyDate = deadline ?? p.dates[0];
          const keyLabel = deadline ? "Deadline" : keyDate?.label;
          return (
            <li
              key={p.slug}
              className={`flex gap-4 sm:gap-6 rounded-xl border border-[#E5E5E5] shadow-sm bg-white p-4 sm:p-5 ${
                open ? "" : "opacity-70"
              }`}
            >
              <Link
                href={programmePath(p)}
                aria-label={`${p.name}: view details`}
                className="relative block flex-shrink-0 w-20 sm:w-28 aspect-[4/5] self-start rounded-lg overflow-hidden border border-[#EDEDED] bg-[#F5F5F5] hover:opacity-90 transition-opacity"
              >
                <Image src={p.flyer.src} alt={`${p.name} flyer`} fill sizes="112px" className="object-contain" />
              </Link>
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-block rounded-full bg-[#E8F3F7] text-[#0E5F7D] px-3 py-1 text-xs font-medium">
                    {p.badge}
                  </span>
                  {!open && (
                    <span className="inline-block rounded-full bg-[#F0F0F0] text-[#5E5B5B] px-3 py-1 text-xs font-medium">
                      Closed
                    </span>
                  )}
                </div>
                <h2 className="text-lg md:text-xl font-semibold text-[#0E5F7D]">
                  <Link href={programmePath(p)} className="hover:underline">
                    {p.name}
                  </Link>
                </h2>
                <p className="font-medium text-[#171616] mb-1">{p.tagline}</p>
                <p className="hidden sm:block text-sm text-[#5E5B5B] mb-2 line-clamp-2">
                  {p.summary[p.summary.length - 1]}
                </p>
                {keyDate && (
                  <p className="text-sm text-[#171616] mb-3">
                    <span className="text-[#5E5B5B]">{keyLabel}:</span>{" "}
                    <span className="font-semibold">{keyDate.value}</span>
                    {keyDate.note && <span className="text-[#5E5B5B]"> ({keyDate.note})</span>}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap gap-2">
                  <ApplyButton programme={p} className="px-4 py-2 text-sm" />
                  <Link
                    href={programmePath(p)}
                    className="inline-flex items-center justify-center rounded-md border border-[#D0D0D0] text-[#3D3A3A] text-sm px-4 py-2 hover:bg-gray-50 transition-colors"
                  >
                    View details
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
