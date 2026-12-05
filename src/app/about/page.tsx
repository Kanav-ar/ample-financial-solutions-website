import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Landmark, Scale, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about IBC Banking Financial Solutions, its founder, and its network " +
    "of professionals supporting business finance, insolvency and " +
    "restructuring, capital markets, and taxation requirements.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "IBC Banking Financial Solutions",
    title: "About Us | IBC Banking Financial Solutions",
    description:
      "Meet the founder and learn about the professional network " +
      "supporting IBC Banking Financial Solutions across business finance, " +
      "IBC and NCLT matters, capital markets, and taxation.",
  },
  twitter: {
    card: "summary",
    title: "About Us | IBC Banking Financial Solutions",
    description:
      "Learn about our founder, approach, and network of professionals " +
      "supporting business and financial advisory enquiries.",
  },
};

const professionalNetwork = [
  {
    icon: Landmark,
    title: "Banking & Finance Professionals",
    description:
      "Retired bankers and experienced professionals are empanelled to meet banking and finance requirements.",
  },
  {
    icon: Scale,
    title: "IBC & NCLT Consultants",
    description:
      "Experienced IP professionals and former NCLT members support matters involving insolvency resolution under the IBC.",
  },
  {
    icon: TrendingUp,
    title: "Merchant Bankers for IPO",
    description:
      "Established merchant bankers with experience in IPO fundraising and stock exchange listings.",
  },
  {
    icon: TrendingUp,
    title: "Accounting CA / CS Firms",
    description:
      "Experienced teams support filings with MCA, SEBI, IBBI, Income Tax and GST departments, along with other compliance requirements.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-[#172b42] text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:py-24 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e3c797]">
            Management Team
          </p>

          <h1 className="mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Meet The Founder
          </h1>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="border-y border-slate-200 bg-[#f7f6f2]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="mx-auto h-full w-full max-w-md">
              <div className="lg:sticky lg:top-24">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
                <Image
                  src="/images/founderNMs-2.jpeg"
                  alt="Founder of IBC Banking Financial Solutions"
                  fill
                  unoptimized
                  preload
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 448px"
                  className="object-cover object-center"
                />
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a47b40]">
                Founder
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#172b42] sm:text-4xl">
                CA Naresh Kumar Munjal
              </h2>

              <div className="mt-6 h-px w-20 bg-[#c8a66b]" />

              <div className="mt-6">
                <p className="text-base leading-8 text-slate-600">
                  CA Naresh Kumar Munjal, Chartered Accountant, Company Secretary and registered as Insolvency Professional with IBBI. He brings 45 years of experience in financial management including as CFO/Director Finance & Company Secretary of reputed listed companies and as Insolvency Professional for last over 9 years appointed as IRP/ RP of ten companies by leading banks including SBI, PNB, Bank of India ICICI Bank, Yes Bank, Indusind Bank and NBFCs
                </p>

                <ul className="mt-6 list-disc space-y-5 pl-5 text-base leading-8 text-slate-600 marker:text-[#a47b40]">
                  <li>
                    <span className="font-semibold text-[#172b42]">
                      Leadership at Punjab Communications Ltd. (PUNCOM):
                    </span>{" "}
                    Served PUNCOM for 11 years until 1995 as Head of Finance,
                    General Manager, Director (Finance) and Company Secretary.
                    During his tenure, he steered the company&apos;s growth
                    from ₹72 lakh in 1984 to ₹170 crore in 1995.
                  </li>

                  <li>
                    <span className="font-semibold text-[#172b42]">
                      Successful IPO and capital mobilisation:
                    </span>{" "}
                    Played an instrumental role in raising ₹105 crore through
                    PUNCOM&apos;s IPO in October 1994. The issue was
                    oversubscribed 35 times at a premium of ₹240, following
                    the issue of 15 bonus shares to Punjab Government Infotech.
                    Mr Munjal believes that had PUNCOM been privatised from
                    1995 onwards, it could have become India&apos;s leading
                    telecom company.
                  </li>

                  <li>
                    <span className="font-semibold text-[#172b42]">
                      Establishment of the online OTC Stock Exchange:
                    </span>{" "}
                    Resigned from PUNCOM in 1995 to broaden his professional
                    career by setting up the Online OTC Stock Exchange of
                    India.
                  </li>

                  <li>
                    <span className="font-semibold text-[#172b42]">
                      Corporate finance leadership:
                    </span>{" "}
                    Served Delhi and Chandigarh Tricity-based companies across
                    the telecommunications, automotive, construction and
                    real-estate sectors as Director (Finance) and Chief
                    Financial Officer (CFO) for approximately 20 years, until
                    2015.
                  </li>

                  <li>
                    <span className="font-semibold text-[#172b42]">
                      Government of India bond fundraising:
                    </span>{" "}
                    During 2016–17, served as Senior Consultant on an
                    assignment to raise ₹100 crore through Government of India
                    bonds listed on the NSE for the Inland Waterways Authority
                    of India, under the Ministry of Shipping, Government of
                    India, in Noida.
                  </li>

                  <li>
                    <span className="font-semibold text-[#172b42]">
                      Insolvency Professional:
                    </span>{" "}
                    Entered the insolvency profession in July 2017 after
                    passing the Limited Insolvency Examination and registering
                    as an Insolvency Professional with the Insolvency and
                    Bankruptcy Board of India (IBBI).
                  </li>

                  <li>
                    <span className="font-semibold text-[#172b42]">
                      Banking sector empanelment:
                    </span>{" "}
                    Is empanelled with leading banks as an Insolvency
                    Professional for insolvency-related assignments.
                  </li>

                  <li>
                    <span className="font-semibold text-[#172b42]">
                      Insolvency resolution assignments:
                    </span>{" "}
                    Since 2017, has served as Interim Resolution Professional
                    (IRP) and Resolution Professional (RP) in more than nine
                    companies following appointments by the NCLT through the
                    insolvency process. These assignments involved leading
                    banks, including SBI, PNB, ICICI Bank, Bank of India,
                    Punjab &amp; Sind Bank, Yes Bank and IndusInd Bank, as well
                    as NBFCs. The cases covered the hotel, real-estate,
                    agro-procurement, food-processing, gems and jewellery,
                    cables and automotive-fastener industries.
                  </li>
                </ul>
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#172b42] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#263f59]"
              >
                Connect With Us
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Network */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b40]">
            Our Team
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#172b42] sm:text-4xl">
            A network of experienced professionals
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            IBC Banking Financial Solutions is supported by a network of highly
            qualified and experienced professionals. Depending on the nature
            of a requirement, relevant expertise is identified to find a
            solution.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {professionalNetwork.map((professional) => {
            const Icon = professional.icon;

            return (
              <article
                key={professional.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8a66b] hover:shadow-lg hover:shadow-slate-200/50 sm:p-8"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3eee4] text-[#8d6935] transition-colors group-hover:bg-[#172b42] group-hover:text-white">
                  <Icon size={26} strokeWidth={1.6} />
                </span>

                <h3 className="mt-6 text-xl font-semibold leading-snug text-[#172b42]">
                  {professional.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {professional.description}
                </p>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-slate-500">
          The involvement of individual professionals depends on the
          requirement, their availability, applicable professional
          responsibilities and the relevant engagement arrangements.
        </p>
      </section>
    </main>
  );
}
