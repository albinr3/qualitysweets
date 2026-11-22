import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const envPath = path.join(ROOT, ".env");

const env = {};
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const idx = trimmed.indexOf("=");
    env[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, "");
  }
}

const storeHash = env.BIGCOMMERCE_STORE_HASH || process.env.BIGCOMMERCE_STORE_HASH;
const token = env.BIGCOMMERCE_ACCESS_TOKEN || process.env.BIGCOMMERCE_ACCESS_TOKEN;

if (!storeHash || !token) {
  console.error("Missing BIGCOMMERCE_STORE_HASH or BIGCOMMERCE_ACCESS_TOKEN.");
  process.exit(1);
}

// 10 Products for Batch 2: Halwas & Traditional Mithai Specialties
export const batch2Products = [
  // 1. Balushahi (ID 97)
  {
    id: 97,
    sku: "31",
    urlSlug: "balushahi",
    url: "https://qualitysweetsnj.com/balushahi/",
    canonicalName: "Balushahi",
    alternateNames: ["Badusha", "Badushah", "Bhala Shahi", "Indian Glazed Doughnut"],
    page_title: "Balushahi (Badusha) | Crispy Flaky Mithai | Quality Sweets",
    meta_description: "Traditional North Indian Balushahi pastry glazed in pure sugar syrup. Crisp on the outside, flaky and soft inside. Zero preservatives. Ships fresh across USA.",
    search_keywords: "balushahi, badusha, badushah, bhala shahi, traditional balushahi, indian glazed pastry, buy balushahi online, authentic mithai",
    price: "7.50",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/97/images/293/Balushahi__04356.1790725934.1280.1280.jpg?c=2",
    p1: "Balushahi (also known as Badusha in South India) is a beloved festive sweet crafted by layering stiff maida dough with pure ghee, pinching the center, and deep-frying very slowly over gentle heat until light, golden, and flaky. It is then dipped briefly into warm sugar syrup, creating a glistening crystalline crust while keeping the inner pastry layers soft, tender, and juicy. A one-pound box contains approximately 7 to 8 substantial pieces.",
    moatHeading: "Why Quality Sweets Balushahi Stands Apart",
    moatBullets: [
      "Pure Desi Ghee & Slow-Fried: Cooked patiently over low heat to achieve dozens of flaky, tender pastry layers.",
      "Balanced Sweetness: Glazed lightly in warm sugar syrup rather than heavy dipping, ensuring a crisp exterior and airy crumb.",
      "100% Vegetarian & Preservative-Free: Prepared fresh daily in our Iselin kitchen without eggs, preservatives, or artificial additives."
    ],
    servingTips: "Serve at room temperature or warm slightly in an oven at 250°F for 3 to 4 minutes to restore its flaky bakery crunch. Pairs exceptionally well with warm masala chai or after festive family meals.",
    storageTips: "Store in a sealed container in a cool, dry pantry for up to 7 days, or refrigerate between 38°F and 42°F for up to 14 days. Bring to room temperature before serving for the best texture.",
    faqs: [
      {
        q: "How many pieces of Balushahi come in a one-pound box?",
        a: "A one-pound box contains approximately 7 to 8 generous, flaky pieces of fresh Balushahi."
      },
      {
        q: "How does nationwide shipping work for Balushahi?",
        a: "Orders ship Monday through Wednesday in insulated thermal packaging with food-grade gel ice packs via FedEx Ground and Express to preserve bakery-fresh crispness."
      },
      {
        q: "Is Balushahi suitable for vegetarian and religious events?",
        a: "Yes, our Balushahi is 100% vegetarian, eggless, gelatin-free, and prepared under traditional purity standards suitable for pujas, Diwali, and festive family gifting."
      }
    ]
  },

  // 2. Gujia (ID 166)
  {
    id: 166,
    sku: "108",
    urlSlug: "gujia",
    url: "https://qualitysweetsnj.com/gujia/",
    canonicalName: "Gujia",
    alternateNames: ["Gujiya", "Mawa Gujiya", "Karanji", "Ghughra", "Pedakiya"],
    page_title: "Gujia (Gujiya) | Khoya & Nut Stuffed Sweet | Quality Sweets",
    meta_description: "Crisp golden Gujia filled with slow-roasted khoya, dry fruits, and green cardamom. Traditional festival sweet. 0 preservatives. Shipped fresh across the USA.",
    search_keywords: "gujia, gujiya, mawa gujiya, karanji, ghughra, holi gujiya, buy gujia online, festival sweets usa",
    price: "8.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/166/images/372/gujia__29512.1790725959.1280.1280.png?c=2",
    p1: "Gujia (traditionally spelled Gujiya or Karanji) is the quintessential Indian festival turnover, famous during Holi and Diwali. Made with a crisp, hand-crimped pastry shell of fine wheat flour, each dumpling is generously filled with freshly roasted whole-milk khoya (mawa), crushed almonds, cashews, golden raisins, and green cardamom. Golden-fried to perfection, each bite balances a crisp outer shell with a moist, aromatic nut-and-milk center. A one-pound box contains roughly 7 to 9 hand-crafted pieces.",
    moatHeading: "Why Quality Sweets Gujia Stands Apart",
    moatBullets: [
      "Freshly Roasted Whole-Milk Khoya: Prepared with pure dairy mawa, never substituted with skim milk powder or semolina fillers.",
      "Hand-Crimped Traditional Edges: Rolled and sealed by experienced halwais with an authentic braided crimp for perfect flakiness.",
      "Rich Nut Filling: Stuffed generously with crunchy chopped almonds, cashews, and fragrant green cardamom."
    ],
    servingTips: "Enjoy at room temperature, or warm gently in a conventional oven or toaster oven for 2 to 3 minutes for a freshly fried bakery aroma. Ideal for Holi festivities, Diwali celebrations, and festive tea times.",
    storageTips: "Keep in a sealed airtight container in a cool, dry spot for up to 5 days, or refrigerate at 38°F to 42°F for up to 12 days.",
    faqs: [
      {
        q: "How many pieces of Gujia are included in a one-pound box?",
        a: "Each one-pound order contains approximately 7 to 9 hand-crimped, khoya-stuffed Gujias."
      },
      {
        q: "Is this dry Gujia or syrup-dipped (Chashni) Gujia?",
        a: "This is traditional dry Gujia (Sukha Gujiya) with a crisp, non-sticky pastry crust and rich moist khoya-and-nut interior, ensuring ideal texture during nationwide delivery."
      },
      {
        q: "How are Gujias packaged for shipping across the United States?",
        a: "Gujias are placed in sturdy food-grade protective compartments, packed with gel ice packs in insulated thermal coolers, and dispatched via FedEx Monday through Wednesday."
      }
    ]
  },

  // 3. Malai Peda (ID 86)
  {
    id: 86,
    sku: "20",
    urlSlug: "malai-peda",
    url: "https://qualitysweetsnj.com/malai-peda/",
    canonicalName: "Malai Peda",
    alternateNames: ["Doodh Peda", "Mathura Peda", "Khoya Peda", "Milk Peda"],
    page_title: "Malai Peda (Doodh Peda) | Fresh Milk Sweet | Quality Sweets",
    meta_description: "Creamy Malai Peda crafted from simmered whole milk and green cardamom. Traditional melt-in-mouth texture with zero preservatives. Shipped fresh across the USA.",
    search_keywords: "malai peda, doodh peda, mathura peda, khoya peda, milk peda, buy peda online, indian milk sweets, authentic peda nj",
    price: "9.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/86/images/331/Kadam_Keer__46637.1790725929.1280.1280.jpg?c=2",
    p1: "Malai Peda is an iconic milk fudge from the royal sweetmakers of Northern and Western India. Fresh whole milk is simmered in wide iron kadhais for hours until it reduces to rich, concentrated malai and velvety khoya. Seasoned with aromatic green cardamom and stamped into traditional discs, each piece delivers a soft, melt-in-the-mouth texture with pure dairy sweetness. A one-pound box contains approximately 12 to 14 freshly molded pedas.",
    moatHeading: "Why Quality Sweets Malai Peda Stands Apart",
    moatBullets: [
      "Hours of Slow Reduction: Made from continuous slow-simmered whole milk cream without shortcuts or artificial thickeners.",
      "Pure Cardamom Flavor: Spiced solely with freshly crushed green cardamom seeds and pure cane sugar.",
      "Pure Vegetarian Purity: Prepared without gelatin, eggs, or preservatives, adhering to traditional sacred sweet standards."
    ],
    servingTips: "Serve at cool room temperature. Its delicate dairy richness makes it an essential offering for Janmashtami, Raksha Bandhan, Ganesh Puja, and family gatherings.",
    storageTips: "Store in the refrigerator between 38°F and 42°F in an airtight container. Stays fresh for up to 12 to 15 days.",
    faqs: [
      {
        q: "How many Malai Pedas are in a one-pound box?",
        a: "A one-pound box includes approximately 12 to 14 traditional stamped pedas."
      },
      {
        q: "Does Malai Peda contain nuts?",
        a: "Traditional Malai Peda is prepared purely with whole milk, sugar, and cardamom. It is nut-free in its core dough, though prepared in a facility that handles almonds, cashews, and pistachios."
      },
      {
        q: "How is freshness preserved during shipping?",
        a: "Pedas are hermetically packaged and shipped in insulated boxes with cold gel packs via FedEx Express and Ground, shipping Monday through Wednesday."
      }
    ]
  },

  // 4. Kesar Peda (ID 150)
  {
    id: 150,
    sku: "90",
    urlSlug: "kesar-peda",
    url: "https://qualitysweetsnj.com/kesar-peda/",
    canonicalName: "Kesar Peda",
    alternateNames: ["Saffron Peda", "Kesar Doodh Peda", "Mawa Peda", "Kesari Peda"],
    page_title: "Kesar Peda | Saffron Infused Milk Fudge | Quality Sweets",
    meta_description: "Golden Kesar Peda made with slow-cooked khoya, pure saffron strands, and green cardamom. Zero preservatives. Handcrafted daily and shipped fresh in the USA.",
    search_keywords: "kesar peda, saffron peda, kesar doodh peda, mawa peda, kesari peda, buy kesar peda online, indian festive sweets",
    price: "7.50",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/150/images/348/kesar_peda__73796.1790725953.1280.1280.jpg?c=2",
    p1: "Kesar Peda combines the rich, buttery texture of slow-cooked whole-milk khoya with the unmistakable floral aroma and golden hue of real saffron strands (kesar). Cooked slowly to a dense, fudgy consistency and spiced with cardamom, each golden medallion is hand-pressed and garnished with pistachios. A festive favorite across India, one pound yields roughly 12 to 14 golden pedas.",
    moatHeading: "Why Quality Sweets Kesar Peda Stands Apart",
    moatBullets: [
      "Real Kashmiri Saffron: Infused with steeped saffron threads for natural golden color and authentic floral fragrance, never artificial yellow dyes.",
      "Rich Slow-Cooked Khoya: Made from whole milk reduced over low flame, delivering a velvety, authentic fudge texture.",
      "Freshly Handcrafted: Rolled and pressed daily in small batches in our Iselin, NJ confectionery."
    ],
    servingTips: "Enjoy slightly chilled or at room temperature alongside a cup of hot green tea or masala chai. Perfect as prasad for temple functions and auspicious celebrations.",
    storageTips: "Keep refrigerated in an airtight container at 38°F to 42°F. Retains peak flavor and texture for up to 14 days.",
    faqs: [
      {
        q: "How many pieces of Kesar Peda are in a one-pound box?",
        a: "A standard one-pound box contains approximately 12 to 14 freshly molded saffron pedas."
      },
      {
        q: "Are artificial food colorings used in Kesar Peda?",
        a: "No, our signature golden color and aroma come from genuine steeped saffron threads and pure dairy khoya."
      },
      {
        q: "Can Kesar Peda be shipped across the US?",
        a: "Yes, we ship nationwide Monday through Wednesday using insulated coolers and ice gel packs via FedEx to ensure cold delivery."
      }
    ]
  },

  // 5. White Peda (ID 102)
  {
    id: 102,
    sku: "36",
    urlSlug: "white-peda",
    url: "https://qualitysweetsnj.com/white-peda/",
    canonicalName: "White Peda",
    alternateNames: ["Plain Peda", "Sada Peda", "Doodh Peda", "Traditional Mawa Peda"],
    page_title: "White Peda (Plain Peda) | Classic Mawa Sweet | Quality Sweets",
    meta_description: "Authentic White Peda prepared with fresh reduced milk mawa and fragrant cardamom. Pure traditional recipe without preservatives. Shipped fresh across the USA.",
    search_keywords: "white peda, plain peda, sada peda, doodh peda, traditional peda, buy white peda online, mawa peda sweets",
    price: "7.50",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/102/images/298/white_peda__12126.1790725935.1280.1280.jpg?c=2",
    p1: "White Peda (also known as Sada Peda or Plain Doodh Peda) is the benchmark of classical Indian confectionery. Made simply with fresh milk reduced slowly into pale, pristine mawa, cane sugar, and a delicate touch of ground green cardamom. Smooth, velvety, and subtly sweet, it highlights the natural richness of fresh dairy without overpowering spices or food coloring. A one-pound box contains approximately 12 to 14 pieces.",
    moatHeading: "Why Quality Sweets White Peda Stands Apart",
    moatBullets: [
      "100% Whole Milk Mawa: Made by gently reducing dairy milk to maintain its clean, pale white color and pure milky taste.",
      "Moderate Sweetness: Perfectly balanced sugar level so the natural sweetness of reduced milk shines through.",
      "Traditional Recipe: Zero starch, zero milk powder additives, and zero chemical preservatives."
    ],
    servingTips: "Serve at room temperature. Its subtle dairy flavor pairs wonderfully with savory snacks like sev and mathi, making it a classic teatime and puja sweet.",
    storageTips: "Store in an airtight container in the refrigerator between 38°F and 42°F. Best enjoyed within 12 to 15 days.",
    faqs: [
      {
        q: "What makes White Peda different from Brown or Mathura Peda?",
        a: "White Peda is cooked over lower heat to prevent caramelization of the milk solids, preserving its pale color and fresh, milky flavor profile."
      },
      {
        q: "How many pieces are included in a one-pound box?",
        a: "A one-pound box contains roughly 12 to 14 individual White Pedas."
      },
      {
        q: "How does shipping work for White Peda?",
        a: "We pack all dairy sweets in insulated containers with temperature-stabilizing ice packs and dispatch via FedEx Monday through Wednesday."
      }
    ]
  },

  // 6. Jalebi (ID 90)
  {
    id: 90,
    sku: "24",
    urlSlug: "jalebi",
    url: "https://qualitysweetsnj.com/jalebi/",
    canonicalName: "Jalebi",
    alternateNames: ["Jilapi", "Jalebee", "Crispy Thin Desi Ghee Jalebi", "Zulbia"],
    page_title: "Fresh Jalebi | Crispy Pure Desi Ghee Sweet | Quality Sweets",
    meta_description: "Crisp spiral Jalebi made from fermented batter, fried in pure desi ghee, and dipped in saffron syrup. Zero preservatives. Handcrafted fresh in Iselin, NJ.",
    search_keywords: "jalebi, jilapi, jalebee, fresh jalebi online, desi ghee jalebi, crispy jalebi nj, indian sweets shipping, authentic jalebi",
    price: "12.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/90/images/284/Jalebi__80913.1790725931.1280.1280.jpg?c=2",
    p1: "Jalebi is India's most celebrated street and celebration sweet. Prepared from a naturally fermented wheat and chickpea flour batter, it is piped into concentric spirals directly into bubbling pure desi ghee, then immediately transferred to warm saffron-and-cardamom syrup. The result is an irresistible combination of a crisp, crunchy shell and hot, fragrant syrup bursting in every bite. A one-pound box contains roughly 14 to 18 crispy golden spirals.",
    moatHeading: "Why Quality Sweets Jalebi Stands Apart",
    moatBullets: [
      "Fried in 100% Pure Desi Ghee: Delivers an authentic nutty richness and crispness that vegetable oils simply cannot match.",
      "Traditional Fermented Batter: Cultured naturally for that subtle, signature tang that balances the sweet saffron syrup.",
      "Freshly Hand-Piped Daily: Piped directly into kadhais by master sweetmakers at our Oak Tree Road counter in Iselin."
    ],
    servingTips: "For the ultimate experience, warm Jalebis in an oven or air fryer at 300°F for 2 to 3 minutes until sizzling crisp (avoid microwaving to retain crunch). Serve warm with creamy rabdi, hot milk, or alongside fresh savory samosas.",
    storageTips: "Best enjoyed fresh. Store in a dry, ventilated box at room temperature for up to 3 days, or refrigerate for up to 7 days and reheat in an oven before serving.",
    faqs: [
      {
        q: "How should I reheat Jalebi to make it crispy again after delivery?",
        a: "Reheat in a preheated oven or toaster oven at 300°F (150°C) for 2 to 3 minutes. Do not use a microwave, as it softens the crisp spiral exterior."
      },
      {
        q: "Is this Jalebi prepared in pure desi ghee or vegetable oil?",
        a: "Quality Sweets Jalebi is fried exclusively in pure desi ghee, providing the authentic traditional flavor and texture celebrated across India."
      },
      {
        q: "Can Jalebi be shipped nationwide?",
        a: "Yes, we ship freshly prepared Jalebis Monday through Wednesday via FedEx Ground and Express in protective bakery containers with insulated packaging."
      }
    ]
  },

  // 7. Maysore Pak (ID 95)
  {
    id: 95,
    sku: "29",
    urlSlug: "maysore-pak",
    url: "https://qualitysweetsnj.com/maysore-pak/",
    canonicalName: "Maysore Pak",
    alternateNames: ["Mysore Pak", "Maysore Pak", "Mysuru Paaka", "Ghee Mysore Pak", "Royal Besan Sweet"],
    page_title: "Mysore Pak (Maysore Pak) | Pure Ghee Mithai | Quality Sweets",
    meta_description: "Royal Mysore Pak prepared from roasted gram flour, pure desi ghee, and sugar. Fragrant melt-in-mouth crumb with zero preservatives. Ships fresh across the USA.",
    search_keywords: "mysore pak, maysore pak, mysuru paaka, ghee mysore pak, south indian sweets, buy mysore pak online, besan ghee sweet",
    price: "7.50",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/95/images/290/Maysore_Pak__60448.1790725933.1280.1280.jpg?c=2",
    p1: "Originating in the royal kitchens of the Mysore Palace in Karnataka, Mysore Pak is one of South India's greatest confectionery triumphs. Made by combining roasted gram flour (besan), caramelized sugar syrup, and generous pourings of sizzling pure desi ghee, it develops a distinctive aerated, porous texture that gently melts on the tongue with a warm cardamom finish. One pound contains roughly 10 to 12 golden rectangular fudge blocks.",
    moatHeading: "Why Quality Sweets Mysore Pak Stands Apart",
    moatBullets: [
      "Pure Desi Ghee Craftsmanship: Prepared with generous amounts of clarified butter, achieving the authentic porous texture and roasted aroma.",
      "Finely Sifted Gram Flour: Slow-roasted to remove raw starch while preserving a velvety, crumbly bite.",
      "100% Vegetarian Purity: Free from preservatives, artificial flavorings, and fillers."
    ],
    servingTips: "Serve at room temperature. Its rich ghee essence makes it a centerpiece sweet for Diwali, Navratri, weddings, and South Indian festive celebrations.",
    storageTips: "Store in an airtight container at room temperature in a cool, dry place for up to 14 days, or refrigerate for up to 21 days.",
    faqs: [
      {
        q: "Is this soft Mysore Pak or traditional porous Mysore Pak?",
        a: "Our recipe balances the classic airy honeycomb texture with a tender crumb that melts easily without being overly hard or greasy."
      },
      {
        q: "How many pieces come in a one-pound box?",
        a: "A one-pound box contains approximately 10 to 12 thick rectangular pieces of Mysore Pak."
      },
      {
        q: "How is Mysore Pak packaged for nationwide delivery?",
        a: "Boxes are sealed in food-grade packaging with insulated thermal wrapping and cold packs, dispatched Monday through Wednesday via FedEx."
      }
    ]
  },

  // 8. Kala Jamun (ID 101)
  {
    id: 101,
    sku: "35",
    urlSlug: "kala-jamun",
    url: "https://qualitysweetsnj.com/kala-jamun/",
    canonicalName: "Kala Jamun",
    alternateNames: ["Black Jamun", "Kalo Jam", "Dark Khoya Gulab Jamun", "Fried Mawa Jamun"],
    page_title: "Kala Jamun (Black Jamun) | Rich Khoya Sweet | Quality Sweets",
    meta_description: "Caramelized Kala Jamun crafted from rich mawa dough and soaked in rose cardamom syrup. Firmer crust and decadent center. Zero preservatives. Ships across USA.",
    search_keywords: "kala jamun, black jamun, kalo jam, dark gulab jamun, khoya kala jamun, buy kala jamun online, authentic indian sweets",
    price: "8.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/101/images/296/Kala_Jamoon__05636.1790725935.1280.1280.jpg?c=2",
    p1: "Kala Jamun (often called Black Jamun or Kalo Jam) is the darker, deeper-flavored cousin of traditional Gulab Jamun. Hand-rolled from condensed milk khoya and a touch of paneer, these dumplings are slow-fried over low heat until the milk sugars caramelize into an ebony, slightly firmer crust. Once steeped in warm rose-and-cardamom sugar syrup, the interior remains soft, spongy, and deeply aromatic. One pound contains approximately 8 to 10 plump pieces.",
    moatHeading: "Why Quality Sweets Kala Jamun Stands Apart",
    moatBullets: [
      "Natural Milk Caramelization: The dark exterior is achieved naturally through patient, gentle frying, never artificial black food dyes.",
      "Double Texture Experience: Distinctive slightly firm outer crust with a meltingly soft, juicy khoya center.",
      "Fragrant Syrup Infusion: Soaked in pure cane sugar syrup infused with green cardamom and rose water."
    ],
    servingTips: "Warm for 10 to 15 seconds in the microwave and serve with a scoop of vanilla ice cream, or enjoy chilled as a rich traditional dessert.",
    storageTips: "Keep refrigerated in syrup between 38°F and 42°F in an airtight container. Stays fresh and juicy for up to 14 days.",
    faqs: [
      {
        q: "How is Kala Jamun different from standard Gulab Jamun?",
        a: "Kala Jamun is fried longer at a controlled temperature to caramelize the outer khoya sugars, giving it a distinctive dark mahogany color, slightly firmer bite, and richer roasted flavor."
      },
      {
        q: "How many pieces are in a one-pound box?",
        a: "Each one-pound box contains about 8 to 10 generous Kala Jamuns packed with syrup."
      },
      {
        q: "How does shipping work for syrup-based sweets?",
        a: "Jamuns are packed in leak-resistant, sealed food containers with insulated coolers and gel ice packs, shipped Monday through Wednesday via FedEx."
      }
    ]
  },

  // 9. Angoori Gulab Jamun (ID 128)
  {
    id: 128,
    sku: "63",
    urlSlug: "angoori-gulab-jamun",
    url: "https://qualitysweetsnj.com/angoori-gulab-jamun/",
    canonicalName: "Angoori Gulab Jamun",
    alternateNames: ["Angoori Jamun", "Mini Gulab Jamun", "Cocktail Jamun", "Small Gulab Jamun"],
    page_title: "Angoori Gulab Jamun | Mini Saffron Syrup Jamuns | Quality Sweets",
    meta_description: "Bite-sized Angoori Gulab Jamuns crafted from fresh khoya and soaked in warm rose-cardamom syrup. Perfect for parties and desserts. Shipped fresh across the USA.",
    search_keywords: "angoori gulab jamun, angoori jamun, mini gulab jamun, cocktail jamun, small gulab jamun, party mithai, buy gulab jamun online",
    price: "7.50",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/128/images/324/Angoori_gulab_jamoon__28646.1790725945.1280.1280.jpg?c=2",
    p1: "Angoori Gulab Jamuns take their name from \"Angoor\" (the Hindi word for grapes), referring to their charming bite-sized shape. Rolled by hand from fresh whole-milk khoya and gently golden-fried, these miniature dumplings absorb warm saffron, cardamom, and rose syrup right to their center. Their small size makes them especially juicy, tender, and ideal for dessert platters. A one-pound container holds approximately 20 to 25 bite-sized jamuns.",
    moatHeading: "Why Quality Sweets Angoori Gulab Jamun Stands Apart",
    moatBullets: [
      "100% Khoya Dough: Rolled from pure dairy mawa without breadcrumbs, gelatin, or chemical softeners.",
      "Perfect Bite Size: Maximizes syrup absorption for an exceptionally juicy and consistent texture throughout.",
      "Ideal for Catering & Parfaits: The preferred choice for wedding dessert tables, rabdi pairings, and festive sweet shots."
    ],
    servingTips: "Serve warm layered over cold rabdi, spooned alongside vanilla kulfi, or enjoyed by the spoonful at room temperature. Warm gently for 10 seconds before serving.",
    storageTips: "Store refrigerated in their sealed syrup tub between 38°F and 42°F for up to 14 days.",
    faqs: [
      {
        q: "How many Angoori Gulab Jamuns come in a one-pound container?",
        a: "A one-pound order contains approximately 20 to 25 delicate miniature pieces in sweet syrup."
      },
      {
        q: "Can Angoori Jamuns be paired with other desserts?",
        a: "Yes, they are famous when served atop chilled Rabdi (Angoori Rabdi), with ice cream, or as toppings on Indian dessert platters."
      },
      {
        q: "How are they packaged to avoid syrup leaks during FedEx shipping?",
        a: "They are sealed in heavy-duty food tubs, taped securely, packed in insulated thermal liners with gel ice packs, and shipped Monday through Wednesday."
      }
    ]
  },

  // 10. Petha (ID 137)
  {
    id: 137,
    sku: "72",
    urlSlug: "petha",
    url: "https://qualitysweetsnj.com/petha/",
    canonicalName: "Petha",
    alternateNames: ["Agra Petha", "Dry Petha", "Candied Ash Gourd", "Winter Melon Sweet"],
    page_title: "Agra Petha (Dry Petha) | Candied Ash Gourd | Quality Sweets",
    meta_description: "Authentic Agra Petha made from tender winter melon simmered in aromatic sugar syrup. Translucent, delicately sweet, and fat-free. Shipped fresh across the USA.",
    search_keywords: "petha, agra petha, dry petha, candied ash gourd, winter melon sweet, authentic petha online, buy petha usa",
    price: "6.50",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/137/images/330/Petha__98517.1790725948.1280.1280.jpg?c=2",
    p1: "Agra Petha is one of India's oldest and most unique traditional confections, made famous in the city of the Taj Mahal. Prepared from fresh ash gourd (winter melon or white pumpkin), the melon chunks are soaked in purified water, cooked in pure cane sugar syrup, and flavored with delicate rose and kewra essence. The result is a translucent, crystal-like candy with a soft, juicy crunch that is naturally fat-free. A one-pound box contains approximately 10 to 12 pieces.",
    moatHeading: "Why Quality Sweets Agra Petha Stands Apart",
    moatBullets: [
      "Fresh Ash Gourd Selection: Made using tender, mature winter melons for the signature juicy, fibrous crunch.",
      "Naturally Fat-Free: A pure vegetable-based confection cooked solely with melon, sugar, and natural floral essences.",
      "Delicate Kewra & Rose Aroma: Infused with traditional botanical extracts without synthetic chemical flavorings."
    ],
    servingTips: "Serve chilled directly from the refrigerator for a crisp, refreshing, and light treat. An excellent digestive sweet after rich festive meals.",
    storageTips: "Keep in an airtight container in the refrigerator between 38°F and 42°F. Retains peak juicy texture for up to 21 days.",
    faqs: [
      {
        q: "What vegetable is Petha made from?",
        a: "Petha is crafted from fresh Ash Gourd (Benincasa hispida), also known as winter melon, white pumpkin, or safed petha."
      },
      {
        q: "How many pieces of Petha are in a one-pound box?",
        a: "A one-pound box contains approximately 10 to 12 generously sized, rectangular translucent petha pieces."
      },
      {
        q: "How does Petha ship nationwide across the United States?",
        a: "Petha is packaged in food-grade sealed cartons, packed with thermal insulation and gel packs, and dispatched Monday through Wednesday via FedEx."
      }
    ]
  }
];

export function buildDescriptionHtml(p) {
  const schemaObj = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${p.url}#product`,
    "name": p.canonicalName,
    "alternateName": p.alternateNames,
    "url": p.url,
    "image": p.image,
    "description": p.meta_description,
    "sku": p.sku,
    "category": "Traditional Mithai",
    "brand": {
      "@type": "Brand",
      "name": "Quality Sweets"
    },
    "suitableForDiet": "https://schema.org/VegetarianDiet",
    "offers": {
      "@type": "Offer",
      "url": p.url,
      "priceCurrency": "USD",
      "price": p.price,
      "priceValidUntil": "2027-12-31",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "seller": {
        "@type": "Organization",
        "name": "Quality Sweets"
      },
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "shippingRate": {
          "@type": "MonetaryAmount",
          "value": "Calculated at checkout",
          "currency": "USD"
        },
        "shippingDestination": {
          "@type": "DefinedRegion",
          "addressCountry": "US"
        },
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "handlingTime": {
            "@type": "QuantitativeValue",
            "minValue": 0,
            "maxValue": 2,
            "unitCode": "d"
          },
          "transitTime": {
            "@type": "QuantitativeValue",
            "minValue": 1,
            "maxValue": 4,
            "unitCode": "d"
          }
        }
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "US",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 2,
        "returnMethod": "https://schema.org/ReturnByMail",
        "returnFees": "https://schema.org/FreeReturn"
      }
    }
  };

  const bulletsHtml = p.moatBullets.map(b => {
    const parts = b.split(":");
    if (parts.length >= 2) {
      return `      <li style="margin-bottom: 6px;"><strong>${parts[0].trim()}:</strong> ${parts.slice(1).join(":").trim()}</li>`;
    }
    return `      <li style="margin-bottom: 6px;">${b}</li>`;
  }).join("\n");

  const faqsHtml = p.faqs.map(f => `    <details style="margin-bottom: 8px; font-size: 13.5px; cursor: pointer;">
      <summary style="font-weight: bold; color: #4a0e17; padding: 4px 0;">${f.q}</summary>
      <p style="margin: 6px 0 0 16px; color: #555; line-height: 1.5;">${f.a}</p>
    </details>`).join("\n");

  return `<div class="qs-product-content-wrapper" style="font-family: inherit; line-height: 1.6; color: #333;">
  <p style="font-size: 15px; margin-bottom: 16px;">
    ${p.p1}
  </p>

  <div style="background: #fdfbf7; border: 1px solid #ebdcc5; border-radius: 8px; padding: 14px 18px; margin: 18px 0;">
    <h3 style="color: #7a1526; font-size: 16px; margin: 0 0 10px 0; font-family: 'Marcellus', Georgia, serif;">${p.moatHeading}</h3>
    <ul style="margin: 0; padding-left: 20px; font-size: 13.5px; color: #4a0e17;">
${bulletsHtml}
    </ul>
  </div>

  <h3 style="color: #7a1526; font-size: 16px; margin-top: 20px; font-family: 'Marcellus', Georgia, serif;">Serving &amp; Reheating Tips</h3>
  <p style="font-size: 14px; margin-bottom: 16px;">
    ${p.servingTips}
  </p>

  <h3 style="color: #7a1526; font-size: 16px; margin-top: 20px; font-family: 'Marcellus', Georgia, serif;">Storage &amp; Freshness</h3>
  <p style="font-size: 14px; margin-bottom: 16px;">
    ${p.storageTips}
  </p>

  <div style="margin-top: 22px; border-top: 1px dashed #d4af37; padding-top: 14px;">
    <h3 style="color: #7a1526; font-size: 15px; margin-bottom: 8px; font-family: 'Marcellus', Georgia, serif;">Frequently Asked Questions</h3>
${faqsHtml}
  </div>
</div>

<script type="application/ld+json" id="qs-schema-product-${p.id}-v2">
${JSON.stringify(schemaObj, null, 2)}
</script>
`;
}

async function run() {
  const isApply = process.argv.includes("--apply");
  console.log(`=== PDP SEO BATCH 2 DEPLOYMENT (${isApply ? "LIVE APPLY" : "DRY RUN"}) ===\n`);

  const backupDir = path.join(ROOT, "scripts", "backups");
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  for (let i = 0; i < batch2Products.length; i++) {
    const p = batch2Products[i];
    console.log(`[${i + 1}/${batch2Products.length}] Processing Product ID ${p.id} (${p.canonicalName})...`);

    // Fetch current product for backup
    const getRes = await fetch(`https://api.bigcommerce.com/stores/${storeHash}/v3/catalog/products/${p.id}`, {
      headers: { "X-Auth-Token": token, "Accept": "application/json" }
    });

    if (!getRes.ok) {
      console.error(`  ERROR fetching Product ID ${p.id}: ${getRes.status} ${getRes.statusText}`);
      continue;
    }

    const currentProd = (await getRes.json()).data;
    const backupFile = path.join(backupDir, `product-${p.id}-before-pdp-seo-batch2-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
    fs.writeFileSync(backupFile, JSON.stringify(currentProd, null, 2), "utf8");
    console.log(`  Backup saved: ${path.basename(backupFile)}`);

    const newDescription = buildDescriptionHtml(p);

    const payload = {
      page_title: p.page_title,
      meta_description: p.meta_description,
      search_keywords: p.search_keywords,
      description: newDescription
    };

    console.log(`  Page Title: "${payload.page_title}" (${payload.page_title.length} ch)`);
    console.log(`  Meta Desc:  "${payload.meta_description}" (${payload.meta_description.length} ch)`);
    console.log(`  Keywords:   "${payload.search_keywords}"`);
    console.log(`  Desc Length: ${payload.description.length} ch`);

    if (isApply) {
      const putRes = await fetch(`https://api.bigcommerce.com/stores/${storeHash}/v3/catalog/products/${p.id}`, {
        method: "PUT",
        headers: {
          "X-Auth-Token": token,
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!putRes.ok) {
        const errText = await putRes.text();
        console.error(`  ERROR updating Product ID ${p.id}: ${putRes.status} - ${errText}`);
      } else {
        const updated = (await putRes.json()).data;
        console.log(`  SUCCESS! Product ID ${p.id} updated live. Modified: ${updated.date_modified}`);
      }
    } else {
      console.log(`  DRY RUN - No changes applied to BigCommerce.`);
    }

    console.log("------------------------------------------------------------");
  }

  if (!isApply) {
    console.log("\nDry run completed! To apply live to BigCommerce, run:");
    console.log("node scripts/deploy_pdp_batch_2.js --apply");
  } else {
    console.log("\nAll 10 Batch 2 products have been successfully updated in BigCommerce!");
  }
}

if (process.argv[1] && process.argv[1].endsWith("deploy_pdp_batch_2.js")) {
  run().catch(console.error);
}
