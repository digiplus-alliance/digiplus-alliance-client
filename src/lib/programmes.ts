// Single source of truth for DigiPlus programmes. The programmes pages
// (/landing/programmes), the site-wide banner and the R2M modal all read from here.
// To add a programme, append an entry to `programmes`: its page is generated from it.
// Flyers live in /public/images/programmes/<slug>.jpeg. Programmes stay open until you set `closed: true`.

export interface ProgrammeDate {
  label: string;
  value: string;
  note?: string;
}

export interface ProgrammeFlyer {
  src: string;
  width: number;
  height: number;
}

export interface Programme {
  slug: string;
  name: string;
  shortName?: string;
  /** Short category shown on cards, e.g. "Training" or "Event". */
  badge: string;
  tagline: string;
  summary: string[];
  flyer: ProgrammeFlyer;
  /** Heading for the benefits list. Defaults to "What You Get". */
  benefitsTitle?: string;
  benefits: string[];
  /** Heading for the eligibility panel. Defaults to "Who Can Apply?". */
  eligibilityTitle?: string;
  eligibility: string[];
  eligibilityNote?: string;
  dates: ProgrammeDate[];
  /** Heading for the dates panel. Defaults to "Important Dates". */
  datesTitle?: string;
  closingLine?: string;
  /** Application or registration form URL. */
  applyUrl: string;
  /** Button text. Defaults to "Apply Now". */
  applyLabel?: string;
  /**
   * Set to true to close the programme by hand: it is tagged "Closed" and the Apply
   * button is disabled. Dates in `dates` never close a programme on their own.
   */
  closed?: boolean;
  whatsapp?: string;
  email?: string;
}

const WHATSAPP = "09063635486";

export const programmes: Programme[] = [
  {
    slug: "go-digital",
    name: "Go Digital, Grow More!",
    badge: "Free training",
    tagline: "Is your business on your phone?",
    summary: [
      "A free, practical training from the Digiplus Alliance for small business owners.",
      "Learn to sell more, get paid safely and access single-digit interest loans, all with the phone in your hand.",
    ],
    flyer: { src: "/images/programmes/go-digital.jpeg", width: 1024, height: 1536 },
    benefits: [
      "Get your business online: set up WhatsApp Business and get found on Google Maps.",
      "Reach more customers through WhatsApp Status, Facebook, Instagram and TikTok.",
      "Get paid safely and avoid fake alerts.",
      "Keep simple business records on your phone.",
      "Access single-digit interest loans.",
      "Bring your smartphone and leave with your business set up online.",
      "Free to attend, with refreshments provided.",
    ],
    eligibilityTitle: "Who Should Attend?",
    eligibility: ["Owners and operators of micro, small and medium enterprises (MSMEs)."],
    eligibilityNote:
      "Seats are limited. Shortlisted applicants will be contacted by email, so use an email address you check often.",
    datesTitle: "Dates & Venues",
    dates: [
      { label: "Magodo", value: "Tuesday 8 December 2026", note: "8thGear Hub, 41 CMD Road, Magodo, Lagos" },
      { label: "Ikorodu", value: "Thursday 10 December 2026", note: "Ikorodu Town Hall" },
      { label: "Time", value: "11:00 AM – 2:00 PM", note: "registration from 10:00 AM" },
    ],
    closingLine: "Grow your business with the phone in your hand. Register now!",
    applyUrl: "https://forms.gle/9Ta2bPfXZCAUGXKS6",
    applyLabel: "Register Now",
    whatsapp: WHATSAPP,
  },
  {
    slug: "startup-accelerator",
    name: "Startup Accelerator",
    badge: "Accelerator",
    tagline: "Calling B2B startups building for MSMEs!",
    summary: [
      "Join the Digiplus Alliance Startup Accelerator.",
      "Get market-ready and showcase your solution to 100 businesses ready to adopt.",
    ],
    flyer: { src: "/images/programmes/startup-accelerator.jpeg", width: 1199, height: 1312 },
    benefits: [
      "A two-day accelerator to get your solution market-ready.",
      "The top 20 startups showcase their solutions to 100 businesses ready to adopt.",
    ],
    eligibility: ["B2B startups building solutions for micro, small and medium enterprises (MSMEs)."],
    eligibilityNote: "Only 30 slots are available.",
    dates: [
      { label: "Application deadline", value: "Wednesday 10 December 2026" },
      { label: "Accelerator", value: "Wed 16 – Thu 17 December 2026" },
      { label: "Time", value: "10:00 AM – 2:00 PM daily" },
      { label: "Venue", value: "8thGear Hub, Magodo, Lagos" },
    ],
    closingLine: "30 slots. Top 20 showcase. Apply by 10 December!",
    applyUrl: "https://forms.gle/jPtjSEsrsQbuh9i38",
    whatsapp: WHATSAPP,
  },
  {
    slug: "business-showcase-fair",
    name: "Business Showcase and Fair",
    badge: "Free event",
    tagline: "Test before you invest!",
    summary: [
      "What if you could try digital tools for your business before spending money on them?",
      "Join us at the Digiplus Alliance Business Showcase and Fair, where 20 technology startups will demonstrate practical solutions designed to help businesses operate better, reach more customers and grow.",
      "Don't just hear about technology. See it in action, test it yourself and take advantage of exclusive offers!",
    ],
    flyer: { src: "/images/programmes/business-showcase-fair.jpeg", width: 1080, height: 1350 },
    benefitsTitle: "What You Can Access",
    benefits: [
      "Free trials and discounts on digital products.",
      "Moniepoint POS terminals and cards at discounted rates.",
      "Discounted internet routers.",
      "Instant business account opening.",
      "Discounted CAC registration and TIN registration support.",
      "FREE financial audit/business health check.",
      "Refreshments provided.",
    ],
    eligibilityTitle: "Who Should Attend?",
    eligibility: [
      "Business owners, traders, shop owners, service providers and SMEs.",
      "Anyone looking to improve how they run their business with technology.",
    ],
    eligibilityNote: "Entry is free!",
    datesTitle: "Event Details",
    dates: [
      { label: "Date", value: "28 or 29 December 2026", note: "final date to be confirmed" },
      { label: "Time", value: "10:00 AM – 2:00 PM" },
      { label: "Venue", value: "8thGear Hub, 41 CMD Road, Magodo, Lagos" },
      { label: "What's on", value: "20 startups, practical demonstrations, exclusive business deals" },
    ],
    closingLine: "Come, explore, test and discover the right digital tools for your business.",
    applyUrl: "https://forms.gle/fdpQyeyRMAY5qQhD6",
    applyLabel: "Register Free",
    whatsapp: WHATSAPP,
  },
  {
    slug: "msme-grow-fest",
    name: "8thGear MSME Grow Fest 2026",
    shortName: "Grow Fest",
    badge: "Free programme",
    tagline: "Your business, bigger in 2027!",
    summary: [
      "Small business, big 2027: growing with digital tools.",
      "Join the 8thGear MSME Grow Fest 2026, a FREE 3-day programme for micro, small and medium businesses in Lagos.",
    ],
    flyer: { src: "/images/programmes/msme-grow-fest.jpeg", width: 1612, height: 2317 },
    benefits: [
      "Set up your own online store.",
      "Get paid easily with a payment gateway.",
      "Sell more on Instagram, Facebook and TikTok.",
      "Exclusive discounts on business tools.",
      "₦250,000 in cash prizes to be won.",
      "Certificate, refreshments, music and networking at our year-end Grow Fest.",
    ],
    eligibilityTitle: "Who Should Attend?",
    eligibility: ["Micro, small and medium businesses (MSMEs) in Lagos."],
    eligibilityNote: "Spaces are limited. Dress code: Wear Your Trade!",
    datesTitle: "Programme Schedule",
    dates: [
      { label: "Day 1", value: "Monday 28 December 2026", note: "Virtual" },
      { label: "Day 2", value: "Tuesday 29 December 2026", note: "Practical, Lagos" },
      { label: "Day 3", value: "Wednesday 30 December 2026", note: "Graduation & Grow Fest, Lagos" },
      { label: "Dress code", value: "Wear Your Trade!" },
    ],
    closingLine: "Spaces are limited. Register now!",
    applyUrl: "https://forms.gle/kbYwcX5CUutCNUoN7",
    applyLabel: "Register Now",
    whatsapp: WHATSAPP,
  },
  {
    slug: "research-to-market",
    name: "Research to Market (R2M 2.0) Programme",
    shortName: "R2M 2.0",
    badge: "Incubation",
    tagline: "Got research that can change how businesses work? Take it to market!",
    summary: [
      "Your research could be more than an academic achievement. It could become a product, a business or a solution that addresses a real-world problem.",
      "The Digiplus Alliance Research to Market (R2M 2.0) Programme is inviting postgraduate students and academic staff across South-West Nigeria to explore the commercial potential of their research.",
    ],
    flyer: { src: "/images/programmes/research-to-market.jpeg", width: 1199, height: 1312 },
    benefits: [
      "A 3-week incubation programme to transform your research into a business opportunity.",
      "Expert mentorship in market validation, intellectual property, business models and pitching.",
      "An opportunity to pitch at Demo Day at the Federal University of Technology, Akure (FUTA).",
      "Funding for the top three teams.",
      "Connections to investors, industry players and ecosystem partners.",
    ],
    eligibility: [
      "Master's and PhD students.",
      "Academic staff and faculty members of higher institutions across South-West Nigeria.",
    ],
    eligibilityNote: "This opportunity is not open to undergraduates or non-academic staff.",
    dates: [
      { label: "Applications open", value: "4 December 2026" },
      { label: "Application deadline", value: "4 January 2027", note: "to be confirmed" },
      { label: "Incubation", value: "January 2027" },
      { label: "Demo Day", value: "February 2027, FUTA, Akure" },
    ],
    closingLine: "Your research has potential. Let's take it to market!",
    applyUrl: "https://forms.gle/bRSMZx5okxTAjXPo6",
    whatsapp: WHATSAPP,
    email: "programs@8thgearpartners.com",
  },
];

export function getProgramme(slug: string): Programme | undefined {
  return programmes.find((p) => p.slug === slug);
}

export function programmePath(p: Programme): string {
  return `/landing/programmes/${p.slug}`;
}

/** Programmes stay open unless `closed` is set in the data. */
export function isOpen(p: Programme): boolean {
  return !p.closed;
}

/** Nigerian local number (e.g. 0906...) to its international digits (234906...). */
function internationalDigits(phone: string): string {
  return `234${phone.replace(/\D/g, "").replace(/^0/, "")}`;
}

export function phoneHref(phone: string): string {
  return `tel:+${internationalDigits(phone)}`;
}

export function whatsappHref(phone: string): string {
  return `https://wa.me/${internationalDigits(phone)}`;
}

/** The programme's deadline date, if it has one. */
export function getDeadline(p: Programme): ProgrammeDate | undefined {
  return p.dates.find((d) => /deadline/i.test(d.label));
}

export interface ApplyCta {
  href: string;
  label: string;
  external: boolean;
}

export function getApplyCta(p: Programme): ApplyCta {
  return { href: p.applyUrl, label: p.applyLabel ?? "Apply Now", external: true };
}

/** The programme featured in the site-wide banner and pop-up modal. */
export const featuredProgramme = getProgramme("research-to-market")!;
