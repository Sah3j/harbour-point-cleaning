// Central business details. Update these before going live.
export const site = {
  name: "Harbour Point Cleaning Services",
  shortName: "Harbour Point",
  tagline: "Professionalism · Precision · Trust",
  description:
    "Commercial and residential cleaning: offices, gyms, schools, post-construction, move-outs, Airbnb turnovers and more. Request a free quote today.",
  // TODO: confirm service area and hours with the owner.
  serviceArea: "Greater Vancouver",
  // First number is the main one, used where only one fits (header, buttons).
  phones: [
    { display: "(778) 387-8065", href: "tel:+17783878065" },
    { display: "(236) 332-6367", href: "tel:+12363326367" },
  ],
  email: "harbourpointcleaningservices@outlook.com",
  hours: "Mon–Sat, 7am–7pm · Off-hours cleaning available",
  // Custom domain if set; otherwise the Vercel production URL (e.g. harbour-point-cleaning.vercel.app).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
};

// Shorthand for the main number.
export const primaryPhone = site.phones[0];
