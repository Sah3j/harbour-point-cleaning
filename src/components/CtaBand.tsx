import Link from "next/link";
import { primaryPhone } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="bg-gradient-to-r from-navy-900 to-brand-700">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a cleaner space?</h2>
          <p className="mt-2 text-brand-100">Get a free, no-obligation quote today.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="rounded-full bg-white px-6 py-3 font-semibold text-navy-900 hover:bg-brand-50">
            Request a Quote
          </Link>
          <a
            href={primaryPhone.href}
            className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Call {primaryPhone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
