import media from "./media.json";

export type Powertrain = "Petrol" | "Hybrid" | "Plug-in Hybrid" | "Electric";

export type Variant = { name: string; price?: string };
export type Spec = { label: string; value: string };
export type Swatch = { name: string; hex: string };

export type GalleryImage = { src: string; w: number; h: number; label: string | null };

export type CarModel = {
  slug: string;
  brand: "HAVAL" | "ORA" | "TANK";
  name: string;
  short: string;
  category: string;
  powertrain: Powertrain;
  tagline: string;
  intro: string;
  interiorIntro: string;
  badge?: string;
  highlights: string[];
  specs?: Spec[];
  variants: Variant[];
  colors?: Swatch[];
  interiorColors?: Swatch[];
  hero: string;
  heroW: number;
  heroH: number;
  card: string;
  exterior?: string | null;
  interior?: string | null;
  gallery: GalleryImage[];
};

type Media = Record<
  string,
  Pick<CarModel, "hero" | "heroW" | "heroH" | "card" | "exterior" | "interior" | "gallery">
>;
const m = media as Media;

/**
 * Model content. Prices marked "Call for price" are placeholders —
 * update them with the latest ex-factory prices.
 */
const base: Omit<CarModel, keyof Media[string]>[] = [
  {
    slug: "haval-h6-phev",
    brand: "HAVAL",
    name: "Haval H6 PHEV",
    short: "H6 PHEV",
    category: "Plug-in Hybrid SUV",
    powertrain: "Plug-in Hybrid",
    tagline: "The future is plugged in.",
    badge: "/images/brand/badge-h6-phev.webp",
    intro:
      "Electric when you want it, petrol when you need it. The H6 PHEV blends a long-range battery with an efficient petrol engine and Hi4 intelligent all-wheel drive, so the daily commute is quiet and electric while the long road north is never a worry.",
    interiorIntro:
      "A cabin designed for people who want more from every journey — a 14.6-inch infotainment screen, a fresh user interface, wireless charging and seats that stay comfortable for hours.",
    highlights: ["Up to 1000 km combined range", "Up to 100 km pure EV range", "Hi4 intelligent AWD", "Adaptive cruise control"],
    specs: [
      { label: "Combined range", value: "Up to 1000 km" },
      { label: "EV range", value: "Up to 100 km" },
      { label: "Power", value: "360 HP" },
      { label: "Torque", value: "760 Nm" },
      { label: "Drive modes", value: "Full EV / EV Priority / Intelligent Hybrid" },
      { label: "Assistance", value: "Adaptive cruise, automatic parking" },
      { label: "Connectivity", value: "4G remote-control app" },
    ],
    variants: [
      { name: "Haval H6 PHEV Hi4", price: "PKR 11,295,000" },
      { name: "Haval H6 PHEV FWD", price: "PKR 10,449,000" },
    ],
    colors: [
      { name: "Onyx Black", hex: "#0d0d0f" },
      { name: "Stealth Grey", hex: "#55585c" },
      { name: "Ivory White", hex: "#f2efe6" },
    ],
    interiorColors: [
      { name: "Nordic White", hex: "#f4f4f2" },
      { name: "Tan Brown", hex: "#b4651c" },
      { name: "All Black", hex: "#0a0a0a" },
      { name: "Burgundy", hex: "#7c0b1f" },
    ],
  },
  {
    slug: "haval-h6",
    brand: "HAVAL",
    name: "Haval H6",
    short: "H6 (1.5 / 2.0)",
    category: "SUV",
    powertrain: "Petrol",
    tagline: "A haven of comfort and connectivity.",
    intro:
      "Bold in design and uncompromising on safety. The Haval H6 brings intelligent adaptive cruise control, lane keep assist, traffic jam assist and auto parking assist together in a confident family SUV — available with 1.5T and 2.0T engines.",
    interiorIntro:
      "Soft-touch materials, a widescreen infotainment system and generous space front and back make the H6 an easy place to spend time.",
    highlights: ["1.5T and 2.0T engine options", "Intelligent adaptive cruise", "Lane keep & traffic jam assist", "Auto parking assist"],
    variants: [{ name: "Haval H6 1.5T", price: "Call for price" }, { name: "Haval H6 2.0T AWD", price: "Call for price" }],
  },
  {
    slug: "haval-h6-hev",
    brand: "HAVAL",
    name: "Haval H6 HEV",
    short: "H6 HEV",
    category: "Hybrid Electric SUV",
    powertrain: "Hybrid",
    tagline: "Self-charging hybrid. Effortless efficiency.",
    badge: "/images/brand/badge-h6-hev.webp",
    intro:
      "The H6 HEV pairs a petrol engine with an electric motor that recharges itself as you drive. No plugs and no range anxiety — just smooth, quiet performance and lower fuel bills.",
    interiorIntro:
      "A clean, modern cabin with a large touchscreen, wireless phone charging and supportive seats for every passenger.",
    highlights: ["Self-charging hybrid system", "Smooth electric take-off", "Excellent fuel economy", "Advanced driver assistance"],
    variants: [{ name: "Haval H6 HEV", price: "Call for price" }],
  },
  {
    slug: "haval-h6-gt",
    brand: "HAVAL",
    name: "Haval H6 GT",
    short: "H6 GT",
    category: "Sport SUV",
    powertrain: "Plug-in Hybrid",
    tagline: "Coupé attitude. SUV capability.",
    badge: "/images/brand/badge-h6-gt.webp",
    intro:
      "The H6 GT takes everything people love about the H6 and adds a sweeping coupé roofline, sporty detailing and a driver-focused cockpit. It turns heads standing still.",
    interiorIntro:
      "Sport-styled seats, a twin-screen layout and premium sound make the GT feel special every time you get in.",
    highlights: ["Sporty coupé-SUV design", "Driver-focused cockpit", "Premium sound system", "Advanced safety suite"],
    variants: [{ name: "Haval H6 GT", price: "Call for price" }],
  },
  {
    slug: "haval-jolion",
    brand: "HAVAL",
    name: "Haval Jolion",
    short: "Jolion",
    category: "Compact SUV",
    powertrain: "Petrol",
    tagline: "The ideal SUV.",
    intro:
      "Compact on the outside, roomy on the inside. The Jolion is made for city streets and weekend escapes alike, with sharp styling, a smart touchscreen and plenty of standard safety tech.",
    interiorIntro:
      "Warm tan upholstery, a floating touchscreen and clever storage make the Jolion feel premium for its class.",
    highlights: ["Smart touchscreen infotainment", "Spacious rear cabin", "City-friendly size", "Strong standard safety"],
    variants: [{ name: "Haval Jolion", price: "Call for price" }],
  },
  {
    slug: "ora-07",
    brand: "ORA",
    name: "ORA 07",
    short: "ORA 07",
    category: "Electric Sedan",
    powertrain: "Electric",
    tagline: "Electric, with a sense of style.",
    intro:
      "Retro-inspired curves meet a fully electric drivetrain. The ORA 07 is a sleek four-door that is as calm on the motorway as it is fun on a winding road — with zero tailpipe emissions.",
    interiorIntro:
      "A lounge-like cabin in rich leather tones with a wide digital display and premium sound.",
    highlights: ["100% electric", "Distinctive retro-modern design", "Lounge-style cabin", "Fast charging capable"],
    variants: [{ name: "ORA 07", price: "Call for price" }],
  },
  {
    slug: "ora-5",
    brand: "ORA",
    name: "ORA 5 EV",
    short: "ORA 5",
    category: "Electric SUV",
    powertrain: "Electric",
    tagline: "Small SUV. Big personality.",
    badge: "/images/brand/badge-ora-5.webp",
    intro:
      "The ORA 5 EV is a compact electric SUV with playful round headlamps and grown-up technology. It is easy to park, cheap to run and charming to look at.",
    interiorIntro:
      "A bright, practical interior with a clean digital cockpit and comfortable seating for five.",
    highlights: ["100% electric", "Compact SUV practicality", "Iconic round headlamps", "Low running costs"],
    variants: [{ name: "ORA 5 EV", price: "Call for price" }],
  },
  {
    slug: "tank-500-hev",
    brand: "TANK",
    name: "Tank 500 HEV",
    short: "Tank 500 HEV",
    category: "Luxury Large SUV",
    powertrain: "Hybrid",
    tagline: "Command every terrain.",
    intro:
      "Body-on-frame toughness meets first-class comfort. The Tank 500 HEV is a full-size, seven-seat luxury SUV with genuine off-road ability and a hybrid powertrain for effortless torque.",
    interiorIntro:
      "Quilted leather, a signature analogue clock, ambient lighting and second-row comfort that rivals a business lounge.",
    highlights: ["Seven-seat luxury cabin", "Body-on-frame off-road ability", "Hybrid powertrain", "Premium materials throughout"],
    variants: [{ name: "Tank 500 HEV", price: "Call for price" }],
  },
  {
    slug: "tank-500-phev",
    brand: "TANK",
    name: "Tank 500 PHEV",
    short: "Tank 500 PHEV",
    category: "Luxury Large SUV",
    powertrain: "Plug-in Hybrid",
    tagline: "Dominate every terrain.",
    intro:
      "All the capability of the Tank 500 with a plug-in hybrid system — silent electric driving around town and huge reserves of power when the road runs out.",
    interiorIntro:
      "Two-tone leather, a floating centre screen and rear-seat controls make every seat the best one.",
    highlights: ["Plug-in hybrid performance", "Electric-only city driving", "Serious off-road hardware", "Executive rear comfort"],
    variants: [{ name: "Tank 500 PHEV", price: "Call for price" }],
  },
];

export const models: CarModel[] = base.map((b) => ({ ...b, ...m[b.slug] }));

/** Lowest listed PKR price, e.g. "PKR 10,449,000", or undefined. */
export function fromPrice(m: CarModel) {
  const priced = m.variants.filter((v) => v.price?.startsWith("PKR"));
  if (!priced.length) return undefined;
  return priced.reduce((a, b) => (Number(a.price!.replace(/\D/g, "")) <= Number(b.price!.replace(/\D/g, "")) ? a : b)).price;
}

export const getModel = (slug: string) => models.find((x) => x.slug === slug);

export const powertrains: Powertrain[] = ["Petrol", "Hybrid", "Plug-in Hybrid", "Electric"];
