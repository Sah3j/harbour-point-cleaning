// Generates print-ready marketing PDFs from the same data the website uses.
// Run with: npm run marketing
// Output: marketing/out/*.pdf (home/office printing) and *-print-shop.pdf (with 0.125" bleed)
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";
import QRCode from "qrcode";
import { primaryPhone, site } from "../src/lib/site.ts";
import { services, getService } from "../src/lib/services.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "out");
const pub = pathToFileURL(join(here, "..", "public")).href;
const CHROME = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const NAVY = "#0d2a4f";
const BRAND = "#1565c0";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const ICONS = {
  briefcase: L.Briefcase, building: L.Building2, dumbbell: L.Dumbbell, hardhat: L.HardHat, home: L.House,
  key: L.KeyRound, party: L.PartyPopper, school: L.School, truck: L.Truck,
};
const icon = (Comp, size = 16, color = BRAND) =>
  renderToStaticMarkup(createElement(typeof Comp === "string" ? ICONS[Comp] : Comp, { size, color, strokeWidth: 2 }));

const website = site.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const qr = await QRCode.toString(site.url, { type: "svg", margin: 0, color: { dark: NAVY, light: "#ffffff" } });

const pillars = [
  [L.ShieldCheck, "Professionalism", "Trained, respectful cleaners who show up on time and treat your space like their own."],
  [L.Sparkles, "Precision", "Detailed checklists for every job, so nothing gets missed."],
  [L.BadgeCheck, "Trust", "Clear pricing, consistent crews and open communication. If it isn't right, we make it right."],
];
const extras = [
  "Free, no-obligation quotes",
  "One-time or recurring service",
  "Early, evening & weekend availability",
  "Eco-friendly products on request",
  "Fully equipped crews",
];
const steps = [
  ["Request a quote", "Call, email or scan the QR code and tell us about your space."],
  ["Pick a time", "We confirm a price and book around your schedule."],
  ["Enjoy the clean", "Our team arrives prepared and leaves it spotless."],
];
const contactRows = (light) => {
  const c = light ? "#8cc3f2" : BRAND;
  return [
    ...site.phones.map((p) => [L.Phone, p.display]),
    [L.Mail, site.email],
    [L.Globe, website],
    [L.MapPin, `Serving ${site.serviceArea}`],
    [L.Clock, site.hours],
  ]
    .map(([I, t]) => `<li>${icon(I, 14, c)}<span>${esc(t)}</span></li>`)
    .join("");
};

const baseCss = (w, h, b) => `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@700;800&display=block');
@page { size: calc(${w} + 2 * ${b}) calc(${h} + 2 * ${b}); margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: Inter, sans-serif; color: #1e293b; font-size: 8.5pt; line-height: 1.45; background: #fff; }
.page { width: calc(${w} + 2 * ${b}); height: calc(${h} + 2 * ${b}); position: relative; overflow: hidden; break-after: page; }
h1, h2, h3, h4, .display { font-family: Montserrat, sans-serif; color: ${NAVY}; line-height: 1.15; }
.eyebrow { font-size: 7pt; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: ${BRAND}; }
ul { list-style: none; }
svg { flex-shrink: 0; }
.contact li { display: flex; gap: 9px; align-items: flex-start; margin-bottom: 12px; }
.contact li svg { margin-top: 1px; }
`;

// ---------- Tri-fold brochure (US Letter landscape, 2 sides) ----------
function brochure(b) {
  const commercial = ["office-cleaning", "multi-tenant-cleaning", "school-campus-cleaning", "fitness-center-gym-cleaning", "post-event-cleaning"].map(getService);
  const residential = ["general-housekeeping", "move-out-cleaning", "airbnb-cleaning", "post-construction-cleaning"].map(getService);
  const svc = (s) => `<div class="svc"><span class="ic">${icon(s.icon, 18)}</span><div><h4>${esc(s.title)}</h4><p>${esc(s.summary)}</p></div></div>`;
  // Panel widths: the fold-in flap is 1/16" narrower so it tucks in cleanly.
  const P = (w, edge) => `width: calc(${w}${edge ? ` + ${b}` : ""});`;
  const pad = `calc(0.4in + ${b})`;

  return `<!doctype html><html><head><meta charset="utf-8"><title>Harbour Point Brochure</title><style>
${baseCss("11in", "8.5in", b)}
body { font-size: 9.5pt; }
.page { display: flex; }
.fill { flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; padding: 6px 0; }
.panel { height: 100%; padding: ${pad} 0.35in; position: relative; display: flex; flex-direction: column; }
.panel.l { padding-left: ${pad}; } .panel.r { padding-right: ${pad}; }
.flap { background: #eef6fd; }
.pillar { display: flex; gap: 12px; }
.pillar .badge { width: 38px; height: 38px; border-radius: 8px; background: ${NAVY}; display: grid; place-items: center; flex-shrink: 0; }
.pillar h3 { font-size: 12.5pt; } .pillar p { margin-top: 2px; color: #475569; }
.checks li { display: flex; gap: 8px; margin-bottom: 8px; font-weight: 500; }
.back { background: ${NAVY}; color: #dbe7f5; }
.back h2 { color: #fff; }
.qrbox { background: #fff; border-radius: 10px; padding: 12px; width: 1.5in; }
.qrbox svg { width: 100%; height: auto; display: block; }
.panel.r.cover { padding-left: 0; padding-right: 0; padding-bottom: 0; }
.cover .logo { flex: 1; display: flex; align-items: center; padding: 0 0.3in; }
.cover .logo img { width: 100%; display: block; }
.cover .hero { background: linear-gradient(160deg, ${NAVY}, ${BRAND}); color: #fff; padding: 0.4in 0.4in ${pad}; }
.cover .hero h1 { color: #fff; font-size: 24pt; font-weight: 800; }
.cover .hero p { margin-top: 10px; font-size: 10.5pt; color: #d9ebfb; }
.pill { display: inline-block; margin-top: 16px; background: #fff; color: ${NAVY}; font-weight: 700; border-radius: 99px; padding: 7px 14px; font-size: 9pt; }
.svc { display: flex; gap: 12px; }
.svc .ic { width: 36px; height: 36px; border-radius: 7px; background: #eef6fd; display: grid; place-items: center; flex-shrink: 0; }
.svc h4 { font-size: 11pt; } .svc p { color: #475569; margin-top: 2px; }
h2.big { font-size: 17pt; font-weight: 800; margin-top: 4px; }
.divider { border-left: 1px solid #e2e8f0; }
.cta { background: ${NAVY}; color: #dbe7f5; }
.cta h2 { color: #fff; }
.step { display: flex; gap: 12px; }
.step .n { font-family: Montserrat; font-weight: 800; font-size: 17pt; color: #8cc3f2; width: 30px; }
.step h4 { color: #fff; font-size: 11.5pt; } .step p { margin-top: 2px; }
.quote { background: #fff; color: #1e293b; border-radius: 12px; padding: 14px; }
.quote .phone { font-family: Montserrat; font-weight: 800; font-size: 17pt; color: ${NAVY}; }
</style></head><body>

<!-- OUTSIDE: [fold-in flap | back | front cover] -->
<section class="page">
  <div class="panel l flap" style="${P("3.625in", true)}">
    <p class="eyebrow">Why Harbour Point</p>
    <h2 class="big">Built on three promises</h2>
    <div class="fill">${pillars.map(([I, t, d]) => `<div class="pillar"><span class="badge">${icon(I, 16, "#fff")}</span><div><h3>${t}</h3><p>${esc(d)}</p></div></div>`).join("")}</div>
    <ul class="checks">${extras.map((e) => `<li>${icon(L.Check, 13)}${esc(e)}</li>`).join("")}</ul>
  </div>
  <div class="panel back" style="${P("3.6875in")}">
    <p class="eyebrow" style="color:#8cc3f2">Get in touch</p>
    <h2 class="big">Book your free quote</h2>
    <p style="margin-top:10px; font-size:10pt">Tell us about your space and we'll get back to you within one business day.</p>
    <div class="fill"><ul class="contact" style="font-size:10pt">${contactRows(true)}</ul></div>
    <div style=" display:flex; gap:14px; align-items:center">
      <div class="qrbox">${qr}</div>
      <p style="font-size:8pt">Scan to request a quote online.</p>
    </div>
  </div>
  <div class="panel r cover" style="${P("3.6875in", true)}">
    <div class="logo"><img src="${pub}/logo-full.png" alt=""></div>
    <div class="hero">
      <p class="eyebrow" style="color:#8cc3f2">Commercial &amp; Residential</p>
      <h1 style="margin-top:6px">A cleaner space, done right.</h1>
      <p>Offices, gyms, schools, move-outs, Airbnb turnovers and more across ${esc(site.serviceArea)}.</p>
      <span class="pill">Free quotes · ${esc(primaryPhone.display)}</span>
    </div>
  </div>
</section>

<!-- INSIDE: [left | middle | right (back of flap)] -->
<section class="page">
  <div class="panel l" style="${P("3.6875in", true)}">
    <p class="eyebrow">Our services</p>
    <h2 class="big">Commercial cleaning</h2>
    <div class="fill">${commercial.map(svc).join("")}</div>
  </div>
  <div class="panel divider" style="${P("3.6875in")}">
    <p class="eyebrow">Our services</p>
    <h2 class="big">Residential &amp; specialty</h2>
    <div class="fill">${residential.map(svc).join("")}</div>
    <p style=" color:#64748b; font-style:italic">Every job is customized. Tell us what you need and we'll build a checklist around it.</p>
  </div>
  <div class="panel r cta" style="${P("3.625in", true)}">
    <p class="eyebrow" style="color:#8cc3f2">How it works</p>
    <h2 class="big">Spotless in three steps</h2>
    <div class="fill">${steps.map(([t, d], i) => `<div class="step"><span class="n">0${i + 1}</span><div><h4>${t}</h4><p>${esc(d)}</p></div></div>`).join("")}</div>
    <div class="quote">
      <p class="eyebrow">Call for a free quote</p>
      <p class="phone">${site.phones.map((p) => esc(p.display)).join("<br>")}</p>
      <p style="margin-top:2px">${esc(site.email)}<br>${esc(website)}</p>
    </div>
  </div>
</section>
</body></html>`;
}

// ---------- One-page flyer (US Letter portrait) ----------
function flyer(b) {
  return `<!doctype html><html><head><meta charset="utf-8"><title>Harbour Point Flyer</title><style>
${baseCss("8.5in", "11in", b)}
body { font-size: 10pt; }
.page { display: flex; flex-direction: column; }
.top { padding: calc(0.35in + ${b}) calc(0.5in + ${b}) 0.15in; text-align: center; }
.top img { width: 4.1in; }
.hero { background: linear-gradient(135deg, ${NAVY}, ${BRAND}); color: #fff; text-align: center; padding: 0.3in calc(0.6in + ${b}); }
.hero h1 { color: #fff; font-size: 29pt; font-weight: 800; }
.hero p { margin-top: 6px; font-size: 11pt; color: #d9ebfb; }
.body { padding: 0.25in calc(0.5in + ${b}) 0.05in; flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 11px; margin-top: 10px; }
.card { border: 1px solid #dbe4ef; border-radius: 10px; padding: 14px 12px; min-height: 0.78in; display: flex; gap: 9px; align-items: center; }
.card .ic { width: 38px; height: 38px; flex-shrink: 0; border-radius: 8px; background: #eef6fd; display: grid; place-items: center; }
.card h4 { font-size: 10pt; }
.pillars { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.pillars h3 { font-size: 12.5pt; display: flex; gap: 6px; align-items: center; }
.pillars p { color: #475569; margin-top: 4px; font-size: 9.5pt; }
.foot { background: ${NAVY}; color: #dbe7f5; padding: 0.3in calc(0.5in + ${b}) calc(0.3in + ${b}); display: flex; gap: 0.35in; align-items: center; }
.foot .phone { font-family: Montserrat; font-weight: 800; font-size: 24pt; color: #fff; line-height: 1.1; }
.qrbox { background: #fff; border-radius: 10px; padding: 10px; width: 1.25in; flex-shrink: 0; }
.qrbox svg { width: 100%; height: auto; display: block; }
.chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 18px; background: #eef6fd; border-radius: 10px; padding: 12px; }
.chips li { display: flex; gap: 6px; align-items: center; font-weight: 600; color: ${NAVY}; font-size: 9.5pt; }
</style></head><body>
<section class="page">
  <div class="top"><img src="${pub}/logo-full.png" alt=""></div>
  <div class="hero">
    <h1>A cleaner space, done right.</h1>
    <p>Commercial &amp; residential cleaning across ${esc(site.serviceArea)}</p>
  </div>
  <div class="body">
    <div><p class="eyebrow">What we clean</p>
    <div class="grid">${services.map((s) => `<div class="card"><span class="ic">${icon(s.icon, 20)}</span><h4>${esc(s.title)}</h4></div>`).join("")}</div></div>
    <div class="pillars">${pillars.map(([I, t, d]) => `<div><h3>${icon(I, 16)}${t}</h3><p>${esc(d)}</p></div>`).join("")}</div>
    <ul class="chips">${extras.map((e) => `<li>${icon(L.Check, 12)}${esc(e)}</li>`).join("")}</ul>
  </div>
  <div class="foot">
    <div style="flex:1">
      <p class="eyebrow" style="color:#8cc3f2">Call or text for a free quote</p>
      <p class="phone">${site.phones.map((p) => esc(p.display)).join("<br>")}</p>
      <p style="margin-top:6px">${esc(site.email)} · ${esc(website)}</p>
      <p style="margin-top:2px; font-size:8pt; color:#9fb3cc">${esc(site.hours)}</p>
    </div>
    <div class="qrbox">${qr}</div>
  </div>
</section>
</body></html>`;
}

// ---------- Render ----------
mkdirSync(out, { recursive: true });
const jobs = [
  ["brochure-trifold", brochure],
  ["flyer", flyer],
];
for (const [name, make] of jobs) {
  for (const [suffix, bleed] of [["", "0in"], ["-print-shop", "0.125in"]]) {
    const html = join(out, `${name}${suffix}.html`);
    const pdf = join(out, `${name}${suffix}.pdf`);
    writeFileSync(html, make(bleed));
    execFileSync(CHROME, [
      "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files",
      "--virtual-time-budget=10000", `--print-to-pdf=${pdf}`, pathToFileURL(html).href,
    ], { stdio: "ignore" });
    console.log("✓", pdf);
  }
}
