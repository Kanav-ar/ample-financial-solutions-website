import type { Metadata } from "next";
import { Mail, MessageSquare, ShieldCheck } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact IBC Banking Financial Solutions for enquiries about banking and finance, IBC and NCLT consultancy, capital markets, taxation and compliance.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "IBC Banking Financial Solutions",
    title: "Contact Us | IBC Banking Financial Solutions",
    description:
      "Get in touch with IBC Banking Financial Solutions or submit a short business enquiry.",
  },
};

const contactEmails = [
  {
    title: "General Enquiries",
    email: "ibcbankingfinancialsolutions@gmail.com",
    description: "For general questions and business enquiries.",
  },
  // {
  //   title: "Additional Contact Email",
  //   email: "", // Add the second email address here when it is available.
  //   description: "An additional contact address will be listed here.",
  // },
];

export default function ContactPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-[#172b42] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e3c797]">
            Contact IBC Banking Financial Solutions
          </p>

          <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Let&apos;s discuss your business requirements.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
            Contact us directly or submit a short enquiry. Share your name,
            phone number and the service you are looking for so the relevant
            team can follow up with you.
          </p>
        </div>
      </section>

      {/* Contact Details and Enquiry Form */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Email information */}
          <aside>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b40]">
              Get in Touch
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#172b42] sm:text-3xl">
              Contact Information
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              You can reach IBC Banking Financial Solutions through the email
              addresses below. For a callback, use the short enquiry form.
            </p>

            <div className="mt-8 space-y-4">
              {contactEmails.map((contact) => (
                <div
                  key={contact.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3eee4] text-[#8d6935]">
                    <Mail size={21} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-[#172b42]">
                      {contact.title}
                    </h3>

                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-1 inline-block break-all text-sm font-medium text-[#8d6935] transition-colors hover:text-[#172b42] hover:underline"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-slate-400">
                        Second email address will be added here.
                      </p>
                    )}

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {contact.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex gap-4 rounded-2xl bg-[#f7f6f2] p-5 sm:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#8d6935]">
                <ShieldCheck size={21} />
              </span>
              <div>
                <h3 className="font-semibold text-[#172b42]">
                  Enquiry and engagement
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Submitting an enquiry does not automatically create a
                  professional-client relationship. Any services remain
                  subject to confirmation of the provider, scope and engagement
                  terms.
                </p>
              </div>
            </div>
          </aside>

          {/* Compact Enquiry Form */}
          <div>
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b40]">
                Send an Enquiry
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#172b42] sm:text-3xl">
                Request a callback
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Fill in these three details and the relevant team can contact
                you by phone.
              </p>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
