import Link from "next/link";
import {
  ArrowRight,
  ChartCandlestick,
  CheckLine,
  Landmark,
  Scale,
  UserRoundPen,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insolvency & Banking Financial solutions",

  description:
    "Explore business advisory support across credit and banking, " +
    "IBC and NCLT consultancy, capital markets and fundraising, " +
    "and direct and indirect taxation. Submit an enquiry to connect " +
    "with the relevant professional.",

  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Business & Financial Advisory Services",
    description:
      "Explore banking and credit advisory, IBC and NCLT consultancy, " +
      "capital markets, fundraising, and taxation services from " +
      "IBC Banking Financial Solutions.",
  },

  twitter: {
    card: "summary",
    title: "Business & Financial Advisory Services",
    description:
      "Explore business finance, insolvency consultancy, capital markets, " +
      "and taxation advisory through IBC Banking Financial Solutions.",
  },
};

const areas = [
  {
    title: "IBC Consultancy",
    description: [
      "Issues before admission of application by NCLT under sections 7/9/10 of IBC, claim submission by creditors & resolution plans by Resolution Applicants.",
      "PIRP solution for MSMEs without promoters losing control of management under IBC.",
    ],
    icon: Scale,
  },
  {
    title: "Banking Advisory",
    description: [
      "Credit facilities and loans within schedule timelines. We facilitate in getting best / competitive rates duly supported with pre-approved review by bankers on our panel.",
    ],
    icon: Landmark,
  },
  {
    title: "IPO & Listing on SME Exchange",
    description: [
      "Credentials of companies raising IPO appraised by experts in merchant banking before launching and marketing IPO at minimum expense.",
    ],
    icon: ChartCandlestick,
  },
  {
    title: "Virtual CFO",
    description: [
      "We help in saving cost without sacrificing quality by assisting promoters & CEO both online and offline in overall financial management.",
    ],
    icon: UserRoundPen,
  },
  {
    title: "Compliance",
    description: [
      "Filing with MCA, Income tax, GST Depts., SEBI, Stock Exchanges, IBBI, under Companies Act, IBC, and related laws / regulations for due compliance.",
    ],
    icon: CheckLine,
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#172b42] text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl items-stretch gap-10 px-5 py-16 sm:gap-12 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center lg:py-8">
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Financial Decisions & Insolvency Resolutions - Connect with Right
              Professionals
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
             Single point window to address insolvency issues under IBC and financial consultancy to raise funds by debt from banks and equity by IPO.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 lg:mt-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg bg-[#e3c797] px-5 py-3.5 text-sm font-semibold text-[#172b42] transition-colors hover:bg-[#f0d9ae] sm:text-base"
              >
                Explore Our Services
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="min-w-0 self-center rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm sm:p-6 lg:p-7">
            <p className="text-base font-bold uppercase tracking-[0.16em] text-[#e3c797] sm:text-lg">
              Our expertise
            </p>

            <div className="mt-4 divide-y divide-white/10">
              {areas.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="flex items-start gap-3 py-3"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#e3c797]">
                      <Icon size={19} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-300">
                        {service.title}
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                        {service.description[0]}
                        <br />
                        {service.description?.[1]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
