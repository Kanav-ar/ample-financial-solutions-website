import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ChartCandlestick,
  CheckLine,
  Landmark,
  Scale,
  UserRoundPen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore banking, SME exchange listing, IBC consultancy, taxation and compliance support areas offered through Ample Financial Solutions.",
};

// const areas = [
//   {
//     number: "01",
//     href: "/services/bank-finance",
//     title: "Banking",
//     description:
//       "Explore suitable credit facilities and loan options with relevant banking and corporate finance professionals. Financing terms and approvals remain subject to lender assessment.",
//     icon: Landmark,
//     action: "Explore this service",
//   },
//   {
//     number: "02",
//     href: "/services/capital-markets",
//     title: "Listing on SME Exchange",
//     description:
//       "Explore SME exchange listing and IPO-related requirements, including cost considerations and coordination with relevant merchant bankers.",
//     icon: TrendingUp,
//     action: "Explore this service",
//   },
//   {
//     number: "03",
//     href: "/services/ibc-nclt",
//     title: "IBC Consultancy",
//     description:
//       "Enquiries involving insolvency, restructuring and resolution-related matters, with relevant Insolvency Professionals and experienced specialists where appropriate.",
//     icon: Scale,
//     action: "Explore this service",
//   },
//   {
//     number: "04",
//     href: "/services/taxation",
//     title: "Taxation",
//     description:
//       "Explore direct and indirect taxation requirements with relevant CA firms and qualified tax professionals, depending on the nature of the enquiry.",
//     icon: Calculator,
//     action: "Explore this service",
//   },
//   {
//     number: "05",
//     href: "/contact",
//     title: "Compliance",
//     description:
//       "Enquire about company law and regulatory compliance requirements, including matters relating to SEBI, IBC and taxation.",
//     icon: CheckLine,
//     action: "Discuss your requirement",
//   },
// ];

const areas = [
  {
    title: "Virtual CFO",
    description:
      "We help in saving cost without sacrificing quality, avoid huge salary payout of full time CFO by assisting promoters & CEO both online and offline in overall financial management by deputing professional expert from our team at client's premises.",
    icon: UserRoundPen,
  },
  {
    title: "IBC Consultancy",
    description:
      "View / review application under sections 7/9/10 of IBC before admission into CIRP by NCLT, helping creditors in filing claims and their admission by RP, preparation of resolution plan by Resolution Applicant, negotiation with CoC for acceptance of resolution plan till stage successful as resolution applicant.",
    icon: Scale,
  },
  {
    title: "Banking",
    description:
      "Preparation of CMA data in consultation with client to arrange credit facilities and loans within schedule timelines. We facilitate in getting best / competitive rates duly supported by pre-approved review with bankers on our panel.",
    icon: Landmark,
  },
  {
    title: "IPO & Listing on SME Exchange",
    description:
      "Review eligibilty credentials of companies aiming to raise funds by listing on SME Exchange. Negotiation with merchant bankers on pricing of share eligible company and decide quantum/ size of IPO in consultation with client and merchant bankers.",
    icon: ChartCandlestick,
  },
  // {
  //   title: "Taxation",
  //   description: "Direct & Indirect by leading CA firms",
  //   icon: ClipboardPenLine,
  // },
  {
    title: "Compliance",
    description:
      "Ensuring and monitoring timely filing returns / reports / financial statements with MCA, Income tax, GST, Depts, SEBI, Stock Exchanges, IBBI, under Companies Act, IBC, and related laws / regulations for due compliance.",
    icon: CheckLine,
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-[#172b42] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          {/* <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e3c797]">
            What We Cover
          </p> */}

          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Our Services
          </h1>

          {/* <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
            Depending on the requirement, we will help identify an appropriate
            service area and the relevant professional support.
          </p> */}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
        {/* <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b40]">
            What We Cover
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#172b42] sm:text-4xl">
            Service areas
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Depending on the requirement, we will help identify an appropriate
            service area and the relevant professional support.
          </p>
        </div> */}

        <div className="grid gap-5 sm:grid-cols-2">
          {areas.map((area, index) => {
            const Icon = area.icon;

            return (
              <article
                key={area.title}
                className={`group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d6c19d] hover:shadow-lg hover:shadow-slate-900/5 sm:p-8 ${
                  index === areas.length - 1
                    ? "sm:col-span-2 sm:w-1/2 sm:justify-self-center"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3eee4] text-[#8d6935] transition-colors group-hover:bg-[#172b42] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                </div>

                <h2 className="mt-6 text-xl font-semibold tracking-tight text-[#172b42]">
                  {area.title}
                </h2>

                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                  {area.description}
                </p>
              </article>
            );
          })}
        </div> 

        <div className="mt-10 rounded-2xl border border-slate-200 bg-[#f7f6f2] p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-[#172b42]">
            How enquiries are handled
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Outcomes financial approvals and listing decisions are taken as per
            laws, regulations and guild lines of the authorities concerned.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#172b42] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#263f59]"
          >
            Make an Enquiry
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
