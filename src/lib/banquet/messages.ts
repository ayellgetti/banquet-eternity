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
    id: "package-includes",
    title: "Package Includes",
    text: (mode) => enquiryPackageIncludes("", mode),
  },
  {
    id: "catering-packages",
    title: "Catering Packages",
    text: inLanguages(
      `🍽️ CATERING PACKAGES

🥉 BRONZE 🥤 1 Drink | 🥟 1 Starter | 🍛 1 Main Course | 🫓 Puri | 🍚 Rice | 🥣 Dal | 🍨 Gulab Jamun

🥈 SILVER 🥤 1 Drink | 🥟 1 Starter | 🍛 2 Main Courses | 🫓 Puri & Phulka | 🍚 Rice | 🥣 Dal | 🥨 Farsan | 🍨 Sweet / Ice Cream

🥇 GOLD 🥤 2 Drinks | 🥟 2 Starters | 🍛 2 Main Courses | 🫓 2 Breads | 🍚 Rice | 🥣 Dal | 🥨 Farsan | 🍨 1 Sweet + 1 Ice Cream (or 2 Sweets / 2 Ice Creams)

👥 MINIMUM BOOKING: 100 PAX REQUIRED

📞 CALL NOW: 9930413300 📍 Visit Our Banquet Today!`,
      `🍽️ केटरिंग पैकेज

🥉 ब्रॉन्ज़ 🥤 1 ड्रिंक | 🥟 1 स्टार्टर | 🍛 1 मेन कोर्स | 🫓 पूरी | 🍚 चावल | 🥣 दाल | 🍨 गुलाब जामुन

🥈 सिल्वर 🥤 1 ड्रिंक | 🥟 1 स्टार्टर | 🍛 2 मेन कोर्स | 🫓 पूरी और फुलका | 🍚 चावल | 🥣 दाल | 🥨 फरसाण | 🍨 मिठाई / आइसक्रीम

🥇 गोल्ड 🥤 2 ड्रिंक | 🥟 2 स्टार्टर | 🍛 2 मेन कोर्स | 🫓 2 रोटियाँ | 🍚 चावल | 🥣 दाल | 🥨 फरसाण | 🍨 1 मिठाई + 1 आइसक्रीम (या 2 मिठाई / 2 आइसक्रीम)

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
    id: "terms-conditions",
    title: "Terms & Conditions",
    wide: true,
    text: inLanguages(
      `━━━━━━━━━━━━━━━━━━━━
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
      `━━━━━━━━━━━━━━━━━━━━
📜 *इटरनिटी बैंक्वेट – नियम और शर्तें*
━━━━━━━━━━━━━━━━━━━━

*सामान्य नियम*

1. समय के नियम का सख्ती से पालन किया जाता है। सुबह: 08:00 AM – 02:00 PM | शाम: 04:00 PM – 10:00 PM | पूरा दिन: 08:00 AM – 08:00 PM।
2. बुक किए गए समय से एक मिनट भी ज़्यादा होने पर पूरे एक घंटे का अतिरिक्त शुल्क लगेगा (घंटे के हिसाब से)।
3. अतिरिक्त घंटे का शुल्क AC हॉल या डाइनिंग एरिया, किसी का भी उपयोग करने पर लागू होता है।
4. समय, किसी आपत्ति या पहले की गई किसी भी बातचीत के लिए मौखिक बात मान्य नहीं है। किसी भी बदलाव के लिए लिखित या समकक्ष सबूत (जैसे संदेश या ईमेल) ज़रूरी है।
5. संपत्ति को किसी भी तरह का नुकसान होने पर उसका शुल्क ग्राहक से लिया जाएगा।
6. हॉल के अंदर या परिसर में कहीं भी थूकने पर शुल्क लगेगा।
7. हल्दी जैसे कार्यक्रमों में जहाँ रंगों का उपयोग होता है और हॉल या परिसर गंदा या खराब होता है, वहाँ सफ़ाई शुल्क लगेगा।
8. हॉल के अंदर या परिसर में कहीं भी शराब की अनुमति नहीं है। यह दंडनीय अपराध है और ₹50,000 तक का शुल्क लगाया जा सकता है।
9. कम से कम 1 महीना पहले सूचना देने पर तारीख टालने या बदलने का कोई शुल्क नहीं है।
10. बाहर के डेकोरेटर और बाहर के DJ की पहले से सूचना देनी होगी। रॉयल्टी: डेकोरेटर ₹2,000, DJ ₹1,000। उनके द्वारा किए गए किसी भी नुकसान की ज़िम्मेदारी ग्राहक की होगी।
11. कार्यक्रम शुरू होने से पहले पूरा बकाया भुगतान करना होगा।
12. कार्यक्रम से पहले मेहमानों की अंतिम संख्या पक्की करनी होगी। कम मेहमान आने पर भी कम से कम 100 मेहमानों का शुल्क लगेगा।
13. पक्की संख्या से ज़्यादा मेहमानों का शुल्क चुने गए पैकेज की प्रति व्यक्ति दर से लगेगा।
14. लिखित सहमति के बिना बाहर का खाना, केटरर और पेय पदार्थ लाने की अनुमति नहीं है।
15. हॉल के अंदर पटाखे, आतिशबाज़ी, खुली आग और धूम्रपान की अनुमति नहीं है।
16. अनुमति के बिना दीवारों, पर्दों या छत पर कील, टेप या गोंद नहीं लगाया जा सकता।
17. संगीत और साउंड कानूनी समय सीमा के अनुसार ही होना चाहिए।
18. कीमती सामान, वाहन या किसी भी सामान के खो जाने की ज़िम्मेदारी इटरनिटी बैंक्वेट की नहीं है। पार्किंग मालिक की ज़िम्मेदारी पर है।
19. इन नियमों को तोड़ने वाले किसी भी कार्यक्रम को प्रबंधन रोक सकता है, कोई रिफंड नहीं मिलेगा।

💰 *भुगतान की समय-सारणी*
• बुकिंग के समय: ₹11,000 (बुकिंग राशि)
• 15 दिन पहले: कुल का 50%
• 7 दिन पहले: कुल का 75%

❌ *रद्द करने की नीति*
• 15 दिन या उससे ज़्यादा पहले: जमा राशि का 50% वापस
• 7 से 14 दिन पहले: जमा राशि का 25% वापस
• 7 दिन से कम: शून्य (कोई राशि वापस नहीं)`,
    ),
  },
];
