import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarCheck, Check, ClipboardList, Clock, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBand } from "@/components/CtaBand";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Professionalism",
    text: "Uniformed, trained and respectful cleaners who show up on time and treat your space like their own.",
  },
  {
    icon: Sparkles,
    title: "Precision",
    text: "Detailed checklists for every job, so nothing gets missed, from baseboards to light switches.",
  },
  {
    icon: BadgeCheck,
    title: "Trust",
    text: "Clear pricing, consistent crews and open communication. If something isn't right, we'll make it right.",
  },
];

const extras = [
  { icon: Clock, text: "Flexible scheduling: early mornings, evenings and weekends" },
  { icon: Leaf, text: "Eco-friendly products available on request" },
  { icon: CalendarCheck, text: "One-time, weekly, bi-weekly or monthly service" },
];

const steps = [
  { icon: ClipboardList, title: "Request a quote", text: "Tell us about your space and what you need. It takes less than a minute." },
  { icon: CalendarCheck, title: "Pick a time", text: "We'll confirm a price and book a time that works around your schedule." },
  { icon: Sparkles, title: "Enjoy the clean", text: "Our team arrives prepared and leaves your space spotless." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand-100/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden /> Commercial &amp; residential cleaning
            </p>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
              A cleaner space,
              <br />
              <span className="text-brand-600">done right.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              From offices and gyms to move-outs and Airbnb turnovers, Harbour Point delivers dependable, detail-focused
              cleaning across {site.serviceArea}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
              >
                Get a Free Quote <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-700"
              >
                View Services
              </Link>
            </div>
            <ul className="mt-10 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              {["Free, no-obligation quotes", "Fully equipped crews", "Satisfaction guaranteed", "Off-hours availability"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-brand-600" aria-hidden /> {t}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-navy-900/5 sm:p-8">
            <h2 className="font-display text-xl font-bold text-navy-900">Get your free quote</h2>
            <p className="mt-1 text-sm text-slate-600">We usually reply within one business day.</p>
            <div className="mt-6">
              <QuoteForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Our services</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Cleaning for every kind of space
            </h2>
            <p className="mt-4 text-slate-600">
              Whether it&apos;s a one-time deep clean or ongoing maintenance, we tailor every job to your space and
              schedule.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-navy-900/5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <ServiceIcon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Why Harbour Point</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Built on three promises
            </h2>
            <div className="mt-10 grid gap-8">
              {pillars.map((p) => (
                <div key={p.title} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                    <p.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">{p.title}</h3>
                    <p className="mt-1 text-slate-600">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-10">
            <Image src="/logo-full.png" alt={`${site.name} logo`} width={1450} height={695} className="mx-auto w-full max-w-md" />
            <ul className="mt-8 grid gap-4 border-t border-slate-100 pt-8">
              {extras.map((e) => (
                <li key={e.text} className="flex items-start gap-3 text-sm text-slate-700">
                  <e.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                  {e.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">How it works</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Spotless in three simple steps
            </h2>
          </div>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-slate-200 p-8">
                <span className="absolute right-6 top-6 font-display text-5xl font-extrabold text-brand-50">
                  0{i + 1}
                </span>
                <s.icon className="h-8 w-8 text-brand-600" aria-hidden />
                <h3 className="mt-5 font-display text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
