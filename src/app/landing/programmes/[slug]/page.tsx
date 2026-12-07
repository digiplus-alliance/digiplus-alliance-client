import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoCheckmarkDoneCircleOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { CalendarDays, GraduationCap, Mail, ArrowLeft } from "lucide-react";
import { getProgramme, isOpen, programmes, whatsappHref } from "@/lib/programmes";
import ApplyButton from "../widgets/apply-button";

type Props = { params: Promise<{ slug: string }> };

// Re-render hourly so the page switches to "closed" once `closesOn` passes.
export const revalidate = 3600;

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) return {};
  return {
    title: `${programme.name} - DigiPlus Alliance`,
    description: `${programme.tagline} ${programme.summary[0]}`,
    openGraph: { images: [programme.flyer.src] },
  };
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) notFound();
  const open = isOpen(programme);

  return (
    <main>
      {/* Hero */}
      <section className="py-10 px-4 md:px-8 lg:px-28">
        <Link
          href="/landing/programmes"
          className="inline-flex items-center gap-1 text-sm text-[#5E5B5B] hover:text-[#227C9D] mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> All programmes
        </Link>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6 flex flex-wrap gap-2 justify-center lg:justify-start">
              <span className="inline-block bg-[#0E5F7D] text-white px-6 py-2 rounded-full text-xs md:text-sm font-medium">
                {programme.name}
              </span>
              {!open && (
                <span className="inline-block bg-[#F0F0F0] text-[#5E5B5B] px-4 py-2 rounded-full text-xs md:text-sm font-medium">
                  Closed
                </span>
              )}
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-normal text-[#171616] mb-4">{programme.tagline}</h1>
            <div className="space-y-3 mb-8 text-[#373737] md:text-[#5E5B5B] text-base md:text-xl">
              {programme.summary.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <ApplyButton programme={programme} />
          </div>

          <div className="w-full max-w-md mx-auto rounded-xl overflow-hidden shadow-md">
            <Image
              src={programme.flyer.src}
              alt={`${programme.name} flyer`}
              width={programme.flyer.width}
              height={programme.flyer.height}
              sizes="(min-width: 1024px) 448px, 100vw"
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="w-full py-10 px-4 md:px-8 lg:px-28 bg-white">
        <h2 className="text-2xl md:text-4xl font-semibold text-[#0E5F7D] mb-6">
          {programme.benefitsTitle ?? "What You Get"}
        </h2>
        <ul className="space-y-4 text-[#5E5B5B] max-w-3xl">
          {programme.benefits.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <IoCheckmarkDoneCircleOutline className="w-5 h-5 mt-0.5 text-[#227C9D] flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Who can apply + dates */}
      <section className="w-full py-10 px-4 md:px-8 lg:px-28">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#D9E8EE] bg-[#F3F9FB] p-6">
            <h2 className="flex items-center gap-2 text-xl md:text-2xl font-semibold text-[#171616] mb-4">
              <GraduationCap className="w-6 h-6 text-[#227C9D]" /> {programme.eligibilityTitle ?? "Who Can Apply?"}
            </h2>
            <ul className="space-y-3 text-[#5E5B5B]">
              {programme.eligibility.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <IoCheckmarkDoneCircleOutline className="w-5 h-5 mt-0.5 text-[#227C9D] flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {programme.eligibilityNote && (
              <p className="mt-4 text-sm text-[#D63A3A] font-medium">{programme.eligibilityNote}</p>
            )}
          </div>

          <div className="rounded-xl border border-[#EADADA] bg-[#FFF7F7] p-6">
            <h2 className="flex items-center gap-2 text-xl md:text-2xl font-semibold text-[#171616] mb-4">
              <CalendarDays className="w-6 h-6 text-[#D63A3A]" /> {programme.datesTitle ?? "Important Dates"}
            </h2>
            <dl className="divide-y divide-[#EADADA]">
              {programme.dates.map(({ label, value, note }) => (
                <div key={label} className="flex flex-col sm:flex-row sm:justify-between gap-1 py-3">
                  <dt className="text-[#5E5B5B]">{label}</dt>
                  <dd className="font-semibold text-[#171616] sm:text-right">
                    {value}
                    {note && <span className="block text-xs font-normal text-[#5E5B5B]">({note})</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="w-full py-14 px-4 text-center">
        {programme.closingLine && open && (
          <p className="text-xl md:text-3xl font-semibold text-[#171616] mb-6">{programme.closingLine}</p>
        )}
        <ApplyButton programme={programme} />
        {(programme.whatsapp || programme.email) && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[#5E5B5B]">
            <span>Enquiries:</span>
            {programme.whatsapp && (
              <a
                href={whatsappHref(programme.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-[#171616] hover:text-[#227C9D]"
              >
                <FaWhatsapp className="w-4 h-4 text-[#25D366]" /> {programme.whatsapp}
              </a>
            )}
            {programme.email && (
              <a
                href={`mailto:${programme.email}`}
                className="inline-flex items-center gap-2 font-semibold text-[#171616] hover:text-[#227C9D]"
              >
                <Mail className="w-4 h-4" /> {programme.email}
              </a>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
