'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import {
  featuredProgramme,
  getApplyCta,
  programmePath,
  whatsappHref,
} from '@/lib/programmes';
import { FaWhatsapp } from 'react-icons/fa';
import {
  X,
  Sparkles,
  Rocket,
  Users,
  Mic,
  Banknote,
  Handshake,
  GraduationCap,
  CalendarDays,
  Mail,
} from 'lucide-react';

// Pop-up for the R2M 2.0 Programme. Its link, contacts and dates come from @/lib/programmes;
// the condensed copy below is specific to this pop-up.
const r2mCta = getApplyCta(featuredProgramme);
const { whatsapp, email } = featuredProgramme;

const benefits = [
  { icon: Rocket, text: '3-week incubation to turn your research into a business opportunity' },
  { icon: Users, text: 'Expert mentorship in market validation, IP, business models and pitching' },
  { icon: Mic, text: 'Pitch at Demo Day at the Federal University of Technology, Akure (FUTA)' },
  { icon: Banknote, text: 'Funding for the top three teams' },
  { icon: Handshake, text: 'Connections to investors, industry players and ecosystem partners' },
];

const dates = featuredProgramme.dates;

interface ProgramModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProgramModal({ isOpen, onClose }: ProgramModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="r2m-modal-title"
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white/95 via-slate-50/80 to-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-md transition-all backdrop-blur-sm"
          aria-label="Close"
        >
          <X className="w-4 h-4 text-slate-600" />
        </button>

        <div className="p-5 sm:p-6">
          {/* Badge */}
          <div className="text-center mb-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#ff5c5c] text-white rounded-full shadow-md">
              <Sparkles className="w-3 h-3" />
              <span className="text-xs font-bold">Applications Now Open</span>
            </div>
          </div>

          {/* Heading */}
          <h2
            id="r2m-modal-title"
            className="text-xl font-black text-center text-slate-900 mb-2 leading-tight"
          >
            Got <span className="text-[#ff5c5c]">research</span> that can change how businesses
            work? Take it to market!
          </h2>

          {/* Key Message */}
          <div className="text-center mb-4 p-3 bg-white/60 backdrop-blur-sm rounded-xl border border-red-100 shadow-sm">
            <p className="text-xs text-slate-700">
              The <span className="font-semibold">Digiplus Alliance Research to Market (R2M 2.0) Programme</span>{' '}
              invites postgraduate students and academic staff across{' '}
              <span className="font-semibold text-[#ff5c5c]">South-West Nigeria</span> to turn their
              research into a product, a business or a solution to a real-world problem.
            </p>
          </div>

          {/* What you get */}
          <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-2">
            What you get
          </h3>
          <ul className="space-y-1.5 mb-4">
            {benefits.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-2.5 p-2 bg-white/70 backdrop-blur-sm rounded-xl border border-slate-200 shadow-sm"
              >
                <div className="w-8 h-8 bg-[#ff5c5c] rounded-lg flex items-center justify-center shadow-md flex-shrink-0">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-semibold text-slate-800 leading-snug">{text}</span>
              </li>
            ))}
          </ul>

          {/* Who can apply */}
          <div className="mb-3 p-3.5 bg-gradient-to-br from-teal-50 via-cyan-50 to-teal-50 rounded-2xl border-2 border-teal-200 shadow-md">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-teal-500 rounded-xl flex items-center justify-center shadow-md flex-shrink-0 mt-0.5">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-teal-700 uppercase tracking-wide mb-1">
                  Who can apply
                </p>
                <p className="text-sm font-bold text-slate-900 leading-snug">
                  Master&apos;s and PhD students, and academic staff of higher institutions across
                  South-West Nigeria
                </p>
                <p className="text-[11px] text-slate-600 mt-1">
                  Not open to undergraduates or non-academic staff.
                </p>
              </div>
            </div>
          </div>

          {/* Important dates */}
          <div className="mb-4 p-3.5 bg-white/70 rounded-2xl border border-slate-200 shadow-sm">
            <p className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
              <CalendarDays className="w-4 h-4 text-[#ff5c5c]" />
              Important dates
            </p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
              {dates.map(({ label, value, note }) => (
                <div key={label} className="contents">
                  <dt className="text-slate-500">{label}</dt>
                  <dd className="font-semibold text-slate-900">
                    {value}
                    {note && <span className="font-normal text-slate-500"> ({note})</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* CTA */}
          <a
            href={r2mCta.href}
            {...(r2mCta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="block w-full py-3 bg-[#ff5c5c] hover:bg-[#ff4545] text-white font-bold text-center rounded-xl shadow-lg hover:shadow-xl active:scale-98 transition-all"
          >
            {r2mCta.label}
          </a>

          <Link
            href={programmePath(featuredProgramme)}
            onClick={onClose}
            className="mt-2 block w-full py-2.5 text-center text-sm font-semibold text-slate-700 hover:text-[#ff5c5c] rounded-xl border border-slate-200 bg-white/70 transition-colors"
          >
            View full details
          </Link>

          {(whatsapp || email) && (
            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600">
              <span>Enquiries:</span>
              {whatsapp && (
                <a
                  href={whatsappHref(whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-[#ff5c5c]"
                >
                  <FaWhatsapp className="w-3.5 h-3.5 text-[#25D366]" />
                  {whatsapp}
                </a>
              )}
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-[#ff5c5c]"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {email}
                </a>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
