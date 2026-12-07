"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/lib/services";
import { primaryPhone } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

export function QuoteForm({ defaultService = "", compact = false }: { defaultService?: string; compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center py-10 text-center" role="status">
        <CheckCircle2 className="h-12 w-12 text-brand-600" aria-hidden />
        <p className="mt-4 font-display text-xl font-bold text-navy-900">Thanks! We got your request.</p>
        <p className="mt-2 max-w-sm text-sm text-slate-600">
          We&apos;ll get back to you within one business day with a free quote.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      {/* Honeypot: hidden from people, often filled in by bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className={compact ? "grid gap-4" : "grid gap-4 sm:grid-cols-2"}>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Name
          <input name="name" required maxLength={100} autoComplete="name" className={field} placeholder="Jane Smith" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Phone
          <input name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} placeholder="(604) 555-0123" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} placeholder="you@example.com" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Service
        <select name="service" required defaultValue={defaultService} className={field}>
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other">Other / Not sure</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Details
        <textarea
          name="message"
          rows={compact ? 3 : 5}
          maxLength={2000}
          className={field}
          placeholder="Size of space, how often, preferred dates…"
        />
      </label>

      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {error} You can also call us at{" "}
          <a href={primaryPhone.href} className="font-semibold underline">
            {primaryPhone.display}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Get My Free Quote"}
      </button>
    </form>
  );
}
