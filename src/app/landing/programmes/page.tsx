import Image from "next/image";
import Link from "next/link";
import { getDeadline, isOpen, programmePath, programmes } from "@/lib/programmes";
import ApplyButton from "./widgets/apply-button";

export const metadata = {
  title: "Programmes - DigiPlus Alliance",
  description: "Open DigiPlus Alliance programmes and events, and how to apply.",
};

// Re-render hourly so programmes move to "closed" once their `closesOn` date passes.
export const revalidate = 3600;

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

      <section className="max-w-6xl mx-auto px-4 pb-16 grid gap-8 md:grid-cols-2">
        {sorted.map((p) => {
          const open = isOpen(p);
          const deadline = getDeadline(p);
          const keyDate = deadline ?? p.dates[0];
          const keyLabel = deadline ? "Deadline" : keyDate?.label;
          return (
            <article
              key={p.slug}
              className={`flex flex-col rounded-xl border border-[#E5E5E5] overflow-hidden shadow-sm bg-white ${
                open ? "" : "opacity-70"
              }`}
            >
              <Link href={programmePath(p)} className="relative block aspect-[4/5] w-full bg-[#F5F5F5]">
                <Image
                  src={p.flyer.src}
                  alt={`${p.name} flyer`}
                  fill
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="object-contain"
                />
              </Link>
              <div className="flex flex-col flex-1 p-6">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-block rounded-full bg-[#E8F3F7] text-[#0E5F7D] px-3 py-1 text-xs font-medium">
                    {p.badge}
                  </span>
                  {!open && (
                    <span className="inline-block rounded-full bg-[#F0F0F0] text-[#5E5B5B] px-3 py-1 text-xs font-medium">
                      Closed
                    </span>
                  )}
                </div>
                <h2 className="text-xl md:text-2xl font-semibold text-[#0E5F7D] mb-1">{p.name}</h2>
                <p className="font-medium text-[#171616] mb-2">{p.tagline}</p>
                <p className="text-[#5E5B5B] mb-4">{p.summary[p.summary.length - 1]}</p>
                {keyDate && (
                  <p className="text-sm text-[#171616] mb-6">
                    <span className="text-[#5E5B5B]">{keyLabel}:</span>{" "}
                    <span className="font-semibold">{keyDate.value}</span>
                    {keyDate.note && <span className="text-[#5E5B5B]"> ({keyDate.note})</span>}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap gap-3">
                  <ApplyButton programme={p} className="px-6 py-2.5" />
                  <Link
                    href={programmePath(p)}
                    className="inline-flex items-center justify-center rounded-md border border-[#D0D0D0] text-[#3D3A3A] px-6 py-2.5 hover:bg-gray-50 transition-colors"
                  >
                    View details
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
