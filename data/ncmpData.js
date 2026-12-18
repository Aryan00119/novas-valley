/**
 * Central structured content & configuration for Novas Valley, New Chandigarh.
 */

export const SITE_META = {
  shortName: "NCMP",
  name: "Novas Valley, New Chandigarh",
  locationTag: "New Chandigarh · Chandigarh Tricity",
  title:
    "Novas Valley, New Chandigarh | 50-Acre Adventure Park Partnership & Investment Opportunity",
  description:
    "A 50-acre adventure, sports and leisure destination in New Chandigarh (Chandigarh Tricity) with 21 partner-ready zones for operators, co-investors and brand sponsors.",
};

export const CONTACT_INFO = {
  name: "Raghav Ranjan Arora",
  role: "Promoter",
  phoneDisplay: "+91 8837530057",
  phoneHref: "tel:+918837530057",
  email: "novasvalley@gmail.com",
  emailHref: "mailto:novasvalley@gmail.com",
  location: "New Chandigarh · Chandigarh Tricity",
  whatsappHref:
    "https://wa.me/918837530057?text=Hi%20Raghav%2C%20I%27m%20interested%20in%20partnering%20with%20Novas%20Valley%2C%20New%20Chandigarh.",
};

export function buildWhatsappUrl(message) {
  const text =
    message ||
    "Hi Raghav, I'm interested in partnering with Novas Valley, New Chandigarh.";
  return `https://wa.me/918837530057?text=${encodeURIComponent(text)}`;
}

export const CATEGORY_COLORS = {
  Motorsport: "#C77A2E",
  Adventure: "#D9534F",
  Sports: "#3A86C8",
  Family: "#E0A82E",
  "Nature & Farm": "#4C9A3F",
  "Events & Food": "#8A4FB5",
  Programmes: "#3B4A66",
};

export const CATEGORIES = [
  "All",
  "Motorsport",
  "Adventure",
  "Sports",
  "Family",
  "Nature & Farm",
  "Events & Food",
  "Programmes",
];

export const STATS_STRIP = [
  { value: 50, suffix: "", label: "Acres master-planned" },
  { value: 21, suffix: "", label: "Partner-ready zones" },
  {
    value: 3,
    suffix: "",
    label: "Ways to partner (operate, co-invest, sponsor)",
  },
  {
    value: 2027,
    suffix: "",
    label: "First zones open, then phased roll-out",
  },
];

export const OPPORTUNITY_CARDS = [
  {
    id: "location",
    title: "Prime location",
    description:
      "50 acres in the Kurali–Mullanpur–Kharar belt, a short drive from Chandigarh and Panchkula.",
    icon: "pin",
  },
  {
    id: "approvals",
    title: "Approvals in place",
    description:
      "Land development is under way, with government approvals in place. Partners skip the two hardest parts of starting an attraction: finding land and getting permissions.",
    icon: "shield",
  },
  {
    id: "one-gate",
    title: "One gate, one ticket, many reasons to come",
    description:
      "Motorsport, adventure, sports, nature, events and family zones share parking, ticketing, food and marketing. Every partner benefits from footfall brought in by every other zone.",
    icon: "ticket",
  },
  {
    id: "low-cost",
    title: "Low entry cost",
    description:
      "Most zones need ₹5–50 lakh of partner investment, built with movable structures (containers, tents, modular equipment).",
    icon: "coins",
  },
  {
    id: "demand",
    title: "Demand all day, every day",
    description:
      "School trips and coaching on weekdays, families at weekends, corporate groups midweek, race nights and events after dark.",
    icon: "sun",
  },
];

export const PARTNER_MODELS = [
  {
    id: "Operator",
    badge: "Model 01",
    title: "Operator Partner",
    tagline: "Bring the equipment and run a zone.",
    bullets: [
      "You invest in your zone's setup and run it day to day.",
      "Pay the higher of a fixed monthly fee or 15–25% of gross revenue.",
      "Long licence period with a lock-in so your investment pays back.",
    ],
    bestFor:
      "Karting, paintball, ATV, glamping, ropes course and turf operators.",
    cta: "Apply as Operator",
  },
  {
    id: "Co-investor",
    badge: "Model 02",
    title: "Co-Investor",
    tagline: "Invest in a zone or in the whole destination.",
    bullets: [
      "Fund a zone we run, or the shared core (gate, parking, food court, events).",
      "Equity or profit-share in a zone-level or destination company.",
      "Share in revenue from tickets, parking, food and events across all zones.",
    ],
    bestFor: "Family offices, HNIs, hospitality and leisure groups.",
    cta: "Discuss Co-Investment",
  },
  {
    id: "Brand/Sponsor",
    badge: "Model 03",
    title: "Brand & Sponsor",
    tagline: "Put your brand where the crowds are.",
    bullets: [
      "Naming rights for a zone, track or event series.",
      "Product use and test-drive days for bike, auto, beverage and sportswear brands.",
      "Branded race nights, festivals and school leagues.",
    ],
    bestFor: "Two-wheeler and auto makers, energy drinks, sports brands, banks.",
    cta: "Explore Sponsorship",
  },
];

export const PROVIDED_TO_PARTNERS = [
  "Land with approvals in place",
  "Roads, power, water and drainage",
  "Main gate, combined ticketing and parking",
  "Security and first aid",
  "Central food court",
  "Destination-wide marketing and social media",
  "Weekday groups from TIDA Sports' school network",
  "Cross-selling to visitors of all 21 zones",
];

export const ZONES_DATA = [
  {
    id: 1,
    name: "Dirt bike track",
    flagship: true,
    category: "Motorsport",
    shortDesc:
      "400 m motocross loop, kids' loop, 12-bike rental fleet, floodlit Friday race nights.",
    land: "2 acres",
    investment: "₹50 lakh (fully planned)",
    idealPartner: "Co-investor, bike brands",
    earnsFrom: "Ride sessions ₹1,000, kids' academy, group bookings, race nights",
  },
  {
    id: 2,
    name: "ATV / quad-bike trail",
    category: "Motorsport",
    shortDesc:
      "Wooded dirt trail with mud and water sections, guided rides for adults and older kids.",
    land: "4 acres",
    investment: "₹25–40 lakh",
    idealPartner: "ATV operators, Polaris or CFMoto dealers",
    earnsFrom: "Guided rides ₹600–1,000 per 15 min, group packages",
  },
  {
    id: 3,
    name: "Electric go-karting",
    category: "Motorsport",
    shortDesc:
      "Outdoor electric karting circuit: quiet, low running cost, suited to families and corporates.",
    land: "3 acres",
    investment: "₹40–60 lakh",
    idealPartner: "Karting companies",
    earnsFrom: "Sessions ₹500–800, corporate leagues, birthdays",
  },
  {
    id: 4,
    name: "4x4 off-road course",
    category: "Motorsport",
    shortDesc:
      "Obstacle course with ramps, axle twisters, water crossing and log bridges for SUV owners.",
    land: "3 acres",
    investment: "₹15–25 lakh",
    idealPartner: "Off-road clubs, auto brands",
    earnsFrom: "Club day passes, driver training, brand test-drive events",
  },
  {
    id: 5,
    name: "Paintball and laser tag",
    category: "Adventure",
    shortDesc:
      "Themed battle zones with bunkers, towers and a covered laser-tag arena for all weather.",
    land: "2 acres",
    investment: "₹15–25 lakh",
    idealPartner: "Paintball arena operators",
    earnsFrom: "₹800–1,200 per player, corporate battles, birthdays",
  },
  {
    id: 6,
    name: "Sports turfs",
    category: "Sports",
    shortDesc:
      "Floodlit box-cricket, pickleball and 5-a-side football turfs for evening and weekend play.",
    land: "1.5 acres",
    investment: "₹30–50 lakh",
    idealPartner: "TIDA Sports, turf operators",
    earnsFrom: "Hourly bookings, leagues, coaching programmes",
  },
  {
    id: 7,
    name: "Archery and air-rifle range",
    category: "Adventure",
    shortDesc:
      "Safe, supervised ranges for beginners, schools and competitive shooters.",
    land: "0.5 acre",
    investment: "₹5–10 lakh",
    idealPartner: "Shooting and archery coaches",
    earnsFrom: "Per-round fees, coaching batches",
  },
  {
    id: 8,
    name: "Kids' adventure playground",
    category: "Family",
    shortDesc:
      "Climbing frames, sand and water play, mini obstacle course for ages 3–12.",
    land: "1 acre",
    investment: "₹20–30 lakh",
    idealPartner: "Play-equipment makers, preschool chains",
    earnsFrom: "Day passes, birthday parties, school visits",
  },
  {
    id: 9,
    name: "Farm and flower festival",
    category: "Nature & Farm",
    shortDesc:
      "Pick-your-own fruit and vegetables, seasonal flower fields and a maize maze festival.",
    land: "5 acres",
    investment: "₹5–15 lakh",
    idealPartner: "Organic farmers, horticulture partners",
    earnsFrom: "Entry, produce sales, seasonal festival tickets",
  },
  {
    id: 10,
    name: "Camping and glamping",
    category: "Nature & Farm",
    shortDesc:
      "Tented camp with glamping units, bonfire areas and stargazing nights.",
    land: "4 acres",
    investment: "₹20–40 lakh",
    idealPartner: "Glamping startups, school-trip organisers",
    earnsFrom: "Overnight stays, bonfire nights, school camps",
  },
  {
    id: 11,
    name: "Fishing and boating pond",
    category: "Nature & Farm",
    shortDesc:
      "Lined pond for pedal boats and catch-and-release fishing; also stores water for the site.",
    land: "2 acres",
    investment: "₹15–30 lakh",
    idealPartner: "Fisheries and boating operators",
    earnsFrom: "Pedal-boat rides, angling passes",
  },
  {
    id: 12,
    name: "Horse riding",
    category: "Nature & Farm",
    shortDesc:
      "Stable, sand arena and trail loop for children's pony rides and riding lessons.",
    land: "3 acres",
    investment: "₹20–30 lakh",
    idealPartner: "Riding clubs, ex-army equestrians",
    earnsFrom: "Pony rides, trail rides, riding-school memberships",
  },
  {
    id: 13,
    name: "Petting zoo",
    category: "Family",
    shortDesc:
      "Rabbits, goats, ducks and birds with feeding sessions. Needs animal welfare licences.",
    land: "1 acre",
    investment: "₹15–25 lakh",
    idealPartner: "Licensed animal farms",
    earnsFrom: "Entry, feeding experiences, school visits",
  },
  {
    id: 14,
    name: "Ropes course, zipline, climbing wall",
    category: "Adventure",
    shortDesc:
      "High and low ropes, a zipline across the site and an outdoor climbing wall.",
    land: "1 acre",
    investment: "₹30–50 lakh",
    idealPartner: "Adventure companies",
    earnsFrom: "Per-activity tickets, combo packs, corporate groups",
  },
  {
    id: 15,
    name: "Cycle pump track and MTB trail",
    category: "Adventure",
    shortDesc:
      "Dirt pump track and short mountain-bike loop for kids, teens and enthusiasts.",
    land: "1.5 acres",
    investment: "₹10–20 lakh",
    idealPartner: "Cycling clubs, bicycle brands",
    earnsFrom: "Hourly passes, bike rentals, races",
  },
  {
    id: 16,
    name: "Event and wedding lawn",
    category: "Events & Food",
    shortDesc:
      "Large landscaped lawn with stage and power for weddings, concerts and corporate events.",
    land: "5 acres",
    investment: "₹25–50 lakh",
    idealPartner: "Wedding planners, caterers, promoters",
    earnsFrom: "Venue hire, concerts, festivals, corporate events",
  },
  {
    id: 17,
    name: "Food truck park / dhaba village",
    category: "Events & Food",
    shortDesc:
      "Food trucks and dhaba stalls around a shared seating court, next to the event lawn.",
    land: "1.5 acres",
    investment: "₹10–20 lakh",
    idealPartner: "Local food brands",
    earnsFrom: "Vendor rent or revenue share",
  },
  {
    id: 18,
    name: "Drive-in cinema",
    category: "Events & Food",
    shortDesc:
      "Outdoor screen for weekend movie nights, sports screenings and brand events.",
    land: "2 acres",
    investment: "₹15–25 lakh",
    idealPartner: "Event companies, FM stations",
    earnsFrom: "Per-car tickets, sponsored screenings",
  },
  {
    id: 19,
    name: "Weekend flea and farmers' market",
    category: "Events & Food",
    shortDesc:
      "Weekend market in the parking area: crafts, local produce, vintage and street food.",
    land: "Parking area",
    investment: "₹3–5 lakh",
    idealPartner: "Market organisers, local makers",
    earnsFrom: "Stall fees",
  },
  {
    id: 20,
    name: "Corporate team-building",
    category: "Programmes",
    shortDesc:
      "Day programmes combining paintball, ropes, karting and food for corporate teams.",
    land: "Uses all zones",
    investment: "₹5–10 lakh",
    idealPartner: "Outbound-training companies",
    earnsFrom: "Per-head day packages",
  },
  {
    id: 21,
    name: "School trips and summer camps",
    category: "Programmes",
    shortDesc:
      "Weekday school trips and holiday camps that fill the site when walk-ins are low.",
    land: "Uses all zones",
    investment: "Minimal",
    idealPartner: "TIDA Sports school network",
    earnsFrom: "Per-student packages",
  },
];

export const FLAGSHIP_BUDGET = [
  { label: "Track build, water, fencing", amount: 13.5, color: "#C77A2E" },
  { label: "Bikes, gear, workshop", amount: 11.0, color: "#F28C28" },
  { label: "Buildings and facilities", amount: 7.5, color: "#12203D" },
  { label: "Rent during build + working capital", amount: 7.0, color: "#3A86C8" },
  { label: "Power, tech, medical, legal, contingency", amount: 6.0, color: "#4C9A3F" },
  { label: "Marketing", amount: 5.0, color: "#8A4FB5" },
];

export const ROADMAP_PHASES = [
  {
    phase: "Phase 1",
    timeline: "Months 0–6",
    subtitle: "Quick to build, brings weekend crowds",
    zones: [
      "Event and wedding lawn",
      "Food truck park",
      "Sports turfs",
      "Paintball and laser tag",
      "Dirt bike track",
      "Weekend market",
      "School trips",
    ],
  },
  {
    phase: "Phase 2",
    timeline: "Months 6–12",
    subtitle: "Adds the big adventure draws",
    zones: [
      "ATV trail",
      "Electric go-karting",
      "Ropes course and zipline",
      "Camping and glamping",
      "Pump track",
      "Archery range",
      "Kids' playground",
      "Drive-in cinema",
    ],
  },
  {
    phase: "Phase 3",
    timeline: "Months 12–24",
    subtitle: "Completes the nature and family offer",
    zones: [
      "Horse riding",
      "Petting zoo",
      "Fishing and boating pond",
      "Farm and flower festival",
      "4x4 off-road course",
      "Corporate team-building",
    ],
  },
];

export const GETTING_STARTED_STEPS = [
  {
    step: 1,
    title: "Introductory call",
    description: "Tell us which zone or model interests you.",
  },
  {
    step: 2,
    title: "Site visit",
    description: "Walk the 50 acres and see the master plan on the ground.",
  },
  {
    step: 3,
    title: "Pick your zone and model",
    description:
      "Operator, co-investor or sponsor; we share the numbers for your zone.",
  },
  {
    step: 4,
    title: "Term sheet",
    description: "Licence period, revenue share or equity, timelines.",
  },
  {
    step: 5,
    title: "Build and launch",
    description: "We prepare the site and services; you set up and open.",
  },
];

export const BUDGET_OPTIONS = [
  "Under ₹10 lakh",
  "₹10–25 lakh",
  "₹25–50 lakh",
  "₹50 lakh–1 crore",
  "Above ₹1 crore",
];
