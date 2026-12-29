import { enquiryPackageIncludes } from "./enquiry";
import { DELIVERY_MESSAGES } from "./delivery-messages";
import type { MsgLang } from "./i18n";
import { INSTAGRAM_URL, SITE_URL } from "@/lib/site";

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
  ...DELIVERY_MESSAGES,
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

*GENERAL TERMS*

⏰ *Event Timings*
• Morning: 08:00 AM – 02:00 PM
• Evening: 04:00 PM – 10:00 PM
• Full Day: 08:00 AM – 08:00 PM
• A complimentary grace period of 30 minutes applies after the booked slot
• Beyond the grace period, any overrun, even of one minute, is billed as a full hour at *₹10,000* (hall or dining area)

👥 *Guests & Payment*
• The guest count must be confirmed before the event
• A minimum of 100 guests will be billed
• Additional guests will be billed at the package rate
• Full payment is due before the event commences
• The event date may be changed free of charge with one month's notice

🍽️ *External Vendors*
• Outside food, caterers and beverages require prior written permission
• Please notify us in advance of any external decorator (*₹2,000*) or DJ (*₹1,000*)

✨ *Available at Additional Charge*
• Centre aisle carpet for the hall
• Carpeting for the dining area
• Decorative urli and baby shower swing (jhula)

🚫 *Prohibited*
• Alcohol (a punishable offence; charges up to *₹50,000*)
• Firecrackers, open flames or smoking inside the hall
• Use of nails, tape or adhesive without permission
• Music beyond legally permitted hours

🧹 *Client Responsibilities*
• Damage (including by your vendors), spitting and colour stains (Haldi etc.) will be charged at actual cost
• Valuables and parking are at the client's own risk
• Changes or claims are valid only with written proof (message or email)
• Breach of these terms may result in the event being stopped, without refund

💰 *PAYMENT SCHEDULE*
• At the time of booking: *₹11,000* (booking amount)
• 15 days before the event: 50% of the total
• 7 days before the event: 75% of the total

❌ *CANCELLATION POLICY*
• 15 days or more before the event: 50% of the amount paid is refunded
• 7 to 14 days before the event: 25% of the amount paid is refunded
• Less than 7 days before the event: no refund`,
      `━━━━━━━━━━━━━━━━━━━━
📜 *इटरनिटी बैंक्वेट – नियम एवं शर्तें*
━━━━━━━━━━━━━━━━━━━━

*सामान्य नियम*

⏰ *कार्यक्रम का समय*
• सुबह: 08:00 AM – 02:00 PM
• शाम: 04:00 PM – 10:00 PM
• पूरा दिन: 08:00 AM – 08:00 PM
• बुक किए गए स्लॉट के बाद 30 मिनट की निःशुल्क छूट अवधि मान्य है
• छूट अवधि के बाद 1 मिनट की भी अधिकता पर पूरे घंटे का शुल्क *₹10,000* देय होगा (हॉल या डाइनिंग एरिया)

👥 *मेहमान एवं भुगतान*
• मेहमानों की संख्या कार्यक्रम से पहले सुनिश्चित करना आवश्यक है
• न्यूनतम 100 मेहमानों का शुल्क देय होगा
• अतिरिक्त मेहमानों का शुल्क पैकेज दर पर देय होगा
• पूर्ण भुगतान कार्यक्रम आरंभ होने से पहले देय है
• 1 महीने की पूर्व सूचना पर तारीख निःशुल्क बदली जा सकती है

🍽️ *बाहरी सेवा प्रदाता*
• बाहरी भोजन, केटरर एवं पेय के लिए पूर्व लिखित अनुमति आवश्यक है
• बाहरी डेकोरेटर (*₹2,000*) या DJ (*₹1,000*) की पूर्व सूचना दें

✨ *अतिरिक्त शुल्क पर उपलब्ध*
• हॉल के बीच का गलियारा कारपेट
• डाइनिंग एरिया की कारपेटिंग
• सजावटी उरली एवं बेबी शॉवर झूला

🚫 *निषिद्ध*
• शराब (दंडनीय अपराध; *₹50,000* तक शुल्क)
• हॉल के अंदर पटाखे, खुली आग या धूम्रपान
• बिना अनुमति कील, टेप या गोंद का उपयोग
• कानूनी रूप से अनुमत समय के बाद संगीत

🧹 *ग्राहक की ज़िम्मेदारियाँ*
• क्षति (आपके वेंडर द्वारा भी), थूकने एवं रंग के दाग (हल्दी आदि) का शुल्क वास्तविक लागत पर देय होगा
• कीमती सामान एवं पार्किंग ग्राहक के अपने जोखिम पर है
• कोई भी बदलाव या दावा केवल लिखित प्रमाण (संदेश/ईमेल) पर मान्य होगा
• इन शर्तों के उल्लंघन पर कार्यक्रम रोका जा सकता है, बिना धनवापसी के

💰 *भुगतान अनुसूची*
• बुकिंग के समय: *₹11,000* (बुकिंग राशि)
• कार्यक्रम से 15 दिन पहले: कुल राशि का 50%
• कार्यक्रम से 7 दिन पहले: कुल राशि का 75%

❌ *निरस्तीकरण नीति*
• कार्यक्रम से 15 दिन या अधिक पहले: जमा राशि का 50% वापस
• कार्यक्रम से 7 से 14 दिन पहले: जमा राशि का 25% वापस
• कार्यक्रम से 7 दिन से कम पहले: कोई धनवापसी नहीं`,
    ),
  },
  {
    id: "faq",
    title: "Frequently Asked Questions",
    wide: true,
    text: inLanguages(
      `❓ *ETERNITY BANQUET – FAQs*

*1. What types of events can be hosted?*
Weddings, receptions, engagements, haldi, birthdays, anniversaries, baby showers, corporate events and other celebrations.

*2. How can I check availability?*
Send us your event date, event type and guest count here, or call 9930413300 / 9930143300.

*3. How can I book?*
Visit the venue, choose your package and pay the booking amount of ₹11,000 to confirm your date.
Enquire online: ${SITE_URL}/enquiry

*4. Do you provide catering?*
Yes. Bronze ₹700, Silver ₹850 and Gold ₹1,000 per plate (minimum 100 guests). Catering and parcel are also available on order.

*5. Can we customize the menu?*
Yes, as per your taste and budget. See all dishes: ${SITE_URL}/menu-catalog

*6. Do you provide decoration?*
Yes. Basic stage decoration is included in the package. Theme decoration is available at extra charge.

*7. Is parking available?*
Packages include 2 parking spaces. Valet parking can be added for ₹8,000.

*8. Do you have packages for different budgets?*
Yes. Share your date, guest count and budget, and we will suggest the right package: ${SITE_URL}/packages

*9. How much advance payment is required?*
₹11,000 at booking, 50% of the total 15 days before, 75% of the total 7 days before, and full payment before the event starts.

*10. Can I visit before booking?*
Absolutely! Tell us a convenient time and we will show you the venue.
🗺️ https://maps.app.goo.gl/HheP6zr9LLzHH3M56

Still have questions? Just reply here, we are happy to help! 😊`,
      `❓ *इटरनिटी बैंक्वेट – अक्सर पूछे जाने वाले सवाल*

*1. यहाँ कौन-से कार्यक्रम हो सकते हैं?*
शादी, रिसेप्शन, सगाई, हल्दी, जन्मदिन, सालगिरह, बेबी शॉवर, कॉर्पोरेट कार्यक्रम और अन्य उत्सव।

*2. तारीख उपलब्ध है या नहीं, कैसे पता करें?*
कार्यक्रम की तारीख, प्रकार और मेहमानों की संख्या यहाँ भेजें, या 9930413300 / 9930143300 पर कॉल करें।

*3. बुकिंग कैसे करें?*
हॉल देखें, पैकेज चुनें और ₹11,000 बुकिंग राशि देकर अपनी तारीख पक्की करें।
ऑनलाइन पूछताछ: ${SITE_URL}/enquiry

*4. क्या केटरिंग मिलती है?*
हाँ। ब्रॉन्ज़ ₹700, सिल्वर ₹850 और गोल्ड ₹1,000 प्रति प्लेट (कम से कम 100 मेहमान)। ऑर्डर पर केटरिंग और पार्सल भी उपलब्ध।

*5. क्या मेन्यू बदल सकते हैं?*
हाँ, अपने स्वाद और बजट के हिसाब से। सभी व्यंजन देखें: ${SITE_URL}/menu-catalog

*6. क्या सजावट मिलती है?*
हाँ। बेसिक स्टेज सजावट पैकेज में शामिल है। थीम सजावट अतिरिक्त शुल्क पर उपलब्ध है।

*7. क्या पार्किंग है?*
पैकेज में 2 पार्किंग की जगह शामिल हैं। ₹8,000 में वैले पार्किंग जोड़ी जा सकती है।

*8. क्या अलग-अलग बजट के पैकेज हैं?*
हाँ। तारीख, मेहमानों की संख्या और बजट बताएँ, हम सही पैकेज सुझाएँगे: ${SITE_URL}/packages

*9. एडवांस कितना देना होगा?*
बुकिंग के समय ₹11,000, 15 दिन पहले कुल का 50%, 7 दिन पहले कुल का 75%, और पूरा भुगतान कार्यक्रम शुरू होने से पहले।

*10. क्या बुकिंग से पहले हॉल देख सकते हैं?*
बिल्कुल! अपनी सुविधा का समय बताएँ, हम आपको हॉल दिखाएँगे।
🗺️ https://maps.app.goo.gl/HheP6zr9LLzHH3M56

और कोई सवाल है? यहीं जवाब दें, हमें मदद करके खुशी होगी! 😊`,
    ),
  },
  {
    id: "details-shared",
    title: "Details Shared (Call / WhatsApp)",
    text: inLanguages(
      `Hello Sir/Madam,
Thank you for sharing your requirements with us.
I'm sharing some photos of our venue, along with our event packages and pricing options.
If you need any customization (menu, decoration, budget), I'd be glad to help you design something perfect for your event.
Looking forward to hosting your celebration 🎉`,
      `नमस्ते सर/मैडम,
अपनी ज़रूरतें बताने के लिए धन्यवाद।
मैं आपको हमारे हॉल की कुछ फ़ोटो, इवेंट पैकेज और कीमतें भेज रहा हूँ।
अगर आपको कोई बदलाव चाहिए (मेन्यू, सजावट, बजट), तो मैं आपके कार्यक्रम के लिए सही प्लान बनाने में मदद करूँगा।
आपके जश्न की मेज़बानी का इंतज़ार रहेगा 🎉`,
    ),
  },
  {
    id: "after-visit",
    title: "After Venue Visit",
    text: inLanguages(
      `Hello Sir/Madam,
Thank you for visiting our banquet and sharing your requirements with us.
It was great meeting you! I'm sharing some photos of our venue, along with our event packages and pricing options.
If you need any customization (menu, decoration, budget), I'd be glad to help.
Looking forward to hosting your celebration 🎉`,
      `नमस्ते सर/मैडम,
हमारे बैंक्वेट में आने और अपनी ज़रूरतें बताने के लिए धन्यवाद।
आपसे मिलकर अच्छा लगा! मैं आपको हॉल की कुछ फ़ोटो, इवेंट पैकेज और कीमतें भेज रहा हूँ।
अगर आपको कोई बदलाव चाहिए (मेन्यू, सजावट, बजट), तो मदद करके खुशी होगी।
आपके जश्न की मेज़बानी का इंतज़ार रहेगा 🎉`,
    ),
  },
  {
    id: "follow-up",
    title: "Follow-Up",
    text: inLanguages(
      `Hello Sir/Madam,
Just following up regarding your banquet inquiry. Have you made any decision about your event venue?
We are happy to answer any questions about packages, menu, decoration, pricing or date availability.
Thank you.`,
      `नमस्ते सर/मैडम,
आपकी बैंक्वेट पूछताछ के बारे में याद दिला रहे हैं। क्या आपने कार्यक्रम की जगह के बारे में कुछ तय किया?
पैकेज, मेन्यू, सजावट, कीमत या तारीख के बारे में कोई भी सवाल हो तो बताइए।
धन्यवाद।`,
    ),
  },
  {
    id: "check-in",
    title: "Gentle Check-In",
    text: inLanguages(
      `Hi! 😊

Just checking in regarding your event.

I wanted to ask—is there anything that's stopping you from moving forward?

Whether it's the budget, availability, or if you need more information about our banquet, just let me know. I'll be happy to help without any pressure.`,
      `नमस्ते! 😊

आपके कार्यक्रम के बारे में पूछना था।

क्या कोई बात है जो आपको आगे बढ़ने से रोक रही है?

बजट हो, तारीख हो या हमारे बैंक्वेट के बारे में और जानकारी चाहिए, बेझिझक बताइए। बिना किसी दबाव के मदद करके खुशी होगी।`,
    ),
  },
  {
    id: "best-price",
    title: "Best Price on Booking",
    text: inLanguages(
      `Hi Sir/Ma'am, no need to worry about the price. Once you visit and finalize the booking with the token amount, we'll make sure to give you the best possible price. 😊`,
      `नमस्ते सर/मैडम, कीमत की चिंता न करें। आप आकर टोकन राशि के साथ बुकिंग पक्की करें, हम आपको सबसे अच्छी कीमत देंगे। 😊`,
    ),
  },
  {
    id: "interest-check",
    title: "Still Interested?",
    text: inLanguages(
      `Hello Sir/Ma'am, just wanted to check if you’re interested in booking our banquet hall, or if you would like to visit us and experience a food tasting before making a decision. If you’ve decided to go with another venue or are no longer interested, that’s absolutely fine too. Kindly let me know so I can plan accordingly. 😊`,
      `नमस्ते सर/मैडम, क्या आप हमारा बैंक्वेट हॉल बुक करना चाहते हैं, या फ़ैसला लेने से पहले आकर खाना चखना चाहेंगे? अगर आपने कोई दूसरी जगह चुन ली है या अब रुचि नहीं है, तो भी कोई बात नहीं। कृपया बता दें ताकि हम उसी हिसाब से योजना बना सकें। 😊`,
    ),
  },
  {
    id: "venue-visit",
    title: "Invite for Venue Visit",
    text: inLanguages(
      `Hello Sir/Madam,
We would love to welcome you for a venue visit. Seeing the banquet in person can help you better understand the space and facilities.
Please let us know a convenient time for your visit.`,
      `नमस्ते सर/मैडम,
हम आपको हॉल देखने के लिए आमंत्रित करना चाहते हैं। खुद आकर देखने से जगह और सुविधाएँ बेहतर समझ आएँगी।
कृपया अपनी सुविधा का समय बताइए।`,
    ),
  },
  {
    id: "date-available",
    title: "Date Available",
    text: inLanguages(
      `Hello Sir/Madam,
Your preferred event date is currently available. If you wish to proceed, we recommend confirming the booking at the earliest to secure the date.`,
      `नमस्ते सर/मैडम,
आपकी पसंद की तारीख अभी उपलब्ध है। अगर आप आगे बढ़ना चाहें, तो तारीख पक्की करने के लिए जल्द बुकिंग कन्फ़र्म करें।`,
    ),
  },
  {
    id: "negotiate",
    title: "Price Discussion",
    text: inLanguages(
      `Please don't worry about the 💰 price, Sir/Madam. We can discuss and 🤝 negotiate it.`,
      `सर/मैडम, 💰 कीमत की चिंता न करें। हम बात करके 🤝 तय कर सकते हैं।`,
    ),
  },
  {
    id: "menu-selection",
    title: "Menu Selection",
    text: inLanguages(
      `🎉 Let's create your perfect event menu!

Please see all our dishes here:
${SITE_URL}/menu-catalog

✨ Mix and match items according to your taste and budget.
✨ Fully customizable menu.

Send us your choices and we will prepare the best possible package for you.`,
      `🎉 आइए आपके कार्यक्रम का बढ़िया मेन्यू बनाएँ!

हमारे सभी व्यंजन यहाँ देखें:
${SITE_URL}/menu-catalog

✨ अपने स्वाद और बजट के हिसाब से चुनें।
✨ मेन्यू पूरी तरह आपकी पसंद का।

अपनी पसंद हमें भेजें, हम आपके लिए सबसे अच्छा पैकेज तैयार करेंगे।`,
    ),
  },
  {
    id: "event-details",
    title: "Event Details",
    text: inLanguages(
      `*Event Details*
Client:
Mobile No:
Event:
Date:
Time:
Guests:
Menu:
Additional Hour Charges:
----
*Breakfast:*
Any Two (Items): (Poha / Upma / Idli-Wada / Dosa)
Hot Beverage: Tea / Coffee
----
*Lunch:*
🥤 Drink:
🍛 Main Course:
🫓 Indian Bread:
🍚 Rice:
🥣 Dal:
🍨 Sweet:
----
*Snack (Complimentary)*
Two Items: Biscuit / 🥟 Starter
Hot Beverage: Tea / Coffee
----
*Dinner:*
Any Three (Items): Fast Food Menu (Pav Bhaji / Tawa Pulao / Dosa / Pasta / Pizza / Chinese)
----
Hall Rent:
----
*Decoration:*
----
*Payment*
Advance received:
----
*Additional*
DJ:
Urli:
----
Total:`,
      `*कार्यक्रम का विवरण*
ग्राहक:
मोबाइल नंबर:
कार्यक्रम:
तारीख:
समय:
मेहमान:
मेन्यू:
अतिरिक्त घंटे का शुल्क:
----
*नाश्ता:*
कोई दो (आइटम): (पोहा / उपमा / इडली-वड़ा / डोसा)
गरम पेय: चाय / कॉफ़ी
----
*दोपहर का भोजन:*
🥤 ड्रिंक:
🍛 मेन कोर्स:
🫓 रोटी / पूरी:
🍚 चावल:
🥣 दाल:
🍨 मिठाई:
----
*स्नैक (मुफ़्त)*
दो आइटम: बिस्किट / 🥟 स्टार्टर
गरम पेय: चाय / कॉफ़ी
----
*रात का भोजन:*
कोई तीन (आइटम): फ़ास्ट फ़ूड मेन्यू (पाव भाजी / तवा पुलाव / डोसा / पास्ता / पिज़्ज़ा / चाइनीज़)
----
हॉल का किराया:
----
*सजावट:*
----
*भुगतान*
एडवांस मिला:
----
*अतिरिक्त*
डीजे:
उर्ली:
----
कुल:`,
    ),
  },
  {
    id: "booking-confirmed",
    title: "Booking Confirmation",
    text: inLanguages(
      `Thank you for choosing us for your special event.
We are pleased to confirm your booking.
Our team will coordinate with you to ensure a memorable experience.`,
      `अपने खास कार्यक्रम के लिए हमें चुनने का धन्यवाद।
आपकी बुकिंग कन्फ़र्म हो गई है।
यादगार अनुभव के लिए हमारी टीम आपसे संपर्क में रहेगी।`,
    ),
  },
  {
    id: "before-event",
    title: "Before the Event",
    text: inLanguages(
      `Hello Sir/Madam,
Your event is approaching soon. Please let us know if there are any last-minute changes regarding guest count, menu, decorations or special requirements.`,
      `नमस्ते सर/मैडम,
आपका कार्यक्रम नज़दीक है। मेहमानों की संख्या, मेन्यू, सजावट या किसी खास ज़रूरत में आखिरी बदलाव हो तो कृपया बताइए।`,
    ),
  },
  {
    id: "thank-you",
    title: "Thank You & Google Review",
    text: inLanguages(
      `Eternity Banquet would love your feedback. Post a review to our profile.
https://g.page/r/CSaW2vyO4US5EBM/review

It would really mean a lot to us if you could take a moment to leave us a review on Google. ⭐

Your feedback helps us improve and also helps other families discover us when they're looking for a venue to celebrate their special occasions.

Thank you for your support! 😊`,
      `इटरनिटी बैंक्वेट को आपकी राय जानकर खुशी होगी। हमारी प्रोफ़ाइल पर रिव्यू लिखें।
https://g.page/r/CSaW2vyO4US5EBM/review

अगर आप थोड़ा समय निकालकर गूगल पर हमें रिव्यू दें, तो हमारे लिए यह बहुत मायने रखेगा। ⭐

आपकी राय से हमें बेहतर होने में मदद मिलती है, और अपने खास अवसर के लिए जगह ढूँढ रहे दूसरे परिवार भी हमें जान पाते हैं।

आपके सहयोग के लिए धन्यवाद! 😊`,
    ),
  },
  {
    id: "referral",
    title: "Referral",
    text: inLanguages(
      `Loved our service?
Refer your friends and family for their events.
On successful booking, you can earn ₹1,000 or 1% of the booking value (as per our referral program).`,
      `हमारी सेवा पसंद आई?
अपने दोस्तों और परिवार को उनके कार्यक्रम के लिए हमारे बारे में बताएँ।
बुकिंग होने पर आप ₹1,000 या बुकिंग राशि का 1% कमा सकते हैं (रेफ़रल प्रोग्राम के अनुसार)।`,
    ),
  },
  {
    id: "instagram",
    title: "Instagram Follow",
    text: inLanguages(
      `Stay connected with us for event photos, offers and updates.
Follow us on Instagram and don't forget to tag us in your event pictures:
${INSTAGRAM_URL}`,
      `इवेंट की फ़ोटो, ऑफ़र और अपडेट के लिए हमसे जुड़े रहें।
इंस्टाग्राम पर हमें फ़ॉलो करें और अपने कार्यक्रम की फ़ोटो में हमें टैग करना न भूलें:
${INSTAGRAM_URL}`,
    ),
  },
  {
    id: "not-interested",
    title: "No Response / Not Proceeding",
    text: inLanguages(
      `Hello Sir/Madam,
Just following up regarding your banquet inquiry.
Even if you are not planning to proceed with the booking, we would appreciate a quick update from your side.
Thank you!`,
      `नमस्ते सर/मैडम,
आपकी बैंक्वेट पूछताछ के बारे में पूछ रहे हैं।
अगर आप बुकिंग नहीं करना चाहते, तो भी एक छोटा-सा जवाब दे दें।
धन्यवाद!`,
    ),
  },
];
