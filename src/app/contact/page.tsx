import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Free Quote",
  description: `Request a free cleaning quote from ${site.name}.`,
};

const details: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
  ...site.phones.map((p) => ({ icon: Phone, label: "Phone", value: p.display, href: p.href })),
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Service area", value: site.serviceArea },
  { icon: Clock, label: "Hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Contact</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold text-navy-900 sm:text-5xl">Get a free quote</h1>
          <p className="mt-4 text-lg text-slate-600">
            Tell us a little about your space and we&apos;ll get back to you within one business day.
          </p>
          <ul className="mt-10 grid gap-6">
            {details.map((d) => (
              <li key={d.value} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <d.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{d.label}</p>
                  {d.href ? (
                    <a href={d.href} className="break-all font-medium text-navy-900 hover:text-brand-700">
                      {d.value}
                    </a>
                  ) : (
                    <p className="font-medium text-navy-900">{d.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-navy-900/5 sm:p-10">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
