import type { MsgLang } from "./i18n";
import type { ReadyMessage } from "./messages";

// Delivery catering, as printed in the Eternity Banquet pamphlet, ads, trifold and menu PDFs.
// Separate from the hall (per plate, 100 guests minimum) packages.

type Lang = "en" | "hi";

const HI_NAMES: Record<string, string> = {
  "Economy Thali": "इकॉनमी थाली",
  "Silver Thali": "सिल्वर थाली",
  "Silver Plus": "सिल्वर प्लस",
  "Gold Feast": "गोल्ड फ़ीस्ट",
  "Chinese Combo": "चाइनीज़ कॉम्बो",
  "Pav Bhaji Party": "पाव भाजी पार्टी",
  "Veg Biryani": "वेज बिरयानी",
  "Paneer Biryani": "पनीर बिरयानी",
  "Paneer Tikka Masala": "पनीर टिक्का मसाला",
  "Paneer Butter Masala": "पनीर बटर मसाला",
  "Paneer Kadai": "पनीर कड़ाई",
  "Shahi Paneer": "शाही पनीर",
  "Paneer Lababdar": "पनीर लबाबदार",
  "Paneer Makhanwala": "पनीर मक्खनवाला",
  "Veg Kolhapuri": "वेज कोल्हापुरी",
  "Veg Handi": "वेज हांडी",
  "Veg Kadai": "वेज कड़ाई",
  "Pindi Chole Masala": "पिंडी छोले मसाला",
  "Veg Toofani": "वेज तूफ़ानी",
  "Veg Kurma": "वेज कुरमा",
  "Aloo Bhindi Fry": "आलू भिंडी फ्राई",
  "Veg Hariyali": "वेज हरियाली",
  "Palak Paneer": "पालक पनीर",
  "Malai Kofta": "मलाई कोफ़्ता",
  "Tawa Phulka / Chapati": "तवा फुलका / चपाती",
  "Tawa Phulka": "तवा फुलका",
  "Phulka Chapati": "फुलका चपाती",
  "Tawa Paratha": "तवा पराठा",
  "Tandoori Roti": "तंदूरी रोटी",
  Naan: "नान",
  Kulcha: "कुलचा",
  "Masala Puri": "मसाला पूरी",
  "Dal Fry": "दाल फ्राई",
  "Dal Makhani": "दाल मखनी",
  "Dal Palak": "दाल पालक",
  "Kadhi Pakoda": "कढ़ी पकोड़ा",
  "Steam Basmati": "स्टीम बासमती चावल",
  "Jeera Rice": "जीरा राइस",
  "Green Peas Rice": "मटर पुलाव",
  "Veg Pulao": "वेज पुलाव",
  "Veg Raita": "वेज रायता",
  "Boondi Raita": "बूंदी रायता",
  "Gulab Jamun": "गुलाब जामुन",
  Rasgulla: "रसगुल्ला",
  Kheer: "खीर",
  "Pineapple Ghee Halwa": "पाइनएप्पल घी हलवा",
  "Dry Manchurian": "ड्राई मंचूरियन",
  "Veg Spring Rolls": "वेज स्प्रिंग रोल",
  "Paneer Chilly Dry": "पनीर चिली ड्राई",
  "Hara Bhara Kebab": "हरा भरा कबाब",
  "Melting Cheese Balls": "मेल्टिंग चीज़ बॉल",
  "Burmese Cups": "बर्मीज़ कप",
  "Paneer Lifafa": "पनीर लिफ़ाफ़ा",
  "Dabeli Cone": "दाबेली कोन",
  "Cheese Spinach Tart": "चीज़ पालक टार्ट",
  "Cheese Cigar Roll": "चीज़ सिगार रोल",
  "Cheese Corn Potli": "चीज़ कॉर्न पोटली",
  "Pudina Paneer Fingers": "पुदीना पनीर फ़िंगर",
  "Green Peas Samosa": "मटर समोसा",
  "Chilly Cheese Samosa": "चिली चीज़ समोसा",
  "Italian Pockets": "इटैलियन पॉकेट",
  "Peri Peri Cheese Fingers": "पेरी पेरी चीज़ फ़िंगर",
  "Fried Rice": "फ्राइड राइस",
  "Schezwan Rice": "शेज़वान राइस",
  "Hongkong Rice": "हांगकांग राइस",
  "Singapore Rice": "सिंगापुर राइस",
  "Hakka Noodles": "हक्का नूडल्स",
  "Schezwan Noodles": "शेज़वान नूडल्स",
  "Hongkong Noodles": "हांगकांग नूडल्स",
  "Singapore Noodles": "सिंगापुर नूडल्स",
  "Manchurian Gravy": "मंचूरियन ग्रेवी",
  "Honey Chilly Potato": "हनी चिली पोटैटो",
  "Veg Chilly": "वेज चिली",
  "Veg 65": "वेज 65",
  "Veg Crispy": "वेज क्रिस्पी",
  "Spring Roll": "स्प्रिंग रोल",
  "Paneer Manchurian": "पनीर मंचूरियन",
  "Paneer Crispy": "पनीर क्रिस्पी",
  "Paneer 65": "पनीर 65",
  "Paneer Garlic": "पनीर गार्लिक",
  "Paneer Kung Pao": "पनीर कुंग पाओ",
};

/** "Naan (1 pc)": the name is translated, the piece count stays as a number. */
function dish(name: string, lang: Lang): string {
  if (lang === "en") return name;
  const [, base = name, count] = name.match(/^(.*?)(?: \((\d+) pcs?\))?$/) ?? [];
  const hindi = HI_NAMES[base] ?? base;
  return count ? `${hindi} (${count})` : hindi;
}

const dishes = (names: string, lang: Lang, joiner = ", ") =>
  names
    .split("; ")
    .map((name) => dish(name, lang))
    .join(joiner);

/** Prices for 10, 20, … 100 persons. */
export const DELIVERY_PRICES: ReadonlyArray<{ name: string; prices: readonly number[] }> = [
  {
    name: "Economy Thali",
    prices: [2399, 4399, 6499, 8499, 10599, 12699, 14799, 16899, 18999, 20999],
  },
  {
    name: "Silver Thali",
    prices: [2799, 5399, 7999, 10699, 13299, 15899, 18499, 20999, 23499, 25999],
  },
  {
    name: "Silver Plus",
    prices: [3299, 6599, 9799, 13099, 16299, 19499, 22699, 25899, 28999, 31999],
  },
  {
    name: "Gold Feast",
    prices: [3999, 7999, 11999, 15899, 19799, 23699, 27599, 31499, 35399, 38999],
  },
  {
    name: "Chinese Combo",
    prices: [2599, 4799, 7099, 9399, 11799, 13999, 16299, 18499, 20799, 22999],
  },
  {
    name: "Pav Bhaji Party",
    prices: [2399, 4399, 6499, 8499, 10599, 12699, 14799, 16899, 18999, 20999],
  },
  {
    name: "Veg Biryani",
    prices: [2199, 3899, 5799, 7499, 9399, 11199, 12999, 14499, 16399, 17999],
  },
  {
    name: "Paneer Biryani",
    prices: [2499, 4499, 6799, 8899, 11199, 13299, 15499, 17499, 19599, 21499],
  },
];

/** "Any 2 add-on starters", same steps as the packages. */
export const STARTER_PRICES = [1399, 2799, 4199, 5599, 6999, 8399, 9799, 11199, 12599, 13999];

const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const priceRows = (prices: readonly number[], lang: Lang) =>
  prices
    .map((price, i) => `${(i + 1) * 10} ${lang === "en" ? "persons" : "लोग"} – ${rupees(price)}`)
    .join("\n");

const STARTERS =
  "Dry Manchurian (3 pcs); Veg Spring Rolls (2 pcs); Paneer Chilly Dry (3 pcs); Hara Bhara Kebab (2 pcs); Melting Cheese Balls (2 pcs); Burmese Cups (2 pcs); Paneer Lifafa (2 pcs); Dabeli Cone (2 pcs); Cheese Spinach Tart (2 pcs); Cheese Cigar Roll (2 pcs); Cheese Corn Potli (2 pcs); Pudina Paneer Fingers (2 pcs); Green Peas Samosa (2 pcs); Chilly Cheese Samosa (2 pcs); Italian Pockets (2 pcs); Peri Peri Cheese Fingers (2 pcs)";

const FOOTER: Record<Lang, string> = {
  en: `✅ Pure veg · Minimum 10 persons
🚚 Porter delivery charges extra · Hall not included
📞 Akash: 9930413300 | Harshal: 9930143300`,
  hi: `✅ शुद्ध शाकाहारी · कम से कम 10 लोग
🚚 पोर्टर डिलीवरी शुल्क अलग · हॉल शामिल नहीं
📞 Akash: 9930413300 | Harshal: 9930143300`,
};

function promo(lang: Lang): string {
  return lang === "en"
    ? `🎉 *PARTY AT HOME? WE BRING THE FEAST!*
Pure veg party catering, delivered to your door.

🍛 Veg Biryani – 10 persons ₹2,199
🍽️ Economy Thali – 10 persons ₹2,399
🥡 Plates, spoons and tissue come with it

Just tell us the number of persons, date, time and address.

${FOOTER.en}`
    : `🎉 *घर पर पार्टी? दावत हम लाएँगे!*
शुद्ध शाकाहारी पार्टी केटरिंग, आपके दरवाज़े तक।

🍛 वेज बिरयानी – 10 लोग ₹2,199
🍽️ इकॉनमी थाली – 10 लोग ₹2,399
🥡 प्लेट, चम्मच और टिश्यू साथ में

बस लोगों की संख्या, तारीख, समय और पता बताइए।

${FOOTER.hi}`;
}

function priceList(lang: Lang): string {
  const en = lang === "en";
  const title = en ? "🚚 *DELIVERY CATERING – PRICE LIST*" : "🚚 *डिलीवरी केटरिंग – रेट लिस्ट*";
  const blocks = DELIVERY_PRICES.map(
    ({ name, prices }) => `*${dish(name, lang)}*\n${priceRows(prices, lang)}`,
  );
  const starterTitle = en ? "Add any 2 starters (extra)" : "कोई 2 स्टार्टर और जोड़ें (अतिरिक्त)";
  const drinks = en
    ? "🥤 Buttermilk ₹37 · Sweet Lassi ₹75 per person (extra)"
    : "🥤 छाछ ₹37 · मीठी लस्सी ₹75 प्रति व्यक्ति (अतिरिक्त)";
  const extras = `*${starterTitle}*\n${priceRows(STARTER_PRICES, lang)}\n\n${drinks}`;
  return [title, ...blocks, extras, FOOTER[lang]].join("\n\n");
}

function packages(lang: Lang): string {
  const body =
    lang === "en"
      ? `📦 *DELIVERY CATERING PACKAGES*
Prices for 10 persons

*Economy Thali – ₹2,399*
1 main course, 1 bread. Dal fry, basmati rice, papad, salad, achar included.

*Silver Thali – ₹2,799*
2 main courses, 1 bread, 1 dal, 1 rice, 1 raita, 1 sweet. Papad, salad, achar included.

*Silver Plus – ₹3,299*
1 starter, 2 main courses, 1 bread, 1 dal, 1 rice, 1 raita, 1 sweet. Papad, salad, achar included.

*Gold Feast – ₹3,999*
2 starters, 2 main courses, 1 bread, 1 dal, 1 rice, 1 raita, 1 sweet. Papad, salad, achar included.

*Chinese Combo – ₹2,599*
2 rice or noodles, 1 veg starter, 1 paneer starter, 1 sweet.

*Pav Bhaji Party – ₹2,399*
Pav bhaji (3 pav), tawa pulav, gulab jamun, raita, onion, lemon.

*Biryani Dawat – Veg ₹2,199 / Paneer ₹2,499*
Dum biryani with raita, papad, gulab jamun and achar.

Plates, spoons and tissue are included in every package.`
      : `📦 *डिलीवरी केटरिंग पैकेज*
10 लोगों की कीमत

*इकॉनमी थाली – ₹2,399*
1 मेन कोर्स, 1 रोटी / पूरी। दाल फ्राई, बासमती चावल, पापड़, सलाद, अचार शामिल।

*सिल्वर थाली – ₹2,799*
2 मेन कोर्स, 1 रोटी / पूरी, 1 दाल, 1 चावल, 1 रायता, 1 मिठाई। पापड़, सलाद, अचार शामिल।

*सिल्वर प्लस – ₹3,299*
1 स्टार्टर, 2 मेन कोर्स, 1 रोटी / पूरी, 1 दाल, 1 चावल, 1 रायता, 1 मिठाई। पापड़, सलाद, अचार शामिल।

*गोल्ड फ़ीस्ट – ₹3,999*
2 स्टार्टर, 2 मेन कोर्स, 1 रोटी / पूरी, 1 दाल, 1 चावल, 1 रायता, 1 मिठाई। पापड़, सलाद, अचार शामिल।

*चाइनीज़ कॉम्बो – ₹2,599*
2 राइस या नूडल्स, 1 वेज स्टार्टर, 1 पनीर स्टार्टर, 1 मिठाई।

*पाव भाजी पार्टी – ₹2,399*
पाव भाजी (3 पाव), तवा पुलाव, गुलाब जामुन, रायता, प्याज़, नींबू।

*बिरयानी दावत – वेज ₹2,199 / पनीर ₹2,499*
दम बिरयानी के साथ रायता, पापड़, गुलाब जामुन और अचार।

हर पैकेज में प्लेट, चम्मच और टिश्यू शामिल।`;
  return `${body}\n\n${FOOTER[lang]}`;
}

/** Ready-made sets: each code with its dishes. */
const SETS: ReadonlyArray<{ name: string; price: number; sets: ReadonlyArray<[string, string]> }> =
  [
    {
      name: "Economy Thali",
      price: 2399,
      sets: [
        ["E1", "Paneer Butter Masala; Tawa Paratha (3 pcs)"],
        ["E2", "Veg Kolhapuri; Phulka Chapati (3 pcs)"],
        ["E3", "Veg Kurma; Masala Puri (4 pcs)"],
      ],
    },
    {
      name: "Silver Thali",
      price: 2799,
      sets: [
        [
          "S1",
          "Paneer Butter Masala; Veg Kadai; Tawa Phulka (3 pcs); Dal Fry; Jeera Rice; Veg Raita; Gulab Jamun (1 pc)",
        ],
        [
          "S2",
          "Paneer Kadai; Veg Kolhapuri; Tandoori Roti (2 pcs); Dal Palak; Steam Basmati; Boondi Raita; Rasgulla (1 pc)",
        ],
        [
          "S3",
          "Shahi Paneer; Veg Handi; Tawa Paratha (3 pcs); Dal Makhani; Veg Pulao; Veg Raita; Gulab Jamun (1 pc)",
        ],
      ],
    },
    {
      name: "Silver Plus",
      price: 3299,
      sets: [
        [
          "SP1",
          "Paneer Butter Masala; Veg Kadai; Hara Bhara Kebab (2 pcs); Naan (1 pc); Dal Fry; Jeera Rice; Veg Raita; Gulab Jamun (1 pc)",
        ],
        [
          "SP2",
          "Paneer Kadai; Veg Toofani; Dry Manchurian (3 pcs); Tandoori Roti (2 pcs); Dal Palak; Steam Basmati; Boondi Raita; Rasgulla (1 pc)",
        ],
        [
          "SP3",
          "Shahi Paneer; Veg Handi; Melting Cheese Balls (2 pcs); Masala Puri (4 pcs); Kadhi Pakoda; Steam Basmati; Boondi Raita; Pineapple Ghee Halwa",
        ],
      ],
    },
    {
      name: "Gold Feast",
      price: 3999,
      sets: [
        [
          "G1",
          "Paneer Makhanwala; Veg Kadai; Hara Bhara Kebab (2 pcs); Veg Spring Rolls (2 pcs); Naan (1 pc); Dal Makhani; Jeera Rice; Veg Raita; Gulab Jamun (1 pc)",
        ],
        [
          "G2",
          "Paneer Lababdar; Veg Kolhapuri; Paneer Chilly Dry (3 pcs); Chilly Cheese Samosa (2 pcs); Tandoori Roti (2 pcs); Dal Fry; Veg Pulao; Boondi Raita; Rasgulla (1 pc)",
        ],
        [
          "G3",
          "Shahi Paneer; Veg Hariyali; Melting Cheese Balls (2 pcs); Cheese Corn Potli (2 pcs); Kulcha (1 pc); Dal Fry; Green Peas Rice; Veg Raita; Pineapple Ghee Halwa",
        ],
      ],
    },
    {
      name: "Chinese Combo",
      price: 2599,
      sets: [
        [
          "C1",
          "Fried Rice; Hakka Noodles; Manchurian Gravy; Paneer Chilly Dry (2 pcs); Gulab Jamun (1 pc)",
        ],
        [
          "C2",
          "Schezwan Rice; Schezwan Noodles; Veg 65 (3 pcs); Paneer 65 (2 pcs); Rasgulla (1 pc)",
        ],
        [
          "C3",
          "Fried Rice; Hongkong Noodles; Spring Roll (2 pcs); Paneer Crispy (2 pcs); Gulab Jamun (1 pc)",
        ],
      ],
    },
  ];

function readySets(lang: Lang): string {
  const en = lang === "en";
  const intro = en
    ? "🔖 *READY-MADE SETS*\nJust tell us the set code and number of persons. Prices for 10 persons.\n1 = Classic · 2 = Spicy · 3 = Mild"
    : "🔖 *रेडीमेड सेट*\nबस सेट कोड और लोगों की संख्या बताइए। कीमत 10 लोगों की।\n1 = क्लासिक · 2 = तीखा · 3 = कम तीखा";
  const blocks = SETS.map(({ name, price, sets }) =>
    [
      `*${dish(name, lang)} – ${rupees(price)}*`,
      ...sets.map(([code, items]) => `*${code}:* ${dishes(items, lang)}`),
    ].join("\n"),
  );
  const also = en
    ? "E sets also have dal fry and basmati rice. All thali sets have papad, salad and achar."
    : "E सेट में दाल फ्राई और बासमती चावल भी। हर थाली सेट में पापड़, सलाद और अचार।";
  return [intro, ...blocks, also, FOOTER[lang]].join("\n\n");
}

const CHOICES: ReadonlyArray<{ en: string; hi: string; items: string }> = [
  {
    en: "Economy main course (any 1)",
    hi: "इकॉनमी मेन कोर्स (कोई 1)",
    items:
      "Paneer Tikka Masala; Paneer Butter Masala; Veg Kolhapuri; Veg Kadai; Veg Handi; Pindi Chole Masala; Veg Kurma; Aloo Bhindi Fry",
  },
  {
    en: "Silver / Plus / Gold main course (any 2)",
    hi: "सिल्वर / प्लस / गोल्ड मेन कोर्स (कोई 2)",
    items:
      "Paneer Tikka Masala; Paneer Butter Masala; Paneer Kadai; Shahi Paneer; Paneer Lababdar; Paneer Makhanwala; Veg Kolhapuri; Veg Handi; Veg Kadai; Pindi Chole Masala; Veg Toofani; Veg Kurma; Aloo Bhindi Fry; Veg Hariyali; Palak Paneer; Malai Kofta",
  },
  {
    en: "Bread (any 1; Economy: chapati, paratha or puri)",
    hi: "रोटी / पूरी (कोई 1; इकॉनमी: चपाती, पराठा या पूरी)",
    items:
      "Tawa Phulka / Chapati (3 pcs); Tawa Paratha (3 pcs); Tandoori Roti (2 pcs); Naan (1 pc); Kulcha (1 pc); Masala Puri (4 pcs)",
  },
  { en: "Dal (any 1)", hi: "दाल (कोई 1)", items: "Dal Fry; Dal Makhani; Dal Palak; Kadhi Pakoda" },
  {
    en: "Rice (any 1)",
    hi: "चावल (कोई 1)",
    items: "Steam Basmati; Jeera Rice; Green Peas Rice; Veg Pulao",
  },
  { en: "Raita (any 1)", hi: "रायता (कोई 1)", items: "Veg Raita; Boondi Raita" },
  {
    en: "Sweet (any 1)",
    hi: "मिठाई (कोई 1)",
    items: "Gulab Jamun; Rasgulla; Kheer; Pineapple Ghee Halwa",
  },
  {
    en: "Starters (Plus 1 · Gold 2 · add-on any 2)",
    hi: "स्टार्टर (प्लस 1 · गोल्ड 2 · अतिरिक्त कोई 2)",
    items: STARTERS,
  },
  {
    en: "Chinese rice / noodles (any 2)",
    hi: "चाइनीज़ राइस / नूडल्स (कोई 2)",
    items:
      "Fried Rice; Schezwan Rice; Hongkong Rice; Singapore Rice; Hakka Noodles; Schezwan Noodles; Hongkong Noodles; Singapore Noodles",
  },
  {
    en: "Chinese veg starter (any 1)",
    hi: "चाइनीज़ वेज स्टार्टर (कोई 1)",
    items:
      "Manchurian Gravy; Dry Manchurian (3 pcs); Honey Chilly Potato; Veg Chilly (3 pcs); Veg 65 (3 pcs); Veg Crispy; Spring Roll (2 pcs)",
  },
  {
    en: "Chinese paneer starter, 2 pcs (any 1)",
    hi: "चाइनीज़ पनीर स्टार्टर, 2 पीस (कोई 1)",
    items:
      "Paneer Chilly Dry; Paneer Manchurian; Paneer Crispy; Paneer 65; Paneer Garlic; Paneer Kung Pao",
  },
];

function dishChoices(lang: Lang): string {
  const title =
    lang === "en"
      ? "📝 *PICK YOUR DISHES*\nChoose as per your package and send us the list.\nKheer, pineapple ghee halwa and kadhi pakoda: Silver Plus and Gold only."
      : "📝 *अपने व्यंजन चुनें*\nअपने पैकेज के हिसाब से चुनकर सूची भेजें।\nखीर, पाइनएप्पल घी हलवा और कढ़ी पकोड़ा: सिर्फ़ सिल्वर प्लस और गोल्ड में।";
  const blocks = CHOICES.map((choice) => `*${choice[lang]}*\n${dishes(choice.items, lang, " | ")}`);
  return [title, ...blocks, FOOTER[lang]].join("\n\n");
}

const message = (id: string, title: string, build: (lang: Lang) => string): ReadyMessage => ({
  id,
  title,
  wide: true,
  text: (mode: MsgLang) =>
    mode === "both" ? `${build("en")}\n\n━━━━━━━━━━━━━━\n\n${build("hi")}` : build(mode),
});

export const DELIVERY_MESSAGES: readonly ReadyMessage[] = [
  message("delivery-promo", "Delivery Catering Offer", promo),
  message("delivery-packages", "Delivery Catering Packages", packages),
  message("delivery-prices", "Delivery Price List", priceList),
  message("delivery-sets", "Delivery Ready-made Sets", readySets),
  message("delivery-dishes", "Delivery Dish Choices", dishChoices),
];
