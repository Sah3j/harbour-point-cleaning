import { NextResponse } from "next/server";

// Sends quote requests by email through Resend (https://resend.com).
// Set in Vercel → Project → Settings → Environment Variables:
//   RESEND_API_KEY   your Resend API key
//   QUOTE_TO_EMAIL   inbox that receives quote requests
//   QUOTE_FROM_EMAIL optional, a sender on a domain verified in Resend
//                    (defaults to Resend's test sender, which only delivers to your own Resend account email)

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot field: pretend success for bots.
  if (clean(body.company, 200)) return NextResponse.json({ ok: true });

  const quote = {
    name: clean(body.name, 100),
    email: clean(body.email, 200),
    phone: clean(body.phone, 30),
    service: clean(body.service, 100),
    message: clean(body.message, 2000),
  };

  if (!quote.name || !quote.service || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quote.email)) {
    return NextResponse.json({ error: "Please enter your name, a valid email and a service." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[quote] Email not configured. Received:", quote);
      return NextResponse.json({ ok: true });
    }
    console.error("[quote] RESEND_API_KEY / QUOTE_TO_EMAIL not set");
    return NextResponse.json({ error: "Our quote form is temporarily unavailable." }, { status: 503 });
  }

  const rows = Object.entries(quote)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><b>${k}</b></td><td>${escapeHtml(v || "-")}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM_EMAIL ?? "Harbour Point Website <onboarding@resend.dev>",
      to: [to],
      reply_to: quote.email,
      subject: `New quote request: ${quote.service} (${quote.name})`,
      html: `<h2>New quote request</h2><table>${rows}</table>`,
    }),
  });

  if (!res.ok) {
    console.error("[quote] Resend error", res.status, await res.text());
    return NextResponse.json({ error: "We couldn't send your request." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
