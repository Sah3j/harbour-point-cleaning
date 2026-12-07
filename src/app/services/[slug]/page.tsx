import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceIcon } from "@/components/ServiceIcon";
import { getService, services } from "@/lib/services";
import { primaryPhone } from "@/lib/site";

// Every service page is pre-rendered at build time; unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <Link href="/services" className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All services
          </Link>
          <div className="mt-6 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-600 text-white">
              <ServiceIcon name={service.icon} className="h-7 w-7" />
            </span>
            <h1 className="font-display text-3xl font-extrabold text-navy-900 sm:text-5xl">{service.title}</h1>
          </div>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">{service.intro}</p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900">What&apos;s included</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-slate-500">
              Every job is customized. Tell us what you need and we&apos;ll build a checklist around it.
            </p>

            <h2 className="mt-12 font-display text-2xl font-bold text-navy-900">Ideal for</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.idealFor.map((t) => (
                <li key={t} className="rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
                  {t}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold text-navy-900">Other services</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm font-semibold text-navy-900 transition hover:border-brand-300 hover:text-brand-700"
                  >
                    <ServiceIcon name={s.icon} className="h-5 w-5 text-brand-600" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-navy-900/5 sm:p-8">
              <h2 className="font-display text-xl font-bold text-navy-900">Get a free quote</h2>
              <p className="mt-1 text-sm text-slate-600">
                Free and no obligation. Or call{" "}
                <a href={primaryPhone.href} className="font-semibold text-brand-700">
                  {primaryPhone.display}
                </a>
                .
              </p>
              <div className="mt-6">
                <QuoteForm compact defaultService={service.title} />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
