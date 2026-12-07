"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { primaryPhone } from "@/lib/site";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/#why-us", label: "Why Us" },
  { href: "/#process", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/logo-mark.png" alt="" width={1220} height={405} priority className="h-10 w-auto" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-extrabold tracking-wide text-navy-900">
              HARBOUR POINT
            </span>
            <span className="block text-[0.65rem] font-semibold tracking-[0.25em] text-brand-600">
              CLEANING SERVICES
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition hover:text-brand-600"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            Free Quote
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={primaryPhone.href}
            className="rounded-full p-2 text-navy-900 hover:bg-slate-100"
            aria-label={`Call ${primaryPhone.display}`}
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            type="button"
            className="rounded-full p-2 text-navy-900 hover:bg-slate-100"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-slate-200 bg-white px-4 pb-6 pt-2 md:hidden" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-slate-100 py-3 font-medium text-slate-800"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-brand-600 py-3 text-center font-semibold text-white"
          >
            Get a Free Quote
          </Link>
        </nav>
      )}
    </header>
  );
}
