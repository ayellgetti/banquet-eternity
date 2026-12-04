import { enquiryPackageIncludes } from "./enquiry";

export type ReadyMessage = {
  id: string;
  title: string;
  text: string;
  /** Takes the full row on wider screens. */
  wide?: boolean;
};

/** Ready-to-send WhatsApp texts; ~text~ is WhatsApp strikethrough, so keep it as written. */
export const READY_MESSAGES: readonly ReadyMessage[] = [
  {
    id: "offer",
    title: "50% Off Offer",
    wide: true,
    text: `✨ ETERNITY BANQUET ✨
💖 Where Every Celebration Becomes a Lifetime Memory 💖

🎉 BIG SAVINGS ON YOUR DREAM EVENT! 🎉

🎊✨ FLAT 50% OFF – LIMITED PERIOD OFFER! ✨

🏛️ HALL RENT: ~₹45,000~ → ₹22,500
🎨 DECORATION: ~₹25,000~ → ₹12,500

💰 TOTAL SAVINGS: ₹35,000!

💍 PERFECT VENUE FOR EVERY OCCASION

❤️ Wedding Ceremony & Reception | Engagement | Sangeet & Mehendi | Haldi

🎂 Birthday | Anniversary | Retirement Party | Naming Ceremony | Baby Shower | Bridal Shower

🏢 Corporate Events | Society Meetings | Family Functions | Other Events

👥 MINIMUM BOOKING: 100 PAX REQUIRED

📞 CALL NOW: 9930413300 📍 Visit Our Banquet Today!

⏳ OFFER VALID TILL 31ST DECEMBER 2026!

Book early before your preferred date gets reserved!

🎉 CELEBRATE BIG, SAVE BIG! 🎉`,
  },
  {
    id: "package-includes",
    title: "Package Includes",
    text: enquiryPackageIncludes(""),
  },
  {
    id: "catering-packages",
    title: "Catering Packages",
    text: `🍽️ CATERING PACKAGES

🥉 BRONZE 🥤 1 Drink | 🥟 1 Starter | 🍛 1 Main Course | 🫓 Puri | 🍚 Rice | 🥣 Dal | 🍨 Gulab Jamun

🥈 SILVER 🥤 1 Drink | 🥟 1 Starter | 🍛 2 Main Courses | 🫓 Puri & Phulka | 🍚 Rice | 🥣 Dal | 🥨 Farsan | 🍨 Sweet / Ice Cream

🥇 GOLD 🥤 2 Drinks | 🥟 2 Starters | 🍛 2 Main Courses | 🫓 2 Breads | 🍚 Rice | 🥣 Dal | 🥨 Farsan | 🍨 1 Sweet + 1 Ice Cream (or 2 Sweets / 2 Ice Creams)

👥 MINIMUM BOOKING: 100 PAX REQUIRED

📞 CALL NOW: 9930413300 📍 Visit Our Banquet Today!`,
  },
  {
    id: "optional-extras",
    title: "Optional Decorations & Entertainment",
    text: `━━━━━━━━━━━━━━━━━━━━
🎉 Optional Decorations & Entertainment
━━━━━━━━━━━━━━━━━━━━

🌸 Theme Decoration – ₹15,000
🎧 DJ & Sound System – ₹6,000
🎤 Professional Anchor – ₹3,500
🎩 Magic Show – ₹3,500
❄️ Dry Ice Matka Entry (6 Pieces) – ₹3,600
🎆 Pyro Sparkles (10 Pieces) – ₹4,000
🫧 Smoke Bubble Entry – ₹3,000
🌫️ Smoke Machine Entry – ₹4,000`,
  },
];
