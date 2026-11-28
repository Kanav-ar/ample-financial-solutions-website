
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
      "Before admission/during CIRP period by NCLT for applicants, claims submissions by creditors, preparation and negotiation of resolution plans for RAs till successful",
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
      "Filing with MCA, Income tax, GST, Depts, SEBI, Stock Exchanges, IBBI, under Companies Act, IBC, and related laws/ refulations",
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
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e3c797]">
              Finance · Insolvency · Taxation
            </p>

            <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Financial Business Decisions & Insolvency Resolutions - Connect with Right Professionals
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              A single point enquiry seeking support to raise funds from banks,
              market by IPO, restructuring, facing insolvency issues under IBC.
              Enquiries will be addressed by experts for solutions till
              completion.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 lg:mt-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg bg-[#e3c797] px-5 py-3.5 text-sm font-semibold text-[#172b42] transition-colors hover:bg-[#f0d9ae] sm:text-base"
              >
                Explore Our Services
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3.5 text-sm font-medium transition-colors hover:bg-white/10 sm:text-base"
              >
                Discuss Your Requirement
                <ArrowUpRight size={17} />
              </Link>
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

            <p className="mt-3 text-xs leading-5 text-slate-400">
              Services are subject to the relevant professional's role,
              eligibility and engagement terms.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="scroll-mt-32 mx-auto max-w-7xl px-5 py-20 sm:py-24 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b40]">
            AREAS OF PROFESSIONAL SUPPORT{" "}
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#172b42] sm:text-4xl">
            Identification of Issues
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Explore the issues in which you need our consultancy. We will depute
            appropriate professional to meet your requirements till we resolve
            the issues.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#d6c19d] hover:shadow-lg hover:shadow-slate-900/5 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3eee4] text-[#8d6935]">
                    <Icon size={23} />
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#172b42]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                {/* <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#8d6935]"
                >
                  Discuss this service
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link> */}
              </article>
            );
          })}
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="scroll-mt-32 border-y border-slate-200 bg-[#f0eee8]"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:py-24 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b40]">
              About the Platform
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#172b42] sm:text-4xl">
              Bringing Professional Expertise at Business Premises{" "}
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Ample Financial Solutions is designed to help businesses identify
              the relevant service area.
              Depending on the requirement, the appropriate professional or firm
              will clarify scope of work, eligibility, terms and engagement
              arrangements.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-lg font-semibold text-[#172b42]">
              Starting point
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              Tell us what your business needs, and your enquiry will be directed
              to the appropriate professional, subject to their role and
              availability.
            </p>

            <div className="mt-6 space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-[#98713c]"
                  />

                  <p className="text-sm leading-6 text-slate-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-32 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#172b42] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#e3c797]/15 sm:h-96 sm:w-96"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-14 h-56 w-56 rounded-full border border-[#e3c797]/10 sm:h-80 sm:w-80"
            />

            <div className="relative grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#e3c797]/30 bg-white/5 px-3 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e3c797]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e3c797]">
                    Let’s Start a Conversation
                  </span>
                </div>

                <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  Let’s discuss your
                  <span className="text-[#e3c797]">
                    {" "}
                    business requirements.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                  Looking for guidance on banking and credit, IBC and NCLT
                  matters, capital markets, taxation, or regulatory compliance?
                  Share your requirements with us so we can understand your
                  needs and discuss the appropriate next steps.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {[
                    "Banking & Credit",
                    "IBC & NCLT",
                    "Capital Markets",
                    "Taxation & Compliance",
                  ].map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-200"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative flex flex-col items-start gap-4 md:items-start md:pl-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#e3c797] px-6 py-4 text-sm font-semibold text-[#172b42] transition-all duration-200 hover:bg-[#f0dcb5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c797] focus-visible:ring-offset-2 focus-visible:ring-offset-[#172b42]"
                >
                  Discuss Your Requirement
                  <ArrowUpRight size={18} />
                </Link>

                <p className="max-w-xs text-xs leading-6 text-slate-400">
                  Tell us a little about your organisation or enquiry through
                  our contact form.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
