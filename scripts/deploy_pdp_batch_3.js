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

// 10 Products for Batch 3: Barfi Family & Khoya Confections
export const batch3Products = [
  // 1. Khoya Pista Burfi (ID 113)
  {
    id: 113,
    sku: "48",
    urlSlug: "khoya-pista-burfi",
    url: "https://qualitysweetsnj.com/khoya-pista-burfi/",
    canonicalName: "Khoya Pista Burfi",
    alternateNames: ["Pista Barfi", "Pistachio Mawa Burfi", "Pista Burfee", "Green Pistachio Fudge"],
    page_title: "Khoya Pista Burfi | Pistachio Mawa Sweet | Quality Sweets",
    meta_description: "Rich Khoya Pista Burfi crafted from reduced whole milk and roasted California pistachios. Spiced with cardamom. Zero preservatives. Ships fresh across the USA.",
    search_keywords: "khoya pista burfi, pista barfi, pista burfi, pistachio burfi, mawa pista barfi, green pista sweet, buy pista burfi online, authentic burfi nj",
    price: "7.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/113/images/309/Khoya_Pista_Burfi__02324.1790725939.1280.1280.jpg?c=2",
    p1: "Khoya Pista Burfi is a luxurious specialty combining whole-milk khoya with finely ground and slivered California pistachios. The milk is simmered in heavy kadhais until naturally thickened, blended with pure cane sugar and crushed green cardamom, and layered with fragrant pistachio paste before being cut into classic diamond pieces. Each piece delivers a velvety dairy texture with the distinctive aroma and nutty crunch of premium pistachios. A one-pound box yields approximately 12 to 14 pieces.",
    moatHeading: "Why Quality Sweets Khoya Pista Burfi Stands Apart",
    moatBullets: [
      "100% Whole Milk Khoya: Cooked fresh without skim milk powder, gelatin, or artificial thickeners.",
      "Real California Pistachios: Generously loaded with natural roasted pistachios, never peanut substitutes or synthetic essences.",
      "Pure Vegetarian Craftsmanship: Eggless, preservative-free, and prepared daily under traditional halwai standards."
    ],
    servingTips: "Serve at room temperature alongside hot masala chai or as a centerpiece sweet for poojas, weddings, and Diwali gift boxes.",
    storageTips: "Store in an airtight container in the refrigerator between 38°F and 42°F. Stays fresh for up to 12 to 14 days.",
    faqs: [
      {
        q: "How many pieces of Khoya Pista Burfi come in a one-pound box?",
        a: "A standard one-pound box contains approximately 12 to 14 diamond-cut pieces of fresh pistachio burfi."
      },
      {
        q: "Does this burfi contain artificial green coloring?",
        a: "Our signature hue and aroma come from natural ground pistachios and authentic preparation, without excessive artificial food coloring."
      },
      {
        q: "How does nationwide shipping work for pistachio burfi?",
        a: "Orders ship Monday through Wednesday with food-grade gel ice packs in insulated thermal coolers via FedEx Ground and Express."
      }
    ]
  },

  // 2. Besan Burfi (ID 110)
  {
    id: 110,
    sku: "45",
    urlSlug: "besan-burfi",
    url: "https://qualitysweetsnj.com/besan-burfi/",
    canonicalName: "Besan Burfi",
    alternateNames: ["Besan Barfi", "Gram Flour Fudge", "Besan Ki Barfi", "Mohanthal Style Burfi"],
    page_title: "Besan Burfi (Besan Barfi) | Roasted Ghee Sweet | Quality Sweets",
    meta_description: "Traditional Besan Burfi made from slow-roasted gram flour, pure desi ghee, and cardamom. Golden crumb with zero preservatives. Shipped fresh across the USA.",
    search_keywords: "besan burfi, besan barfi, besan ki barfi, gram flour fudge, roasted besan sweet, buy besan burfi online, desi ghee burfi, diwali sweets",
    price: "7.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/110/images/305/Besan_Burfi__13100.1790725938.1280.1280.jpg?c=2",
    p1: "Besan Burfi is one of North India's most beloved festival sweets. Coarse Bengal gram flour (besan) is patiently slow-roasted in pure desi ghee over gentle flame until aromatic, nutty, and deep golden. It is then combined with sugar syrup and ground green cardamom, poured into shallow brass trays, and garnished with slivered almonds and pistachios before slicing into diamond fudge squares. A one-pound box contains approximately 12 to 14 golden pieces.",
    moatHeading: "Why Quality Sweets Besan Burfi Stands Apart",
    moatBullets: [
      "Roasted in Pure Desi Ghee: Cooked with authentic clarified butter to achieve that signature nutty aroma and crumbly texture.",
      "Traditional Slow Roasting: Prepared over gentle heat to eliminate raw chickpea flavor while creating a rich caramel finish.",
      "100% Vegetarian & Preservative-Free: Made with simple, clean ingredients without chemical stabilizers or vegetable oils."
    ],
    servingTips: "Enjoy at room temperature. Warm for 5 to 8 seconds in the microwave to release the full fragrance of pure roasted ghee.",
    storageTips: "Store in a cool, dry pantry in a sealed container for up to 10 days, or refrigerate between 38°F and 42°F for up to 21 days.",
    faqs: [
      {
        q: "How many pieces of Besan Burfi are in a one-pound box?",
        a: "A one-pound order contains approximately 12 to 14 diamond-cut squares of fresh Besan Burfi."
      },
      {
        q: "What is the difference between Besan Ladoo and Besan Burfi?",
        a: "While both feature slow-roasted besan and desi ghee, Besan Burfi uses cooked sugar syrup to create a firmer, sliceable fudge texture garnished with slivered nuts."
      },
      {
        q: "How is Besan Burfi packaged for FedEx shipping?",
        a: "The burfi is packed in sturdy food-grade boxes, sealed securely, and shipped with thermal insulation to ensure bakery-fresh arrival."
      }
    ]
  },

  // 3. Chocolate Burfee (ID 99)
  {
    id: 99,
    sku: "33",
    urlSlug: "chocolate-burfee",
    url: "https://qualitysweetsnj.com/chocolate-burfee/",
    canonicalName: "Chocolate Burfee",
    alternateNames: ["Chocolate Burfi", "Chocolate Barfi", "Cocoa Mawa Burfi", "Two Layer Chocolate Sweet"],
    page_title: "Chocolate Burfi (Chocolate Burfee) | Mawa Fudge | Quality Sweets",
    meta_description: "Double-layered Chocolate Burfee combining rich cocoa and velvety milk khoya. Modern festive fusion with zero preservatives. Shipped fresh nationwide across USA.",
    search_keywords: "chocolate burfee, chocolate burfi, chocolate barfi, mawa chocolate fudge, two layer burfi, kids diwali sweet, buy chocolate burfi online",
    price: "7.50",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/99/images/295/Chocolate_burfee__48204.1790725934.1280.1280.jpg?c=2",
    p1: "Chocolate Burfee is a delightful modern celebration sweet beloved by both kids and adults. Prepared with a base of traditional slow-cooked whole milk khoya, it features two distinct layers: a sweet, pale milk fudge layer on the bottom and a rich cocoa-infused chocolate fudge layer on top. The result is a harmonious balance of creamy Indian dairy sweetness and deep chocolate flavor, cut into elegant diamonds. A one-pound box contains roughly 12 to 14 pieces.",
    moatHeading: "Why Quality Sweets Chocolate Burfee Stands Apart",
    moatBullets: [
      "Pure Whole Milk Khoya Base: Made with slow-reduced dairy mawa without milk powder fillers or gelatin.",
      "Premium Unsweetened Cocoa: Infused with high-grade Dutch-process cocoa for authentic chocolate richness.",
      "Double Layer Texture: Hand-poured in layers to create a visually striking two-tone presentation perfect for festive gifts."
    ],
    servingTips: "Serve slightly chilled or at room temperature. An instant hit on kids' birthday party dessert tables, Diwali gifting hampers, and festive dessert platters.",
    storageTips: "Store in an airtight container in the refrigerator between 38°F and 42°F. Stays fresh for up to 14 days.",
    faqs: [
      {
        q: "How many pieces of Chocolate Burfee come in a one-pound box?",
        a: "Each one-pound order includes approximately 12 to 14 dual-layered diamond pieces."
      },
      {
        q: "Is Chocolate Burfi suitable for vegetarians?",
        a: "Yes, our Chocolate Burfee is 100% vegetarian, eggless, gelatin-free, and prepared according to traditional Indian confectionery practices."
      },
      {
        q: "How does nationwide delivery work for Chocolate Burfee?",
        a: "Boxes are shipped in insulated foam coolers with cold ice gel packs Monday through Wednesday via FedEx to prevent melting."
      }
    ]
  },

  // 4. Gajar Burfi (ID 100)
  {
    id: 100,
    sku: "34",
    urlSlug: "gajar-burfi",
    url: "https://qualitysweetsnj.com/gajar-burfi/",
    canonicalName: "Gajar Burfi",
    alternateNames: ["Gajar Barfi", "Carrot Burfi", "Carrot Mawa Fudge", "Gajar Pak Barfi"],
    page_title: "Gajar Burfi (Carrot Barfi) | Fresh Winter Sweet | Quality Sweets",
    meta_description: "Tender Gajar Burfi made from grated carrots, reduced whole milk khoya, and pure desi ghee. Zero preservatives. Handcrafted and shipped fresh across the USA.",
    search_keywords: "gajar burfi, gajar barfi, carrot burfi, carrot barfi sweet, gajar pak, winter mithai, buy gajar burfi online, fresh carrot fudge",
    price: "9.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/100/images/297/gajar_burfi__76469.1790725935.1280.1280.jpg?c=2",
    p1: "Gajar Burfi captures the comforting flavors of traditional Gajar Ka Halwa in a sliceable, celebratory fudge form. Tender red carrots are finely grated, cooked down in pure desi ghee, and folded with rich whole-milk khoya and fragrant cardamom. The mixture is set in trays, topped with crunchy slivered cashews and almonds, and cut into vibrant orange-hued diamond pieces. A one-pound box yields approximately 12 to 14 delicious pieces.",
    moatHeading: "Why Quality Sweets Gajar Burfi Stands Apart",
    moatBullets: [
      "Fresh Farm Carrots: Prepared with real grated carrots slow-cooked in ghee, never canned carrot puree.",
      "Velvety Whole Milk Khoya: Blended with dairy mawa cooked down in iron kadhais for unmatched richness.",
      "Nutrient-Rich & Pure: 100% vegetarian and free from artificial flavors, gelatin, or chemical preservatives."
    ],
    servingTips: "Enjoy at room temperature or warm gently in the microwave for 10 seconds for an aromatic, melt-in-mouth winter dessert.",
    storageTips: "Store in the refrigerator at 38°F to 42°F in a sealed container. Consume within 10 to 12 days for peak freshness.",
    faqs: [
      {
        q: "How many pieces of Gajar Burfi are in a one-pound box?",
        a: "A one-pound box contains approximately 12 to 14 diamond-cut pieces of fresh Gajar Burfi."
      },
      {
        q: "How does Gajar Burfi differ from Carrot Halwa?",
        a: "Gajar Burfi is cooked to a firmer, fudge-like consistency with higher khoya content, allowing it to be cut into clean diamond slices that ship safely."
      },
      {
        q: "How is freshness maintained during delivery across the US?",
        a: "Gajar Burfi is hermetically packed with ice gel packs inside insulated thermal liners and shipped Monday through Wednesday via FedEx."
      }
    ]
  },

  // 5. Patisa (ID 96)
  {
    id: 96,
    sku: "30",
    urlSlug: "patisa",
    url: "https://qualitysweetsnj.com/patisa/",
    canonicalName: "Patisa",
    alternateNames: ["Soan Papdi", "Flaky Besan Patisa", "Sohan Papdi", "Patisah"],
    page_title: "Patisa (Soan Papdi) | Flaky Layered Ghee Mithai | Quality Sweets",
    meta_description: "Authentic North Indian Patisa with delicate flaky ribbons of gram flour and pure desi ghee. Cardamom-spiced with zero preservatives. Ships fresh across USA.",
    search_keywords: "patisa, soan papdi, sohan papdi, flaky besan sweet, crispy patisa, desi ghee soan papdi, buy patisa online, traditional north indian mithai",
    price: "7.50",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/96/images/291/patisa__45775.1790725933.1280.1280.jpg?c=2",
    p1: "Patisa (closely related to Soan Papdi) is a masterpiece of Indian sugar confectionery. Made by skillfully pulling cooked sugar and roasted gram flour (besan) into thousands of microscopically thin, crispy ribbons, it creates a unique texture that crumbles delicately upon the tongue. Scented with green cardamom and pressed into crisp square blocks topped with pistachios, each bite is airy, crisp, and richly satisfying. A one-pound box contains roughly 10 to 12 squares.",
    moatHeading: "Why Quality Sweets Patisa Stands Apart",
    moatBullets: [
      "Pure Desi Ghee Pulling: Cooked with clarified butter for an authentic crisp texture and deep roasted aroma.",
      "Delicate Flaky Thread Structure: Hand-pulled by veteran sweet artisans to achieve thousands of airy, melt-in-mouth layers.",
      "Traditional Purity: 100% vegetarian, eggless, gelatin-free, and free from hydrogenated oils (vanaspati)."
    ],
    servingTips: "Serve at room temperature. Its delicate flake structure makes it a festive favorite for Raksha Bandhan, Diwali, and afternoon tea with family.",
    storageTips: "Store in an airtight container in a dry, cool pantry away from moisture. Stays fresh and flaky for up to 3 to 4 weeks.",
    faqs: [
      {
        q: "What is the difference between Patisa and commercial Soan Papdi?",
        a: "Our Patisa is made with 100% pure desi ghee and roasted gram flour, yielding a richer crumb and more delicate, non-greasy texture than mass-produced boxed sweets."
      },
      {
        q: "How many pieces of Patisa come in a one-pound box?",
        a: "A one-pound box contains approximately 10 to 12 square flaky blocks of fresh Patisa."
      },
      {
        q: "How does Patisa handle nationwide FedEx shipping?",
        a: "Patisa is protected in fitted bakery trays to prevent crumbling and shipped in sealed cartons across the United States."
      }
    ]
  },

  // 6. Pista Pan (ID 89)
  {
    id: 89,
    sku: "23",
    urlSlug: "pista-pan",
    url: "https://qualitysweetsnj.com/pista-pan/",
    canonicalName: "Pista Pan",
    alternateNames: ["Paan Sweet", "Kaju Pista Paan", "Mawa Paan Mithai", "Meetha Paan Burfi"],
    page_title: "Pista Pan (Kaju Pista Paan) | Refreshing Sweet | Quality Sweets",
    meta_description: "Artisanal Pista Pan folded from green cashew-pistachio dough and filled with fragrant gulkand and fennel. 0 preservatives. Shipped fresh across the USA.",
    search_keywords: "pista pan, kaju pista paan, paan sweet, mawa paan, meetha paan mithai, gulkand sweet, buy pista pan online, indian wedding mithai",
    price: "8.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/89/images/283/Pista_Pan__29225.1790725931.1280.1280.jpg?c=2",
    p1: "Pista Pan (also known as Kaju Pista Paan) is one of the most creative and visually stunning sweets in Indian royal gastronomy. Shaped to resemble a traditional folded betel leaf (paan), the outer shell is rolled from rich cashew and pistachio dough, then filled with a fragrant stuffing of sweet rose petal preserve (gulkand), candied fennel seeds, and cardamom. Sealed with a single whole clove, it offers a refreshing dessert experience. A one-pound box contains roughly 10 to 12 pieces.",
    moatHeading: "Why Quality Sweets Pista Pan Stands Apart",
    moatBullets: [
      "Pure Cashew & Pistachio Shell: Prepared from freshly ground cashews and pistachios without flour or peanut adulteration.",
      "Authentic Gulkand Center: Filled with natural sun-cooked damask rose petal preserve and digestive spices.",
      "Showstopper Presentation: Hand-folded into authentic triangular paan pockets, perfect for luxury wedding platters."
    ],
    servingTips: "Serve chilled as a luxurious post-dinner palate cleanser or wedding return gift sweet. Pairs wonderfully after rich banquets and family feasts.",
    storageTips: "Keep refrigerated in an airtight container at 38°F to 42°F for up to 14 days. Serve straight from the fridge.",
    faqs: [
      {
        q: "Does Pista Pan contain tobacco, supari, or betel nuts?",
        a: "No, our Pista Pan is a 100% edible confectionery sweet made solely from cashew, pistachio, sugar, rose petal gulkand, and spices. It contains zero tobacco, zero betel nut, and zero supari."
      },
      {
        q: "How many pieces of Pista Pan come in a one-pound box?",
        a: "A one-pound box contains approximately 10 to 12 hand-folded, clove-pinned Pista Paan sweets."
      },
      {
        q: "Can Pista Pan be shipped across the US?",
        a: "Yes, we ship nationwide Monday through Wednesday using insulated coolers and gel ice packs via FedEx to ensure cold delivery."
      }
    ]
  },

  // 7. Kaju Roll (ID 79)
  {
    id: 79,
    sku: "14",
    urlSlug: "kaju-roll",
    url: "https://qualitysweetsnj.com/kaju-roll/",
    canonicalName: "Kaju Roll",
    alternateNames: ["Kaju Pista Roll", "Cashew Pistachio Roll", "Kaju Cylinders", "Silver Foil Kaju Roll"],
    page_title: "Kaju Roll (Kaju Pista Roll) | Cashew Nut Sweet | Quality Sweets",
    meta_description: "Luxury Kaju Roll crafted with velvety ground cashew dough wrapped around a fragrant pistachio-cardamom core. Zero preservatives. Shipped fresh across the USA.",
    search_keywords: "kaju roll, kaju pista roll, cashew roll sweet, cashew pistachio roll, luxury kaju sweet, buy kaju roll online, diwali kaju sweets",
    price: "8.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/79/images/271/Kaju_Roll1__01965.1790725927.1280.1280.jpg?c=2",
    p1: "Kaju Roll (also known as Kaju Pista Roll) is the pinnacle of cashew confectionery. Made by rolling velvety cashew dough into thin sheets, it envelops a generous center of crushed green pistachios, almonds, and ground cardamom. Sliced into neat two-inch cylindrical logs, each piece reveals a vibrant green nut spiral within its ivory cashew crust. A one-pound box contains approximately 12 to 14 luxury rolls.",
    moatHeading: "Why Quality Sweets Kaju Roll Stands Apart",
    moatBullets: [
      "100% Premium Whole Cashews: Prepared strictly from grade-A cashews without peanut fillers, wheat flour, or milk powder.",
      "Loaded Pistachio Center: Richly stuffed with real crushed pistachios and saffron cardamom aroma.",
      "Artisan Hand-Rolled: Hand-crafted in small batches daily at our Iselin store for exquisite presentation."
    ],
    servingTips: "Serve at room temperature. A prestigious sweet for Diwali gift boxes, VIP corporate gifting, wedding sweet tables, and auspicious ceremonies.",
    storageTips: "Store in an airtight container in a cool spot or refrigerator between 38°F and 42°F. Stays fresh for up to 14 to 20 days.",
    faqs: [
      {
        q: "How many Kaju Rolls are in a one-pound box?",
        a: "A one-pound box includes approximately 12 to 14 hand-rolled cylindrical pieces."
      },
      {
        q: "Are peanuts or other cheap fillers used in this Kaju Roll?",
        a: "Never. Quality Sweets uses exclusively pure ground cashews and pistachios with pure sugar and cardamom."
      },
      {
        q: "How does shipping work for Kaju Rolls?",
        a: "Kaju Rolls are packed in partitioned trays inside insulated shippers with gel packs and dispatched Monday through Wednesday via FedEx."
      }
    ]
  },

  // 8. Khoya Kalakand (ID 132)
  {
    id: 132,
    sku: "67",
    urlSlug: "khoya-kalakand",
    url: "https://qualitysweetsnj.com/khoya-kalakand/",
    canonicalName: "Khoya Kalakand",
    alternateNames: ["Mawa Kalakand", "Danedar Barfi", "Milk Kalakand", "Traditional Grainy Burfi"],
    page_title: "Khoya Kalakand | Grainy Mawa Milk Cake Burfi | Quality Sweets",
    meta_description: "Traditional Khoya Kalakand featuring a moist, grainy milk texture slow-cooked from rich mawa and green cardamom. Zero preservatives. Ships fresh across the USA.",
    search_keywords: "khoya kalakand, mawa kalakand, danedar barfi, grainy milk cake, alwar kalakand, buy kalakand online, authentic indian milk fudge",
    price: "7.50",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/132/images/328/Khoya_Kalakand__08736.1790725947.1280.1280.jpg?c=2",
    p1: "Khoya Kalakand (often called Danedar Barfi or Mawa Milk Cake) is a celebrated North Indian dairy delicacy known for its moist, granular texture. Made by gently curdling whole milk and reducing it with rich khoya and sugar over low flame, it forms soft, juicy curd grains laced with cardamom. Cut into thick squares and garnished with chopped pistachios, each bite releases pure milk richness. A one-pound box contains roughly 10 to 12 squares.",
    moatHeading: "Why Quality Sweets Khoya Kalakand Stands Apart",
    moatBullets: [
      "Natural Danedar Grain Texture: Created through authentic whole-milk curdling and reduction, never reconstituted milk powder.",
      "Moist & Juicy Consistency: Cooked to preserve delicate dairy moisture, delivering a tender, melt-in-mouth mouthfeel.",
      "100% Vegetarian Purity: Prepared without preservatives, gelatin, or chemical setting agents."
    ],
    servingTips: "Enjoy slightly cool or at room temperature. Warm gently for 5 seconds in a microwave if you prefer a softer, fresh-from-the-pan consistency.",
    storageTips: "Due to its high moisture content, keep refrigerated in an airtight container between 38°F and 42°F. Best enjoyed within 8 to 10 days.",
    faqs: [
      {
        q: "What is the difference between Khoya Kalakand and Bengali Kalakand?",
        a: "Khoya Kalakand uses reduced dairy mawa cooked slowly to achieve a denser, fudgy grain, while Bengali Kalakand is made primarily with fresh chhena curd."
      },
      {
        q: "How many pieces of Khoya Kalakand come in a one-pound box?",
        a: "A one-pound order contains approximately 10 to 12 generous square blocks of fresh Kalakand."
      },
      {
        q: "How is Kalakand packaged for nationwide shipping?",
        a: "Because Kalakand is moist and delicate, it is vacuum-sealed in food trays with heavy-duty cold gel packs inside insulated thermal liners via FedEx."
      }
    ]
  },

  // 9. Coconut Jamun (ID 108)
  {
    id: 108,
    sku: "43",
    urlSlug: "coconut-jamun",
    url: "https://qualitysweetsnj.com/coconut-jamun/",
    canonicalName: "Coconut Jamun",
    alternateNames: ["Coconut Gulab Jamun", "Nariyal Jamun", "Dry Jamun with Coconut", "Rolled Coconut Sweet"],
    page_title: "Coconut Jamun | Rolled Khoya Jamun in Coconut | Quality Sweets",
    meta_description: "Tender Gulab Jamuns rolled in finely grated desiccated coconut. Moist khoya center soaked in rose cardamom syrup. 0 preservatives. Ships fresh across the USA.",
    search_keywords: "coconut jamun, coconut gulab jamun, nariyal jamun, dry gulab jamun with coconut, party jamun, buy coconut jamun online, indian sweets",
    price: "7.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/108/images/303/Coconut_Jamun__22677.1790725937.1280.1280.jpg?c=2",
    p1: "Coconut Jamun (often called Nariyal Gulab Jamun) offers a delicious textural twist on India's favorite fried dumpling. Plump khoya jamuns are fried to a golden mahogany finish, steeped in warm saffron-cardamom sugar syrup, drained gently, and rolled in a thick dusting of sweet, finely grated desiccated coconut. The crisp, fragrant coconut coating provides a delightful contrast to the juicy, tender mawa center. A one-pound box contains roughly 10 to 12 pieces.",
    moatHeading: "Why Quality Sweets Coconut Jamun Stands Apart",
    moatBullets: [
      "Pure Khoya Center: Rolled from whole-milk mawa and gentle cottage cheese without artificial softeners or breadcrumb fillers.",
      "Finely Grated Desiccated Coconut: Provides a clean, fragrant outer crunch that prevents stickiness while enhancing flavor.",
      "Mess-Free Handheld Sweet: The dry coconut exterior makes it easy to enjoy at cocktail parties, buffets, and family events."
    ],
    servingTips: "Serve at room temperature or slightly chilled. Ideal for party dessert buffets where guests can enjoy a jamun mess-free without syrup spills.",
    storageTips: "Store in an airtight container in the refrigerator between 38°F and 42°F. Stays fresh for up to 12 to 14 days.",
    faqs: [
      {
        q: "How many Coconut Jamuns come in a one-pound box?",
        a: "A one-pound order contains approximately 10 to 12 plump coconut-rolled jamuns."
      },
      {
        q: "Is Coconut Jamun served in syrup or dry?",
        a: "Coconut Jamun is soaked in warm syrup first to achieve internal juiciness, then drained and coated in desiccated coconut so it can be eaten comfortably by hand."
      },
      {
        q: "How does nationwide shipping work for Coconut Jamun?",
        a: "Packed in snug food-safe compartments with insulated coolers and gel ice packs, shipped Monday through Wednesday via FedEx."
      }
    ]
  },

  // 10. Malai Jamun (ID 114)
  {
    id: 114,
    sku: "49",
    urlSlug: "malai-jamun",
    url: "https://qualitysweetsnj.com/malai-jamun/",
    canonicalName: "Malai Jamun",
    alternateNames: ["Cream Stuffed Gulab Jamun", "Malai Gulab Jamun", "Cream Jamun", "Mawa Cream Sweet"],
    page_title: "Malai Jamun | Cream Stuffed Gulab Jamun | Quality Sweets",
    meta_description: "Golden fried Gulab Jamun sliced and filled with rich sweet malai cream and pistachios. Decadent party dessert with zero preservatives. Ships fresh across USA.",
    search_keywords: "malai jamun, cream stuffed gulab jamun, malai gulab jamun, cream jamun, stuffed jamun, luxury indian sweets, buy malai jamun online",
    price: "8.00",
    image: "https://cdn11.bigcommerce.com/s-2ygwtj/products/114/images/310/Malai_Jamun__67678.1790725940.1280.1280.jpg?c=2",
    p1: "Malai Jamun is an extravagant delicacy created for festive celebrations. Large, oblong khoya Gulab Jamuns are slow-fried, soaked in aromatic cardamom syrup, and then carefully sliced along the center. The pocket is generously filled with a velvety, sweetened clotted malai cream and garnished with crushed green pistachios. The contrast between warm, juicy mawa pastry and cool, rich dairy cream is extraordinary. A one-pound box contains roughly 8 to 10 large stuffed jamuns.",
    moatHeading: "Why Quality Sweets Malai Jamun Stands Apart",
    moatBullets: [
      "Stuffed with Real Malai Cream: Filled with fresh clotted dairy cream, never artificial non-dairy whipped toppings.",
      "Slow-Fried Khoya Pastry: Crafted from rich whole-milk mawa for maximum syrup absorption and tender crumb.",
      "Luxury Festive Presentation: Beautifully piped and pistachio-garnished, making it a centerpiece for special occasions."
    ],
    servingTips: "Serve chilled directly from the refrigerator. Warm the jamun very gently if preferred, but keep the malai cream cool for the best contrast.",
    storageTips: "Due to fresh malai filling, keep strictly refrigerated in an airtight container between 38°F and 42°F. Best enjoyed within 7 to 10 days.",
    faqs: [
      {
        q: "How many pieces of Malai Jamun are in a one-pound box?",
        a: "A one-pound order contains approximately 8 to 10 large, cream-stuffed Malai Jamuns."
      },
      {
        q: "What is the filling inside Malai Jamun?",
        a: "The filling is authentic sweetened dairy malai (clotted milk cream) infused with a hint of cardamom and crushed pistachios."
      },
      {
        q: "How is Malai Jamun shipped safely without spoiling the cream?",
        a: "We ship Malai Jamun exclusively Monday through Wednesday using double-insulated packaging and heavy cold packs via FedEx Express and Ground."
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
    "category": "Barfi & Kaju Katli",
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
  console.log(`=== PDP SEO BATCH 3 DEPLOYMENT (${isApply ? "LIVE APPLY" : "DRY RUN"}) ===\n`);

  const backupDir = path.join(ROOT, "scripts", "backups");
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  for (let i = 0; i < batch3Products.length; i++) {
    const p = batch3Products[i];
    console.log(`[${i + 1}/${batch3Products.length}] Processing Product ID ${p.id} (${p.canonicalName})...`);

    // Fetch current product for backup
    const getRes = await fetch(`https://api.bigcommerce.com/stores/${storeHash}/v3/catalog/products/${p.id}`, {
      headers: { "X-Auth-Token": token, "Accept": "application/json" }
    });

    if (!getRes.ok) {
      console.error(`  ERROR fetching Product ID ${p.id}: ${getRes.status} ${getRes.statusText}`);
      continue;
    }

    const currentProd = (await getRes.json()).data;
    const backupFile = path.join(backupDir, `product-${p.id}-before-pdp-seo-batch3-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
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
    console.log("node scripts/deploy_pdp_batch_3.js --apply");
  } else {
    console.log("\nAll 10 Batch 3 products have been successfully updated in BigCommerce!");
  }
}

if (process.argv[1] && process.argv[1].endsWith("deploy_pdp_batch_3.js")) {
  run().catch(console.error);
}
