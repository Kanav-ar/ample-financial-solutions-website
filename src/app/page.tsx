
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  ChartCandlestick,
  CheckCircle2,
  CheckLine,
  ClipboardPenLine,
  Landmark,
  Scale,
  TrendingUp,
  UserRoundPen,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business & Financial Advisory Services",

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
      "Ample Financial Solutions.",
  },

  twitter: {
    card: "summary",
    title: "Business & Financial Advisory Services",
    description:
      "Explore business finance, insolvency consultancy, capital markets, " +
      "and taxation advisory through Ample Financial Solutions.",
  },
};

const areas = [
  {
    title: "Virtual CFO",
    description:
      "Assist promoters & CEO  both online and offline in overall financial management",
    icon: UserRoundPen,
  },
  {
    title: "Banking",
    description:
      "Credit facilities and loans within schedule timelines. We facilitate in getting best / competitive rates duly supported by pre-approved review by bankers on out panel",
    icon: Landmark,
  },
  {
    title: "IPO & Listing on SME Exchange",
    description:
      "Credentials of companies raising IPO appraised by experts in merchant banking before decisions and marketing IPO at minimum expense",
    icon: ChartCandlestick,
  },
  {
    title: "IBC Consultancy",
    description:
      "Before admission / during CIRP period by NCLT for applicants, claims submissions by creditors, preparation and negotiation of resolution plans for RAs till successful",
    icon: Scale,
  },
  // {
  //   title: "Taxation",
  //   description: "Direct & Indirect by leading CA firms",
  //   icon: ClipboardPenLine,
  // },
  {
    title: "Compliance",
    description:
      "Filing with MCA, Income tax, GST, Depts, SEBI, Stock Exchanges, IBBI, under Companies Act, IBC, and related laws / regulations",
    icon: CheckLine,
  },
];

const services = [
  {
    number: "01",
    href: "/services/bank-finance",
    title: "Credit & Banking Services",
    description:
      "Preparation of CMA data and Bank finance proposals. Quantum of credit decisions by concerned Bank in consultation with client.",
    icon: Landmark,
  },
  {
    number: "02",
    href: "/services/ibc-nclt",
    title: "IBC & NCLT Consultancy",
    description:
      "Identify the issues pertaining to insolvency. Addressing the issues by preparation of proposals of restructering and/or with resolution plans acceptable to banks & avoid insolvency under IBC. Replying to legal notices & attending to petitions before NCLT in consultaion with legal experts wherever required.",
    icon: Scale,
  },
  {
    number: "03",
    href: "/services/capital-markets",
    title: "Fund Raising through IPO",
    description:
      "To understand the funds requirement in consulation with the promotors based on the financials of the company. And coordination with merchant bankers to determine the pricing of share & quantum of IPO.",
    icon: TrendingUp,
  },
  {
    number: "04",
    href: "/services/taxation",
    title: "Direct & Indirect Taxation",
    description:
      "Attending & addressing online to income tax & GST notices. Online submission & offline representation before the authorities as requried vide notices.",
    icon: Calculator,
  },
];

const benefits = [
  "A clear starting point for describing your requirement",
  "Enquiries organised according to the relevant service area",
  "Engagement details clarified with the relevant provider",
];

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#172b42] text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl items-stretch gap-10 px-5 py-16 sm:gap-12 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">

          {/* Left: Hero Content */}
          <div className="flex flex-col justify-center lg:py-8">
            {/* <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e3c797]">
              Finance · Insolvency · Taxation
            </p> */}

            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Financial Decisions & Insolvency Resolutions - Connect with Right Professionals
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Single point window to raise funds by debt from banks and equity by IPO, address insolvency issues under IBC
            </p>

            <div className="mt-8 flex flex-wrap gap-4 lg:mt-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg bg-[#e3c797] px-5 py-3.5 text-sm font-semibold text-[#172b42] transition-colors hover:bg-[#f0d9ae] sm:text-base"
              >
                Explore Our Services
                <ArrowRight size={17} />
              </Link>

              {/* <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3.5 text-sm font-medium transition-colors hover:bg-white/10 sm:text-base"
              >
                Discuss Your Requirement
                <ArrowUpRight size={17} /> */}
              {/* </Link> */}
            </div>
          </div>

          {/* Right: Expertise Card */}
          <div className="min-w-0 self-center rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm sm:p-6 lg:p-7">
            <p className="text-base font-bold uppercase tracking-[0.16em] text-[#e3c797] sm:text-lg">
              Our expertise as CFO & RP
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
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
     

      {/* About Section */}
     

      {/* Contact Section */}
     
    </main>
  );
}
