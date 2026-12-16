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
    id: "welcome",
    title: "Welcome & Enquiry",
    wide: true,
    text: inLanguages(
      `✨ Welcome to Eternity Banquet! ❤️

Planning a celebration? We'd love to make it special!

📋 Please reply with:
1️⃣ 👤 Name:
2️⃣ 📅 Event Date:
3️⃣ 🎉 Event Type: (Wedding / Birthday / Engagement / Baby Shower / Anniversary / Corporate Event / Other)
4️⃣ 👥 Guest Count:

We'll share the best package and quotation for you.

🎉 Bookings Open!
📞 Call us to schedule a venue visit and reserve your date.

📍 Sahyadri Nagar, Charkop, Kandivali West
🗺️ https://maps.app.goo.gl/HheP6zr9LLzHH3M56

📞 Akash: 9930413300 | Harshal: 9930143300

💫 Where Every Celebration Becomes Eternal!

👉 Simply reply with your details. We'll take it from there! 😊`,
      `✨ इटरनिटी बैंक्वेट में आपका स्वागत है! ❤️

कोई जश्न प्लान कर रहे हैं? हम उसे खास बनाना चाहेंगे!

📋 कृपया ये जानकारी भेजें:
1️⃣ 👤 नाम:
2️⃣ 📅 कार्यक्रम की तारीख:
3️⃣ 🎉 कार्यक्रम का प्रकार: (शादी / जन्मदिन / सगाई / बेबी शॉवर / सालगिरह / कॉर्पोरेट कार्यक्रम / अन्य)
4️⃣ 👥 मेहमानों की संख्या:

हम आपके लिए सबसे अच्छा पैकेज और कोटेशन भेजेंगे।

🎉 बुकिंग शुरू है!
📞 हॉल देखने और अपनी तारीख बुक करने के लिए हमें कॉल करें।

📍 सह्याद्री नगर, चारकोप, कांदिवली पश्चिम
🗺️ https://maps.app.goo.gl/HheP6zr9LLzHH3M56

📞 Akash: 9930413300 | Harshal: 9930143300

💫 जहाँ हर उत्सव यादगार बन जाता है!

👉 बस अपनी जानकारी भेज दें, बाकी हम संभाल लेंगे! 😊`,
    ),
  },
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

🥡 WE ALSO SERVE CATERING & PARCEL ON ORDER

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

🥡 ऑर्डर पर केटरिंग और पार्सल सेवा भी उपलब्ध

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

🥡 WE ALSO SERVE CATERING & PARCEL ON ORDER

👥 MINIMUM BOOKING: 100 PAX REQUIRED

📞 CALL NOW: 9930413300 📍 Visit Our Banquet Today!`,
      `🍽️ केटरिंग पैकेज

🥉 ब्रॉन्ज़
🥤 1 वेलकम ड्रिंक | 🥟 1 स्टार्टर | 🍛 1 मेन कोर्स | 🫓 पूरी | 🍚 चावल | 🥣 दाल | 🍨 गुलाब जामुन

🥈 सिल्वर
🥤 1 वेलकम ड्रिंक | 🥟 1 स्टार्टर | 🍛 2 मेन कोर्स | 🫓 पूरी और फुलका | 🍚 चावल | 🥣 दाल | 🥨 फरसाण | 🍨 मिठाई / आइसक्रीम

🥇 गोल्ड
🥤 2 वेलकम ड्रिंक | 🥟 2 स्टार्टर | 🍛 2 मेन कोर्स | 🫓 2 रोटियाँ | 🍚 चावल | 🥣 दाल | 🥨 फरसाण | 🍨 1 मिठाई + 1 आइसक्रीम (या 2 मिठाई / 2 आइसक्रीम)

🥡 ऑर्डर पर केटरिंग और पार्सल सेवा भी उपलब्ध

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
    id: "address",
    title: "Address & Location",
    text: inLanguages(
      `Address: Plot No. 93-A, 2nd Floor, Bank Of Baroda, Government Industrial Estate Ltd, Near Tulsi Vihar Veg Restaurant, Sector 1, Opp Hanuman Temple, Sahyadri Nagar, Kandivali, Charkop, Kandivali West, Mumbai, Maharashtra 400067

📍 Landmark #1: Near Tulsi Vihar, Sector 1, Charkop

📍 Landmark #2: Opp Hanuman Temple, Sahyadri Nagar

📍 Landmark #3: Golden Leaf Pure Veg Restaurant

🗺️ Google Map Link: https://maps.app.goo.gl/HheP6zr9LLzHH3M56

Contact Numbers:
Akash Y: 9930413300 / Harshal J: 9930143300`,
      `पता: प्लॉट नं. 93-A, दूसरी मंज़िल, बैंक ऑफ़ बड़ौदा, गवर्नमेंट इंडस्ट्रियल एस्टेट लिमिटेड, तुलसी विहार वेज रेस्टोरेंट के पास, सेक्टर 1, हनुमान मंदिर के सामने, सह्याद्री नगर, कांदिवली, चारकोप, कांदिवली पश्चिम, मुंबई, महाराष्ट्र 400067

📍 लैंडमार्क #1: तुलसी विहार के पास, सेक्टर 1, चारकोप

📍 लैंडमार्क #2: हनुमान मंदिर के सामने, सह्याद्री नगर

📍 लैंडमार्क #3: गोल्डन लीफ़ प्योर वेज रेस्टोरेंट

🗺️ गूगल मैप लिंक: https://maps.app.goo.gl/HheP6zr9LLzHH3M56

संपर्क नंबर:
Akash Y: 9930413300 / Harshal J: 9930143300`,
    ),
  },
  {
    id: "package-includes",
    title: "Package Includes",
    text: (mode) => enquiryPackageIncludes("", mode),
  },
  {
    id: "media-links",
    title: "Decoration & Video Links",
    text: inLanguages(
      `For Decoration:
https://drive.google.com/drive/folders/1y2loiDxlNM4ai38pDwFGyy52XPCEr4E6?usp=sharing

For Video:
https://drive.google.com/drive/folders/1y2loiDxlNM4ai38pDwFGyy52XPCEr4E6?usp=sharing`,
      `सजावट के लिए:
https://drive.google.com/drive/folders/1y2loiDxlNM4ai38pDwFGyy52XPCEr4E6?usp=sharing

वीडियो के लिए:
https://drive.google.com/drive/folders/1y2loiDxlNM4ai38pDwFGyy52XPCEr4E6?usp=sharing`,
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

⏰ *Timings*
• Morning: 08:00 AM – 02:00 PM
• Evening: 04:00 PM – 10:00 PM
• Full Day: 08:00 AM – 08:00 PM
• Grace time: 30 minutes after your booked slot, at no extra cost
• Beyond the grace time, even 1 extra minute is charged as a full hour: *₹10,000* (hall or dining area)

👥 *Guests & Payment*
• Confirm guest count before the event
• Minimum 100 guests are charged
• Extra guests are charged at package rate
• Full payment before the event starts
• Free date change with 1 month notice

🍽️ *Outside Vendors*
• Outside food, caterers and drinks only with written permission
• Inform us in advance of outside decorator (*₹2,000*) or DJ (*₹1,000*)

🎨 *Basic Decoration (included)*
• Basic stage decoration, stage lights and sofa
• Chair covers and seating arrangement
• Dining area tables with covers

✨ *Available at Extra Charge*
• Centre aisle carpet for the hall
• Carpeting for the dining area
• Decorative urli and baby shower swing (jhula)

🚫 *Not Allowed*
• Alcohol (punishable offence, charge up to *₹50,000*)
• Crackers, fire or smoking in the hall
• Nails, tape or glue without permission
• Music past legal hours

🧹 *Your Responsibility*
• Damage (including by your vendors), spitting and colour stains (Haldi etc.) are charged at actual cost
• Valuables and parking are at your own risk
• Only written proof (message/email) counts for any change or claim
• Breaking rules may stop the event, with no refund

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
• अतिरिक्त समय: बुक किए गए स्लॉट के बाद 30 मिनट, बिना किसी अतिरिक्त शुल्क के
• इसके बाद 1 मिनट भी ज़्यादा होने पर पूरे घंटे का शुल्क *₹10,000* लगेगा (हॉल या डाइनिंग एरिया)

👥 *मेहमान और भुगतान*
• कार्यक्रम से पहले मेहमानों की संख्या पक्की करें
• कम से कम 100 मेहमानों का शुल्क लगेगा
• अतिरिक्त मेहमान पैकेज दर पर
• पूरा भुगतान कार्यक्रम शुरू होने से पहले
• 1 महीना पहले बताने पर तारीख बदलना मुफ़्त

🍽️ *बाहरी सेवाएँ*
• बाहर का खाना, केटरर और पेय सिर्फ़ लिखित अनुमति से
• बाहर के डेकोरेटर (*₹2,000*) या DJ (*₹1,000*) की पहले से सूचना दें

🎨 *बेसिक सजावट (शामिल)*
• बेसिक स्टेज सजावट, स्टेज लाइट और सोफ़ा
• चेयर कवर और बैठने की व्यवस्था
• डाइनिंग एरिया की टेबल और कवर

✨ *अतिरिक्त शुल्क पर उपलब्ध*
• हॉल के बीच का गलियारा कारपेट
• डाइनिंग एरिया की कारपेटिंग
• सजावटी उरली और बेबी शॉवर झूला

🚫 *मना है*
• शराब (दंडनीय अपराध, *₹50,000* तक शुल्क)
• हॉल में पटाखे, आग या धूम्रपान
• बिना अनुमति कील, टेप या गोंद
• कानूनी समय के बाद संगीत

🧹 *आपकी ज़िम्मेदारी*
• नुकसान (आपके वेंडर से भी), थूकने और रंग के दाग (हल्दी आदि) का शुल्क वास्तविक खर्च के अनुसार
• कीमती सामान और पार्किंग आपके जोखिम पर
• किसी भी बदलाव या दावे के लिए सिर्फ़ लिखित सबूत (संदेश/ईमेल) मान्य
• नियम तोड़ने पर कार्यक्रम रोका जा सकता है, कोई रिफंड नहीं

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
