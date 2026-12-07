import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-extrabold tracking-wide text-white">HARBOUR POINT</p>
          <p className="text-xs font-semibold tracking-[0.25em] text-brand-300">CLEANING SERVICES</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Professional commercial and residential cleaning across {site.serviceArea}.
          </p>
          <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-slate-400">{site.tagline.toUpperCase()}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
          <ul className="mt-4 grid gap-3 text-sm">
            {site.phones.map((p) => (
              <li key={p.href} className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
                <a href={p.href} className="hover:text-white">{p.display}</a>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
              <a href={`mailto:${site.email}`} className="break-all hover:text-white">{site.email}</a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
              Serving {site.serviceArea}
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
              {site.hours}
            </li>
          </ul>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-500"
          >
            Request a Free Quote
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-slate-400 sm:px-6">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
