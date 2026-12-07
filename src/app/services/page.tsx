import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { ServiceIcon } from "@/components/ServiceIcon";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Cleaning Services",
  description:
    "Office, gym, school, multi-tenant, post-construction, post-event, move-out, Airbnb and home cleaning services.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Services</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold text-navy-900 sm:text-5xl">What we clean</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Commercial and residential cleaning, one-time or recurring, tailored to your space.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex gap-5 rounded-2xl border border-slate-200 p-6 transition hover:border-brand-300 hover:shadow-lg hover:shadow-navy-900/5"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <ServiceIcon name={s.icon} className="h-7 w-7" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900">{s.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Details <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
