export type IconName =
  | "dumbbell"
  | "home"
  | "truck"
  | "building"
  | "briefcase"
  | "hardhat"
  | "party"
  | "school"
  | "key";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  summary: string;
  intro: string;
  includes: string[];
  idealFor: string[];
};

export const services: Service[] = [
  {
    slug: "office-cleaning",
    title: "Office Cleaning",
    icon: "briefcase",
    summary: "Clean, healthy workspaces that make a strong first impression on staff and clients.",
    intro:
      "A clean office is a productive office. We work around your schedule, before opening, after hours or on weekends, so your team walks into a fresh workspace every day.",
    includes: [
      "Desks, workstations and high-touch surfaces wiped and disinfected",
      "Kitchens, break rooms and appliances cleaned",
      "Washrooms sanitized and restocked",
      "Floors vacuumed, swept and mopped",
      "Garbage and recycling removed",
      "Reception and meeting rooms tidied",
    ],
    idealFor: ["Corporate offices", "Medical & dental clinics", "Co-working spaces", "Small businesses"],
  },
  {
    slug: "general-housekeeping",
    title: "General Housekeeping",
    icon: "home",
    summary: "Reliable recurring home cleaning so you can spend your time on what matters.",
    intro:
      "Weekly, bi-weekly or monthly, our housekeeping visits keep your home consistently clean, done the same careful way every time.",
    includes: [
      "Dusting of surfaces, shelves and fixtures",
      "Kitchen counters, sinks and appliance exteriors",
      "Bathrooms scrubbed and sanitized",
      "Vacuuming and mopping throughout",
      "Beds made and linens changed on request",
      "Garbage emptied and general tidying",
    ],
    idealFor: ["Busy families", "Professionals", "Seniors", "Condos & townhomes"],
  },
  {
    slug: "move-out-cleaning",
    title: "Move-Out Cleaning",
    icon: "truck",
    summary: "Top-to-bottom cleaning to help you get your deposit back or hand over the keys with confidence.",
    intro:
      "Moving is stressful enough. We handle the deep clean so the space is ready for inspection, the next tenant or the new owners.",
    includes: [
      "Inside cabinets, drawers and closets",
      "Inside oven, fridge and dishwasher",
      "Baseboards, doors, frames and light switches",
      "Bathrooms deep-cleaned and descaled",
      "Interior windows and sills",
      "All floors vacuumed and washed",
    ],
    idealFor: ["Tenants", "Landlords", "Property managers", "Realtors & home sellers"],
  },
  {
    slug: "multi-tenant-cleaning",
    title: "Multi-Tenant Cleaning",
    icon: "building",
    summary: "Common-area care for apartment, condo and commercial buildings, on a schedule you can count on.",
    intro:
      "Lobbies, hallways and shared spaces shape how residents and tenants feel about a building. We keep them spotless with dependable recurring service.",
    includes: [
      "Lobbies, entrances and glass doors",
      "Hallways, stairwells and elevators",
      "Amenity rooms, gyms and lounges",
      "Mail rooms and garbage/recycling rooms",
      "Parkade and entrance sweeping",
      "Detailed reporting for property managers",
    ],
    idealFor: ["Strata councils", "Property management companies", "Apartment buildings", "Commercial plazas"],
  },
  {
    slug: "post-construction-cleaning",
    title: "Post-Construction Cleaning",
    icon: "hardhat",
    summary: "Dust, debris and residue removed so your new build or renovation is move-in ready.",
    intro:
      "Construction leaves behind fine dust that gets everywhere. Our crews take a finished project from job site to show-ready.",
    includes: [
      "Removal of construction dust from all surfaces",
      "Paint, sticker and adhesive residue removal",
      "Windows, frames and tracks detailed",
      "Fixtures, cabinets and millwork wiped inside and out",
      "Vents and light fixtures cleaned",
      "Floors vacuumed and washed (HEPA filtration)",
    ],
    idealFor: ["General contractors", "Home builders", "Renovation companies", "Homeowners after a reno"],
  },
  {
    slug: "post-event-cleaning",
    title: "Post-Event Cleaning",
    icon: "party",
    summary: "Fast, thorough clean-up after parties, corporate functions and community events.",
    intro:
      "Enjoy your event and leave the aftermath to us. We arrive on time and get your venue back to normal quickly.",
    includes: [
      "Garbage, recycling and decor removal",
      "Tables, chairs and surfaces cleaned",
      "Spill and stain treatment",
      "Washrooms sanitized",
      "Kitchen and catering areas cleaned",
      "Floors swept, vacuumed and mopped",
    ],
    idealFor: ["Event venues", "Corporate functions", "Weddings & private parties", "Community halls"],
  },
  {
    slug: "fitness-center-gym-cleaning",
    title: "Fitness Center & Gym Cleaning",
    icon: "dumbbell",
    summary: "Hygienic, fresh-smelling facilities that keep your members coming back.",
    intro:
      "Gyms see heavy traffic and lots of sweat. We focus on disinfecting equipment and high-touch areas to keep your facility safe and inviting.",
    includes: [
      "Equipment, mats and benches disinfected",
      "Locker rooms and showers deep-cleaned",
      "Mirrors and glass streak-free",
      "Rubber and specialty flooring cleaned",
      "Front desk and high-touch points sanitized",
      "Odour control and garbage removal",
    ],
    idealFor: ["Gyms & fitness clubs", "Yoga & pilates studios", "CrossFit boxes", "Building fitness rooms"],
  },
  {
    slug: "school-campus-cleaning",
    title: "School & Campus Cleaning",
    icon: "school",
    summary: "Safe, healthy learning environments for students, staff and visitors.",
    intro:
      "We understand the standards educational facilities must meet. Our team cleans classrooms, offices and common areas with care, outside of class hours.",
    includes: [
      "Classrooms, desks and whiteboards",
      "Washrooms sanitized and restocked",
      "Hallways, gyms and cafeterias",
      "Staff rooms and administrative offices",
      "High-touch disinfection (handles, rails, switches)",
      "Seasonal deep cleans during breaks",
    ],
    idealFor: ["Private & public schools", "Daycares", "Colleges & campuses", "Tutoring centres"],
  },
  {
    slug: "airbnb-cleaning",
    title: "Airbnb & Short-Term Rental Cleaning",
    icon: "key",
    summary: "Quick, hotel-quality turnovers between guests that help you earn five-star reviews.",
    intro:
      "Your reviews depend on cleanliness. We turn your rental over fast and consistently, so every guest arrives to a spotless space.",
    includes: [
      "Full clean between every guest",
      "Linen and towel change, beds made hotel-style",
      "Kitchen reset and dishes done",
      "Bathrooms sanitized and amenities restocked",
      "Damage and low-supply reporting",
      "Flexible same-day turnovers",
    ],
    idealFor: ["Airbnb & VRBO hosts", "Short-term rental managers", "Vacation homes", "Furnished rentals"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
