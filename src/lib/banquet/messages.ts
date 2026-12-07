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
  {
    id: "terms-conditions",
    title: "Terms & Conditions",
    wide: true,
    text: `━━━━━━━━━━━━━━━━━━━━
📜 *ETERNITY BANQUET – TERMS & CONDITIONS*
━━━━━━━━━━━━━━━━━━━━

*GENERAL RULES*

1. Time rule is strictly followed. Morning: 08:00 AM – 02:00 PM | Evening: 04:00 PM – 10:00 PM | Full Day: 08:00 AM – 08:00 PM.
2. Even one minute beyond the booked slot is charged as a full extra hour (hourly basis).
3. Extra hour charges apply whether the AC hall or the dining area is used.
4. No verbal communication is admissible for time, for any objection, or for any communication made earlier. Written or equivalent proof (such as a message or email) is required for any adjustment.
5. Any damage to the property will be charged to the customer.
6. Spitting inside the hall or anywhere in the premises is chargeable.
7. Cleaning charges apply for Haldi or similar events where colours are used and the hall or premises is stained or damaged.
8. No alcohol is allowed inside the hall or anywhere in the premises. It is a punishable offence and is chargeable up to ₹50,000.
9. Postponement or change of date is not chargeable if informed at least 1 month in advance.
10. Outside decorator and outside DJ must be informed in advance. Royalty: Decorator ₹2,000, DJ ₹1,000. The customer is responsible for any damage they cause.
11. The full balance payment must be made before the event starts.
12. The final guest count must be confirmed before the event. Minimum 100 pax is charged even if fewer guests attend.
13. Guests above the confirmed count are charged at the per-person rate of the chosen package.
14. Outside food, caterers and drinks are not allowed unless agreed in writing.
15. Fire crackers, fireworks, open flames and smoking are not allowed inside the hall.
16. No nails, tape or glue may be fixed on walls, curtains or ceiling without permission.
17. Music and sound must follow the legal time limits.
18. Eternity Banquet is not responsible for lost valuables, vehicles or belongings. Parking is at the owner's risk.
19. Management may stop any event that breaks these rules, with no refund.

💰 *PAYMENT SCHEDULE*
• At booking: ₹11,000 (booking amount)
• 15 days before: 50% of total
• 7 days before: 75% of total

❌ *CANCELLATION POLICY*
• 15 days or more: 50% of paid amount returned
• 7 to 14 days: 25% of paid amount returned
• Less than 7 days: NIL (no amount returned)`,
  },
];
