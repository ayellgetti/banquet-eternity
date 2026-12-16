import { enquiryPackageIncludes } from "./enquiry";
import type { MsgLang } from "./i18n";

const SEPARATOR = "\n\n━━━━━━━━━━━━━━\n\n";

/** English and Hindi texts of one message; "both" sends the English first, then the Hindi. */
const inLanguages =
  (en: string, hi: string) =>
  (mode: MsgLang): string =>
    mode === "en" ? en : mode === "hi" ? hi : `${en}${SEPARATOR}${hi}`;

export type ReadyMessage = {
  id: string;
  title: string;
  /** The message in English, Hindi or both (English first, then Hindi). */
  text: (mode: MsgLang) => string;
  /** Takes the full row on wider screens. */
  wide?: boolean;
};

/** Ready-to-send WhatsApp texts; ~text~ is WhatsApp strikethrough, so keep it as written. */
export const READY_MESSAGES: readonly ReadyMessage[] = [
  {
    id: "offer",
    title: "50% Off Offer",
    wide: true,
    text: inLanguages(
      `✨ ETERNITY BANQUET ✨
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
      `✨ इटरनिटी बैंक्वेट ✨
💖 जहाँ हर उत्सव बनता है जीवन भर की याद 💖

🎉 आपके सपनों के कार्यक्रम पर बड़ी बचत! 🎉

🎊✨ फ्लैट 50% छूट – सीमित अवधि का ऑफर! ✨

🏛️ हॉल किराया: ~₹45,000~ → ₹22,500
🎨 सजावट: ~₹25,000~ → ₹12,500

💰 कुल बचत: ₹35,000!

💍 हर अवसर के लिए बिल्कुल सही जगह

❤️ शादी समारोह और रिसेप्शन | सगाई | संगीत और मेहंदी | हल्दी

🎂 जन्मदिन | सालगिरह | रिटायरमेंट पार्टी | नामकरण संस्कार | बेबी शॉवर | ब्राइडल शॉवर

🏢 कॉर्पोरेट कार्यक्रम | सोसायटी मीटिंग | पारिवारिक कार्यक्रम | अन्य कार्यक्रम

👥 कम से कम बुकिंग: 100 मेहमान ज़रूरी

📞 अभी कॉल करें: 9930413300 📍 आज ही हमारे बैंक्वेट पधारें!

⏳ ऑफर 31 दिसंबर 2026 तक वैध!

अपनी पसंद की तारीख बुक होने से पहले जल्दी बुकिंग करें!

🎉 धूमधाम से मनाएं, भरपूर बचाएं! 🎉`,
    ),
  },
  {
    id: "catering-packages",
    title: "Catering Packages",
    text: inLanguages(
      `🍽️ CATERING PACKAGES

🥉 BRONZE
🥤 1 Welcome drink | 🥟 1 Starter | 🍛 1 Main Course | 🫓 Puri | 🍚 Rice | 🥣 Dal | 🍨 Gulab Jamun

🥈 SILVER
🥤 1 Welcome drink | 🥟 1 Starter | 🍛 2 Main Courses | 🫓 Puri & Phulka | 🍚 Rice | 🥣 Dal | 🥨 Farsan | 🍨 Sweet / Ice Cream

🥇 GOLD
🥤 2 Welcome drinks | 🥟 2 Starters | 🍛 2 Main Courses | 🫓 2 Breads | 🍚 Rice | 🥣 Dal | 🥨 Farsan | 🍨 1 Sweet + 1 Ice Cream (or 2 Sweets / 2 Ice Creams)

👥 MINIMUM BOOKING: 100 PAX REQUIRED

📞 CALL NOW: 9930413300 📍 Visit Our Banquet Today!`,
      `🍽️ केटरिंग पैकेज

🥉 ब्रॉन्ज़
🥤 1 वेलकम ड्रिंक | 🥟 1 स्टार्टर | 🍛 1 मेन कोर्स | 🫓 पूरी | 🍚 चावल | 🥣 दाल | 🍨 गुलाब जामुन

🥈 सिल्वर
🥤 1 वेलकम ड्रिंक | 🥟 1 स्टार्टर | 🍛 2 मेन कोर्स | 🫓 पूरी और फुलका | 🍚 चावल | 🥣 दाल | 🥨 फरसाण | 🍨 मिठाई / आइसक्रीम

🥇 गोल्ड
🥤 2 वेलकम ड्रिंक | 🥟 2 स्टार्टर | 🍛 2 मेन कोर्स | 🫓 2 रोटियाँ | 🍚 चावल | 🥣 दाल | 🥨 फरसाण | 🍨 1 मिठाई + 1 आइसक्रीम (या 2 मिठाई / 2 आइसक्रीम)

👥 कम से कम बुकिंग: 100 मेहमान ज़रूरी

📞 अभी कॉल करें: 9930413300 📍 आज ही हमारे बैंक्वेट पधारें!`,
    ),
  },
  {
    id: "optional-extras",
    title: "Optional Decorations & Entertainment",
    text: inLanguages(
      `━━━━━━━━━━━━━━━━━━━━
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
      `━━━━━━━━━━━━━━━━━━━━
🎉 वैकल्पिक सजावट और मनोरंजन
━━━━━━━━━━━━━━━━━━━━

🌸 थीम सजावट – ₹15,000
🎧 DJ और साउंड सिस्टम – ₹6,000
🎤 प्रोफेशनल एंकर – ₹3,500
🎩 मैजिक शो – ₹3,500
❄️ ड्राई आइस मटका एंट्री (6 पीस) – ₹3,600
🎆 पायरो स्पार्कल्स (10 पीस) – ₹4,000
🫧 स्मोक बबल एंट्री – ₹3,000
🌫️ स्मोक मशीन एंट्री – ₹4,000`,
    ),
  },
  {
    id: "package-includes",
    title: "Package Includes",
    text: (mode) => enquiryPackageIncludes("", mode),
  },
  {
    id: "terms-conditions",
    title: "Terms & Conditions",
    wide: true,
    text: inLanguages(
      `━━━━━━━━━━━━━━━━━━━━
📜 *ETERNITY BANQUET – TERMS & CONDITIONS*
━━━━━━━━━━━━━━━━━━━━

*GENERAL RULES*

⏰ *Timings*
• Morning: 08:00 AM – 02:00 PM
• Evening: 04:00 PM – 10:00 PM
• Full Day: 08:00 AM – 08:00 PM
Extra hour: *₹10,000*. Even 1 minute extra = 1 full hour (hall or dining).

👥 *Guests & Payment:* Confirm guest count before the event (min. 100 charged). Extra guests at package rate. Full payment before start. Free date change with 1 month notice.

🍽️ *Outside Vendors:* Food, caterers and drinks only with written permission. Inform us of outside decorator (*₹2,000*) or DJ (*₹1,000*) in advance.

🎨 *Basic Decoration (included)*
• Basic stage decoration, stage lights, carpet and sofa
• Chair covers and seating arrangement
• Dining area tables with covers
*Available at extra charge:* centre aisle carpet for the hall, carpeting for the dining area, decorative urli and baby shower swing (jhula).

🚫 *Not Allowed:* Alcohol (up to *₹50,000* charge, punishable offence), crackers, fire, smoking in hall, nails/tape/glue without permission, music past legal hours.

🧹 *Your Responsibility:* Damage (incl. by your vendors), spitting and colour stains (Haldi etc.) are charged at actual cost. Valuables and parking at your own risk.

✍️ Only written proof (message/email) counts for any change or claim. Breaking rules may stop the event, with no refund.

💰 *PAYMENT SCHEDULE*
• At booking: *₹11,000* (booking amount)
• 15 days before: 50% of total
• 7 days before: 75% of total

❌ *CANCELLATION POLICY*
• 15 days or more: 50% of paid amount returned
• 7 to 14 days: 25% of paid amount returned
• Less than 7 days: NIL (no amount returned)`,
      `━━━━━━━━━━━━━━━━━━━━
📜 *इटरनिटी बैंक्वेट – नियम और शर्तें*
━━━━━━━━━━━━━━━━━━━━

*सामान्य नियम*

⏰ *समय*
• सुबह: 08:00 AM – 02:00 PM
• शाम: 04:00 PM – 10:00 PM
• पूरा दिन: 08:00 AM – 08:00 PM
अतिरिक्त घंटा: *₹10,000*। 1 मिनट भी ज़्यादा = पूरा 1 घंटा (हॉल या डाइनिंग)।

👥 *मेहमान और भुगतान:* कार्यक्रम से पहले संख्या पक्की करें (कम से कम 100 का शुल्क)। अतिरिक्त मेहमान पैकेज दर पर। पूरा भुगतान शुरू होने से पहले। 1 महीना पहले बताने पर तारीख बदलना मुफ़्त।

🍽️ *बाहरी सेवाएँ:* खाना, केटरर और पेय सिर्फ़ लिखित अनुमति से। बाहर के डेकोरेटर (*₹2,000*) या DJ (*₹1,000*) की पहले से सूचना दें।

🎨 *बेसिक सजावट (शामिल)*
• बेसिक स्टेज सजावट, स्टेज लाइट, कारपेट और सोफ़ा
• चेयर कवर और बैठने की व्यवस्था
• डाइनिंग एरिया की टेबल और कवर
*अतिरिक्त शुल्क पर उपलब्ध:* हॉल के बीच का गलियारा कारपेट, डाइनिंग एरिया की कारपेटिंग, सजावटी उरली और बेबी शॉवर झूला।

🚫 *मना है:* शराब (*₹50,000* तक शुल्क, दंडनीय अपराध), पटाखे, आग, हॉल में धूम्रपान, बिना अनुमति कील/टेप/गोंद, कानूनी समय के बाद संगीत।

🧹 *आपकी ज़िम्मेदारी:* नुकसान (आपके वेंडर से भी), थूकने और रंग के दाग (हल्दी आदि) का शुल्क वास्तविक खर्च के अनुसार लगेगा। कीमती सामान और पार्किंग आपके जोखिम पर।

✍️ किसी भी बदलाव या दावे के लिए सिर्फ़ लिखित सबूत (संदेश/ईमेल) मान्य। नियम तोड़ने पर कार्यक्रम रोका जा सकता है, कोई रिफंड नहीं।

💰 *भुगतान की समय-सारणी*
• बुकिंग के समय: *₹11,000* (बुकिंग राशि)
• 15 दिन पहले: कुल का 50%
• 7 दिन पहले: कुल का 75%

❌ *रद्द करने की नीति*
• 15 दिन या उससे ज़्यादा पहले: जमा राशि का 50% वापस
• 7 से 14 दिन पहले: जमा राशि का 25% वापस
• 7 दिन से कम: शून्य (कोई राशि वापस नहीं)`,
    ),
  },
];
