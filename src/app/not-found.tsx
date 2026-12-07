import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-extrabold text-navy-900">Page not found</h1>
      <p className="mt-4 text-slate-600">That page doesn&apos;t exist, but the rest of the site is spotless.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-brand-600 px-6 py-3 font-semibold text-white">
        Back home
      </Link>
    </section>
  );
}
