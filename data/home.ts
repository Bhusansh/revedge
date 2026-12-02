export interface NavLink {
  label: string;
  href: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  priceInr: number;
  originalPriceInr?: number;
  availability: "Available" | "Enquire" | "Out of Stock";
  description: string;
  specs: string[];
  featured?: boolean;
  iconKey: "helmet" | "light" | "filter" | "exhaust" | "jacket" | "gloves" | "luggage";
}

export interface StoreSlide {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  details: string[];
  iconKey: "store" | "wholesale" | "guidance" | "shipping";
}

export interface StoreHourRow {
  day: string;
  dayIndex: number; // 0 = Sunday .. 6 = Saturday
  hours: string;
  openMinutes: number | null;
  closeMinutes: number | null;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  quote: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const CATALOGUE_PRODUCTS: ProductItem[] = [
  {
    id: "axor-apex-helmet",
    slug: "axor-apex-full-face-helmet",
    name: "Axor Apex Full-Face Helmet",
    brand: "Axor",
    category: "Helmets",
    priceInr: 4999,
    originalPriceInr: 5499,
    availability: "Available",
    description:
      "Dual-visor aerodynamic full-face helmet built for highway stability and mountain touring.",
    specs: ["ECE 22.06 / DOT / ISI", "Internal sun visor", "Pinlock-ready shield"],
    featured: true,
    iconKey: "helmet",
  },
  {
    id: "maddog-alpha-aux",
    slug: "maddog-alpha-auxiliary-led-kit",
    name: "Maddog Alpha Auxiliary LED Kit",
    brand: "Maddog",
    category: "Auxiliary Lights",
    priceInr: 7999,
    availability: "Available",
    description:
      "High-output waterproof auxiliary LED pods engineered for foggy mountain passes and night riding.",
    specs: ["IP68 waterproof", "4800 lumens pair", "Aluminum housing"],
    featured: true,
    iconKey: "light",
  },
  {
    id: "bmc-performance-filter",
    slug: "bmc-replacement-air-filter",
    name: "BMC Replacement Air Filter",
    brand: "BMC Air Filter",
    category: "Performance Parts",
    priceInr: 5499,
    availability: "Enquire",
    description:
      "Washable cotton-gauze performance air filter designed for improved throttle response and airflow.",
    specs: ["Reusable cotton gauze", "Direct OEM drop-in", "High-altitude friendly"],
    featured: true,
    iconKey: "filter",
  },
  {
    id: "powerage-exhaust",
    slug: "powerage-short-slip-on-exhaust",
    name: "Powerage Short Slip-On Exhaust",
    brand: "Powerage",
    category: "Performance Parts",
    priceInr: 8999,
    availability: "Available",
    description:
      "Brushed stainless slip-on exhaust offering weight reduction and a deep, clean exhaust note.",
    specs: ["304 stainless steel", "Removable dB killer", "Bolt-on fitment"],
    featured: true,
    iconKey: "exhaust",
  },
  {
    id: "moto-genius-touring-jacket",
    slug: "moto-genius-all-weather-jacket",
    name: "Moto Genius All-Weather Touring Jacket",
    brand: "Moto Genius",
    category: "Riding Jackets",
    priceInr: 6750,
    originalPriceInr: 7400,
    availability: "Available",
    description:
      "Abrasion-resistant touring jacket with Level-2 armour and thermal rain liner for Himalayan weather.",
    specs: ["CE Level 2 armour", "Detachable thermal liner", "600D Cordura shell"],
    iconKey: "jacket",
  },
  {
    id: "moto-torque-gauntlet-gloves",
    slug: "moto-torque-leather-riding-gloves",
    name: "Moto Torque Full-Gauntlet Gloves",
    brand: "Moto Torque",
    category: "Gloves",
    priceInr: 3299,
    availability: "Available",
    description:
      "Full-grain leather riding gloves featuring hard knuckle protection and palm sliders.",
    specs: ["Full-grain leather", "TPU knuckle shell", "Touchscreen fingertip"],
    iconKey: "gloves",
  },
  {
    id: "ngage-iridium-plug-kit",
    slug: "ngage-performance-ignition-kit",
    name: "Ngage Performance Air & Ignition Kit",
    brand: "Ngage",
    category: "Performance Parts",
    priceInr: 2499,
    availability: "Enquire",
    description:
      "High-efficiency intake and spark upgrade tailored for crisp cold starts at high elevation.",
    specs: ["Cold-start reliability", "Model-specific kits", "Easy maintenance"],
    iconKey: "filter",
  },
  {
    id: "maddog-scout-saddle-pack",
    slug: "maddog-touring-tail-bag-40l",
    name: "Maddog Waterproof Tail Pack 40L",
    brand: "Maddog",
    category: "Touring Accessories",
    priceInr: 4199,
    availability: "Out of Stock",
    description:
      "Roll-top waterproof luggage pack with quick-release straps for multi-day Sikkim and Ladakh loops.",
    specs: ["40L capacity", "Welded seams", "Universal mounting straps"],
    iconKey: "luggage",
  },
];

export const TOP_SELLING_PRODUCTS: ProductItem[] = CATALOGUE_PRODUCTS.filter(
  (item) => item.featured,
);

export const ABOUT_CONTENT = {
  heading: "Built for Riders in Sikkim and Across India",
  summary:
    "Based in Majitar, Sikkim, RevEdge is a dedicated motorsports retail and wholesale store supplying authentic helmets, riding protection, auxiliary lighting, and performance upgrades for mountain roads and long-distance touring.",
  quote:
    "Every ride through the Eastern Himalayas demands gear you can trust without second-guessing.",
  quoteAttribution: "RevEdge Sikkim — Majitar, 737136",
};

export const STORE_SLIDES: StoreSlide[] = [
  {
    id: "slide-1",
    title: "RevEdge Majitar Showroom",
    subtitle: "Retail and wholesale motorsports counter in Majitar, Sikkim 737136.",
    tag: "STOREFRONT",
  },
  {
    id: "slide-2",
    title: "Helmet & Riding Apparel Bay",
    subtitle: "Full-face helmets, riding jackets, gloves, and protective gear.",
    tag: "RIDING GEAR",
  },
  {
    id: "slide-3",
    title: "Lighting & Performance Rack",
    subtitle: "Auxiliary lights, air filters, exhausts, and touring accessories.",
    tag: "PERFORMANCE",
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "retail-sales",
    title: "Retail Storefront",
    description:
      "In-store browsing and direct counter purchases for helmets, riding gear, and motorcycle accessories in Majitar.",
    details: [
      "Try-on sizing for helmets, jackets, and gloves in store",
      "Transparent MRP / store pricing with direct counter support",
      "Immediate availability checks for popular touring gear",
    ],
    iconKey: "store",
  },
  {
    id: "wholesale-supply",
    title: "Wholesale Supply",
    description:
      "Bulk pricing and consistent stock support for workshops, riding clubs, and regional partner stores.",
    details: [
      "Retail and wholesale supply across Sikkim and neighbouring regions",
      "Bulk order coordination directly over WhatsApp",
      "Dedicated sourcing for recurring workshop consumables and gear",
    ],
    iconKey: "wholesale",
  },
  {
    id: "gear-guidance",
    title: "Product & Fitment Guidance",
    description:
      "Practical sizing and compatibility recommendations tailored for Himalayan terrain and daily commuting.",
    details: [
      "Bike-specific auxiliary light and exhaust compatibility checks",
      "Helmet shell sizing and riding armour fit advice",
      "Pre-ride gear checklists for high-altitude routes",
    ],
    iconKey: "guidance",
  },
  {
    id: "india-shipping",
    title: "Shipping Across India",
    description:
      "Reliable nationwide dispatch coordinated directly with the store via WhatsApp.",
    details: [
      "Pan-India parcel dispatch from Majitar, Sikkim",
      "Protective packaging for helmets, visors, and electronics",
      "Shipping charges and courier details shared before dispatch",
    ],
    iconKey: "shipping",
  },
];

export const WEEKLY_STORE_HOURS: StoreHourRow[] = [
  {
    day: "Monday",
    dayIndex: 1,
    hours: "10:00 AM - 08:00 PM",
    openMinutes: 10 * 60,
    closeMinutes: 20 * 60,
  },
  {
    day: "Tuesday",
    dayIndex: 2,
    hours: "10:00 AM - 08:00 PM",
    openMinutes: 10 * 60,
    closeMinutes: 20 * 60,
  },
  {
    day: "Wednesday",
    dayIndex: 3,
    hours: "10:00 AM - 08:00 PM",
    openMinutes: 10 * 60,
    closeMinutes: 20 * 60,
  },
  {
    day: "Thursday",
    dayIndex: 4,
    hours: "10:00 AM - 08:00 PM",
    openMinutes: 10 * 60,
    closeMinutes: 20 * 60,
  },
  {
    day: "Friday",
    dayIndex: 5,
    hours: "10:00 AM - 08:00 PM",
    openMinutes: 10 * 60,
    closeMinutes: 20 * 60,
  },
  {
    day: "Saturday",
    dayIndex: 6,
    hours: "10:00 AM - 08:00 PM",
    openMinutes: 10 * 60,
    closeMinutes: 20 * 60,
  },
  {
    day: "Sunday",
    dayIndex: 0,
    hours: "Closed",
    openMinutes: null,
    closeMinutes: null,
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: "review-1",
    author: "Tenzing Bhutia",
    location: "Gangtok, Sikkim",
    rating: 5,
    quote:
      "Picked up an Axor helmet and Maddog fog lights before heading toward Nathula. Solid stock and straightforward advice.",
  },
  {
    id: "review-2",
    author: "Rohan Chettri",
    location: "Rangpo, Sikkim",
    rating: 5,
    quote:
      "Quick WhatsApp response on sizing and availability. Genuine parts without having to wait weeks for metro shipping.",
  },
  {
    id: "review-3",
    author: "Siddharth Rai",
    location: "Siliguri, WB",
    rating: 5,
    quote:
      "Ordered a BMC air filter and touring accessories. Clean packaging, transparent pricing, and fast dispatch.",
  },
];

export const STORE_CONTACT = {
  brandName: "RevEdge Sikkim",
  address: "Majitar, Sikkim 737136, India",
  landmark: "Near Majitar Main Road (Exact pin pending owner confirmation)",
  instagramHandle: "@revedge_sikkim",
  instagramUrl: "https://instagram.com/revedge_sikkim",
  phoneDisplay: "+91 00000 00000 (Pending confirmation)",
  whatsappNumber: "910000000000",
  whatsappHref: "https://wa.me/910000000000",
  emailDisplay: "revedgesikkim@example.com (Placeholder)",
  mapQueryUrl: "https://maps.google.com/?q=Majitar,Sikkim+737136",
};
