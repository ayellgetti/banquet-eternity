import { messageTranslator, type MsgLang } from "./i18n";
import { CRM_ENQUIRY_SOURCES, CRM_EVENT_SLOTS, type CrmEventSlot } from "./common";

export const BANQUET_EVENT_TYPES = [
  "Wedding Ceremony & Reception",
  "Engagement Ceremony",
  "Sangeet",
  "Mehendi",
  "Haldi",
  "Birthday",
  "Anniversary",
  "Retirement Party",
  "Naming Ceremony",
  "Baby Shower",
  "Bridal Shower",
  "Kitty Party",
  "Karaoke Night",
  "Garba",
  "Dance Practice",
  "Preschool",
  "School Annual Day",
  "Corporate Event (Meeting, Conference, Gala)",
  "Corporate Gala",
  "Awards Dinner",
  "Seminar",
  "AGM",
  "Society Meeting",
  "Re-Development Meeting",
  "Charity Event",
  "Fundraiser Event",
  "Other",
] as const;

export type BanquetVenueOption = {
  /** Sent to the CRM and the WhatsApp message. */
  value: string;
  name: string;
  seated: number;
  maxGuests: number;
  airConditioned: boolean;
};

export const BANQUET_VENUES: readonly BanquetVenueOption[] = [
  {
    value: "Eternity Banquet Charkop (Capacity 250 Seat upto 400)",
    name: "Eternity Banquet Charkop",
    seated: 250,
    maxGuests: 400,
    airConditioned: true,
  },
  {
    value: "Eternity Banquet Borivali (Capacity 500 Seat upto 800)",
    name: "Eternity Banquet Borivali",
    seated: 500,
    maxGuests: 800,
    airConditioned: true,
  },
  {
    value: "Eternity Banquet Lawn (Capacity 500 Seat upto 2000)",
    name: "Eternity Banquet Lawn",
    seated: 500,
    maxGuests: 2000,
    airConditioned: false,
  },
];

/** Packages are priced for at least this many guests. */
export const MENU_MIN_GUESTS = 100;

export const BANQUET_BUDGETS = [
  "Under ₹1 lakh",
  "₹1–2 lakh",
  "₹2–5 lakh",
  "₹5–10 lakh",
  "₹10 lakh+",
] as const;

export type BanquetMenuOption = {
  /** Sent to the CRM and the WhatsApp message. */
  value: string;
  name: string;
  badge: string;
  price: string;
  items: readonly string[];
};

export const BANQUET_MENUS: readonly BanquetMenuOption[] = [
  {
    value: "Bronze — ₹700 per plate",
    name: "Bronze",
    badge: "🥉",
    price: "₹700",
    items: [
      "🥤1 Welcome drink",
      "🥟1 Starter",
      "🍛1 Main Course",
      "🫓Puri",
      "🍚Rice",
      "🥣Dal",
      "🍨Gulab Jamun",
    ],
  },
  {
    value: "Silver — ₹850 per plate",
    name: "Silver",
    badge: "🥈",
    price: "₹850",
    items: [
      "🥤1 Welcome drink",
      "🥟1 Starter",
      "🍛2 Main Course",
      "🫓Puri & Phulka",
      "🍚Rice",
      "🥣Dal",
      "🥨Farsan",
      "🍨Sweet/Ice Cream",
    ],
  },
  {
    value: "Gold — ₹1000 per plate",
    name: "Gold",
    badge: "🥇",
    price: "₹1000",
    items: [
      "🥤2 Welcome drinks",
      "🥟2 Starters",
      "🍛2 Main Course",
      "🫓2 Breads",
      "🍚Rice",
      "🥣Dal",
      "🥨Farsan",
      "🍨1 Sweet + 1 Ice Cream (or 2 Sweets / 2 Ice Creams)",
    ],
  },
];

export const BANQUET_DECORATIONS = ["Floral", "Stage + entrance", "Minimal", "Custom"] as const;

export const BANQUET_TIME_SLOTS = CRM_EVENT_SLOTS;
export const BANQUET_SOURCES = CRM_ENQUIRY_SOURCES;

export type PublicBanquetEnquiryInput = {
  kind?: "banquet";
  name: string;
  mobile: string;
  eventType: string;
  eventDate: string;
  timeSlot: CrmEventSlot;
  guestCount: number;
  source: string;
  venue?: string;
  budget?: string;
  menu?: string;
  decoration?: string;
  notes?: string;
};

export type PublicEnquiryInput = PublicBanquetEnquiryInput;

/** Plain WhatsApp enquiry summary: title, then one "Label: value" line per filled field. */
export function buildWhatsAppEnquiryMessage(
  fields: readonly (readonly [string, string])[],
  venue: string,
  mode: MsgLang = "en",
): string {
  const tr = messageTranslator(mode);
  const lines = fields
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${tr(label)}: ${tr(value.trim())}`);
  return [
    `*${tr("Event Enquiry — Eternity Banquet")}*`,
    lines.join("\n"),
    enquiryPackageIncludes(venue, mode),
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** Package inclusions, shared by the enquiry WhatsApp message and Ready Messages; the open lawn is not air-conditioned. */
export function enquiryPackageIncludes(venue: string, mode: MsgLang = "en"): string {
  const tr = messageTranslator(mode);
  const lawn = BANQUET_VENUES.find((option) => option.value === venue)?.airConditioned === false;
  const heading = `━━━━━━━━━━━━━━\n🎁 ${tr("Package Includes")}\n━━━━━━━━━━━━━━`;
  const included = [
    lawn
      ? "Lawn (Rent & Electricity Included)"
      : "AC Banquet Hall (Hall Rent & Electricity Included)",
    "Basic Stage Decoration, Lighting & Premium Sofa",
    "NO Mic, NO Music & Sound System",
    "Seating Arrangement",
    "2 Changing Rooms",
    "2 Complimentary Parking Spaces",
    "Dedicated Elevator Access",
    "Separate Dining Hall (100 Guests Capacity)",
  ];
  return [heading, ...included.map((line) => `✅ ${tr(line)}`)].join("\n");
}
