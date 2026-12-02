export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  tag: string;
}

export interface StoryMilestone {
  id: string;
  phase: string;
  title: string;
  description: string;
}

export interface FaqEntry {
  id: string;
  category: "Ordering" | "Shipping" | "Products" | "Wholesale" | "Store";
  question: string;
  answer: string;
}

export const ABOUT_STORY = {
  eyebrow: "Our Story",
  title: "Serving Sikkim's Riders from Majitar",
  lead: "RevEdge Sikkim started with a straightforward goal: give riders in Sikkim and neighbouring regions direct access to dependable helmets, riding gear, lighting, and performance parts without having to gamble on unverified online listings.",
  paragraphs: [
    "Mountain riding across Sikkim puts equipment through steep climbs, sudden rain, dense fog, and tight switchbacks. Whether you commute daily between Rangpo and Gangtok or pack for a multi-day Himalayan loop, gear fit and build quality matter.",
    "From our counter in Majitar (737136), we operate as both a retail storefront for individual riders and a wholesale partner for regional workshops and clubs, while shipping orders nationwide across India.",
  ],
};

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: "milestone-1",
    phase: "01 / Foundation",
    title: "Majitar Retail Counter",
    description:
      "Opened to serve riders across East Sikkim with in-person helmet sizing and touring gear.",
  },
  {
    id: "milestone-2",
    phase: "02 / Brand Lineup",
    title: "Curated Motorsports Brands",
    description:
      "Added Axor, Moto Genius, Maddog, Ngage, BMC Air Filter, Moto Torque, and Powerage.",
  },
  {
    id: "milestone-3",
    phase: "03 / Reach",
    title: "Wholesale & Pan-India Dispatch",
    description:
      "Expanded into wholesale supply and WhatsApp-coordinated shipping across India.",
  },
];

export const STORE_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "photo-1",
    tag: "SHOWROOM",
    title: "Main Storefront — Majitar",
    caption: "Store exterior & rider parking bay (Owner photo placeholder).",
  },
  {
    id: "photo-2",
    tag: "HELMETS",
    title: "Helmet & Visor Wall",
    caption: "Full-face, touring, and everyday helmets arranged by shell size.",
  },
  {
    id: "photo-3",
    tag: "APPAREL",
    title: "Jackets, Gloves & Protection",
    caption: "All-weather riding jackets, armour, and leather gauntlets.",
  },
  {
    id: "photo-4",
    tag: "WORKBENCH",
    title: "Lighting & Performance Counter",
    caption: "Auxiliary LED kits, air filters, and slip-on exhaust displays.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "team-1",
    name: "Founder / Store Owner",
    role: "Operations & Wholesale Lead",
    specialty: "Brand Sourcing & Wholesale Accounts",
    bio: "Oversees inventory curation, dealer relationships, and bulk orders for workshops and riding groups across Sikkim and North Bengal. (Placeholder profile — update with owner details.)",
  },
  {
    id: "team-2",
    name: "Gear & Fitment Specialist",
    role: "Riding Apparel & Helmet Advisor",
    specialty: "Helmet Sizing & Touring Protection",
    bio: "Helps riders dial in helmet shell fit, jacket armour placement, and weatherproof gear setups for high-altitude routes.",
  },
  {
    id: "team-3",
    name: "Parts & Dispatch Coordinator",
    role: "Performance Parts & WhatsApp Desk",
    specialty: "Compatibility Checks & Pan-India Shipping",
    bio: "Handles WhatsApp product enquiries, auxiliary light and exhaust fitment questions, and nationwide parcel dispatch.",
  },
];

export const FEATURED_BRANDS: string[] = [
  "Axor",
  "Moto Genius",
  "Maddog",
  "Ngage",
  "BMC Air Filter",
  "Moto Torque",
  "Powerage",
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: "faq-1",
    category: "Ordering",
    question: "How do I place an order on the RevEdge Sikkim website?",
    answer:
      "We do not run an online checkout or payment gateway on the website. Browse the catalogue, note the product you want, and click Enquire on WhatsApp. Our team confirms current stock, sizing, delivery charges, and payment details directly with you.",
  },
  {
    id: "faq-2",
    category: "Shipping",
    question: "Do you ship outside Sikkim?",
    answer:
      "Yes. Alongside walk-in retail in Majitar, we ship motorsports gear, helmets, and parts across India. Delivery timelines and shipping charges are confirmed on WhatsApp based on your PIN code.",
  },
  {
    id: "faq-3",
    category: "Products",
    question: "Are the prices shown on the website final?",
    answer:
      "Displayed prices are current retail reference prices in INR. Final confirmation of item availability, variant pricing, and any applicable shipping cost is provided when you message us on WhatsApp.",
  },
  {
    id: "faq-4",
    category: "Products",
    question: "What happens if an item is marked Enquire or Out of Stock?",
    answer:
      "Items marked Enquire are available to confirm for stock or backorder depending on size and motorcycle model. Items marked Out of Stock can be checked for restock ETA via WhatsApp.",
  },
  {
    id: "faq-5",
    category: "Wholesale",
    question: "Do you accept wholesale or riding club bulk orders?",
    answer:
      "Yes. RevEdge Sikkim operates as both a retail and wholesale motorsports store. Contact us on WhatsApp or visit the Majitar store with your quantity and brand requirements for wholesale terms.",
  },
  {
    id: "faq-6",
    category: "Store",
    question: "Can I visit the store in Majitar to try helmets and jackets?",
    answer:
      "Yes. Walk-in customers are welcome during our store hours in Majitar, Sikkim (737136). We recommend checking the weekly opening hours on the website or messaging ahead before travelling.",
  },
];
