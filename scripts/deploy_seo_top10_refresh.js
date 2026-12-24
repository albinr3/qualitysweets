/**
 * SEO refresh for pages close to the top 10, plus small technical fixes.
 *
 * Categories 1, 2, 3, 8, 14, 19, 20, 22; product 77; pages 2, 5, 6, 8, 10, 11, 12, 14, 15, 22, 23, 24; analytics provider 6.
 * Only the listed fragments change. The script stops if the live content does
 * not contain the expected anchors, and it can be run again safely.
 *
 *   node scripts/deploy_seo_top10_refresh.js                  dry run
 *   node scripts/deploy_seo_top10_refresh.js --preview <dir>  dry run + write results
 *   node scripts/deploy_seo_top10_refresh.js --apply          backup and publish
 *   node scripts/deploy_seo_top10_refresh.js --restore <file> put a backup back
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const APPLY = process.argv.includes("--apply");
const argument = (flag) => (process.argv.includes(flag) ? process.argv[process.argv.indexOf(flag) + 1] : null);

for (const sourceLine of fs.readFileSync(path.join(ROOT, ".env"), "utf8").split(/\r?\n/)) {
  const line = sourceLine.trim();
  if (!line || line.startsWith("#") || !line.includes("=")) continue;
  const separator = line.indexOf("=");
  process.env[line.slice(0, separator).trim()] ??= line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, "");
}
const { BIGCOMMERCE_STORE_HASH: storeHash, BIGCOMMERCE_ACCESS_TOKEN: accessToken } = process.env;
if (!storeHash || !accessToken) throw new Error("Missing BigCommerce credentials in .env.");

async function api(pathname, method = "GET", payload) {
  const response = await fetch(`https://api.bigcommerce.com/stores/${storeHash}${pathname}`, {
    method,
    headers: { "X-Auth-Token": accessToken, Accept: "application/json", "Content-Type": "application/json" },
    body: payload && JSON.stringify(payload),
  });
  const body = await response.text();
  if (!response.ok) throw new Error(`${method} ${pathname} failed (${response.status}): ${body}`);
  const json = JSON.parse(body);
  return pathname.startsWith("/v3/") ? json.data : json;
}

const source = (name) => fs.readFileSync(path.join(__dirname, "seo", name), "utf8").replace(/\r\n/g, "\n").trim();
const START = "<!-- qs-seo-refresh:start -->";
const END = "<!-- qs-seo-refresh:end -->";
const wrap = (html) => `${START}\n${html}\n${END}`;

function once(text, needle) {
  const first = text.indexOf(needle);
  if (first < 0 || text.indexOf(needle, first + 1) >= 0) throw new Error(`Expected exactly one match for: ${needle.slice(0, 80)}`);
  return first;
}

/** Replaces from `from` up to (not including) `to`; on later runs, the marked block. */
function replaceRegion(text, from, to, html) {
  if (text.includes(START)) return text.slice(0, once(text, START)) + wrap(html) + text.slice(once(text, END) + END.length);
  const begin = once(text, from);
  const finish = once(text, to);
  if (finish <= begin) throw new Error("Anchors are in an unexpected order.");
  return `${text.slice(0, begin)}${wrap(html)}\n\n  ${text.slice(finish)}`;
}

function swap(text, before, after) {
  if (text.includes(after)) return text;
  const at = once(text, before);
  return text.slice(0, at) + after + text.slice(at + before.length);
}

function prependIntro(text, html, heading) {
  const block = wrap(`<style>
  #CategoryHeading .SubCategoryList, #CategoryHeading .SubCategoryListGrid { display: none !important; }
  .qs-box-intro { box-sizing: border-box; color: #544142; margin: 0 auto 24px; max-width: 760px; }
  .qs-box-intro p { font-size: 1.03rem; line-height: 1.65; margin: 0 0 14px; }
  .qs-box-intro a { color: #6d1427; font-weight: 700; }
</style>
${html}
<script>
(function () {
  var heading = document.querySelector('#CategoryHeading > .TitleHeading');
  if (heading) heading.textContent = ${JSON.stringify(heading)};
}());
</script>`);
  if (text.includes(START)) return text.slice(0, once(text, START)) + block + text.slice(once(text, END) + END.length);
  return `${block}\n${text}`;
}

const category = (id, build) => ({ key: `category-${id}`, endpoint: `/v3/catalog/categories/${id}`, fields: ["page_title", "meta_description", "description"], build });

// The theme gives .card a zero font size, which hides prices and descriptions.
const CARD_TEXT = [".qs-menu .card p{margin:", ".qs-menu .card p{font-size:16px;margin:"];
const pageSwaps = (id, url, pairs) => ({
  key: `page-${id}`,
  endpoint: `/v2/pages/${id}`,
  fields: ["body"],
  keep: ["name", "type", "url", "is_visible", "meta_title", "meta_description"],
  build: (live) => {
    if (live.url !== url) throw new Error(`Page ${id} is not ${url}.`);
    return { body: pairs.reduce((text, pair) => swap(text, ...pair), live.body) };
  },
});

const pageMeta = (id, url, meta_title, meta_description) => ({
  key: `page-${id}`,
  endpoint: `/v2/pages/${id}`,
  fields: ["meta_title", "meta_description"],
  keep: ["name", "type", "url", "is_visible"],
  build: (live) => {
    if (live.url !== url) throw new Error(`Page ${id} is not ${url}.`);
    return { meta_title, meta_description };
  },
});

/** Menu page: once the new name is live, the text swaps are already done. */
const menuPage = (id, url, fields, pairs, later = []) => ({
  key: `page-${id}`,
  endpoint: `/v2/pages/${id}`,
  fields: ["name", "meta_title", "meta_description", "body"],
  keep: ["type", "url", "is_visible"],
  build: (live) => {
    if (live.url !== url) throw new Error(`Page ${id} is not ${url}.`);
    const body = live.name === fields.name ? live.body : pairs.reduce((text, [before, after]) => {
      const at = once(text, before);
      return text.slice(0, at) + after + text.slice(at + before.length);
    }, live.body);
    return { ...fields, body: later.reduce((text, pair) => swap(text, ...pair), body) };
  },
});

const targets = [
  category(3, (live) => ({
    page_title: "Indian Sweets Online: Fresh USA Delivery | Quality Sweets",
    meta_description: "Order fresh Kaju Katli, ladoo, Gulab Jamun and Rasgulla made in Iselin, NJ with no preservatives. Shipped by FedEx in insulated boxes with cold gel packs.",
    description: [
      ["Discover Indian mithai made fresh in-house in Iselin, New Jersey. Shop vegetarian favorites with no preservatives, from Bengali chhena sweets and barfi to ladoos and classic traditional desserts.",
        "Order fresh vegetarian mithai from our kitchen in Iselin, New Jersey, with delivery across the USA. Choose barfi, ladoo, Bengali sweets and more, all made with no preservatives."],
      ["Great mithai starts with care in the kitchen and continues with a clear choice at checkout. Order Indian sweets online for delivery across the USA by choosing an eligible sweet or giftable variety and reviewing its product page for current availability and fulfillment options. Online sweets delivery to USA addresses is available for eligible items. Some delicate products are available for Iselin store pickup only; those items are clearly identified and are not presented as shipping options. This helps you order with confidence while protecting the freshness each sweet deserves.",
        "Quality Sweets has made vegetarian mithai on Oak Tree Road since 2003. If you live nearby, <a href=\"/locations/iselin-nj/\">visit our Iselin store</a> at 1384 Oak Tree Road, open daily from 10 AM to 8 PM."],
      ["If you are new to Indian sweets, start with the flavors that feel most familiar to you: creamy milk sweets, cashew-forward Kaju Katli, fragrant cardamom notes, or syrupy classics. If you already know your favorites, use the three collections above to move directly to Bengali specialties, barfi and Kaju Katli, or traditional mithai. Every route keeps the products at the center while making it easier to discover the collection.",
        "A few delicate sweets, such as Manpasand and Malai Chum Chum, are sold only at the store because they would be damaged in transit. Their product pages say so."],
      ["Many sweets and giftable varieties are available for nationwide shipping. Open the product page to see its current availability and fulfillment options.",
        "Yes. We ship by FedEx to the continental United States, Monday through Wednesday, in insulated boxes with cold gel packs. Pickup-only sweets are marked on their product pages."],
      ["heading.textContent = \"Authentic Indian Sweets Handcrafted Daily\"",
        "heading.textContent = \"Indian Sweets Online\""],
    ].reduce((text, [before, after]) => swap(text, before, after),
      replaceRegion(live.description, '<h2 id="qs-explore-sweets">', "<h2>Choose Your Favorite Style of Mithai</h2>", source("indian-sweets-guide.html"))),
  })),
  category(8, (live) => ({
    page_title: "Bengali Sweets Online: Chum Chum & Sandesh | Quality Sweets",
    meta_description: "Shop Chum Chum, Rasgulla, Sandesh and Kalakand made fresh in Iselin, NJ with no preservatives. Eligible boxes ship across the USA packed with cold gel packs.",
    description: [
      ["Many eligible items can ship across the USA in insulated packaging. Check each product page for its current availability and fulfillment details.",
        "Yes. Rasgulla, Sandesh, Kalakand, Kesar Chum Chum and other varieties ship across the USA in insulated packaging with cold gel packs. Each product page confirms current availability."],
      ["Some especially delicate items may be available only for pickup at our Iselin store to protect their freshness. Product pages identify the current fulfillment option.",
        "Yes. Manpasand, Anarkali, Palki, Channa Mango Malai and the Malai, Pineapple, Rose and Cherry Chum Chum are sold only at our Iselin store, because they are too delicate to ship."],
    ].reduce((text, [before, after]) => swap(text, before, after),
      replaceRegion(live.description, '<h2 id="qs-bengali-story">', '<section class="qs-bengali-faq"', source("bengali-guide.html"))),
  })),
  category(14, (live) => ({
    page_title: "Mithai Box & Indian Sweets Gift Baskets | Quality Sweets",
    meta_description: "Choose from 1 lb samplers, Ganesh boxes and gift-wrapped baskets filled with fresh barfi, ladoo and Bengali sweets. Order online or pick up in Iselin, NJ.",
    description: swap(
      replaceRegion(live.description, "<h2>Indian Mithai Gift Boxes for Every Meaningful Occasion</h2>", "<h2>Fresh Indian Sweets from Iselin, NJ</h2>", source("mithai-box-guide.html")),
      // The observer can see a heading that was already replaced and detached.
      "if (heading.textContent.trim().toLowerCase() !== 'categories') return;",
      "if (!heading.parentNode || heading.textContent.trim().toLowerCase() !== 'categories') return;"),
  })),
  category(19, (live) => ({
    page_title: "Custom Mithai Boxes: Choose Your Sweets | Quality Sweets",
    meta_description: "Fill a decorative gift box with the Indian sweets or dry snacks you choose. Made for weddings, pujas and Diwali, and packed fresh in our Iselin, NJ kitchen.",
    description: prependIntro(live.description, source("custom-intro.html"), "Custom Mithai Boxes"),
  })),
  category(20, (live) => ({
    page_title: "Ready-Made Indian Sweets Boxes & Baskets | Quality Sweets",
    meta_description: "Assorted mithai, Bengali sweets and dry snacks, already packed for gifting. Choose a 1 lb sampler, a festive box or a full basket made fresh in Iselin, NJ.",
    description: prependIntro(live.description, source("ready-made-intro.html"), "Ready-Made Indian Sweets Boxes"),
  })),
  {
    key: "product-77",
    endpoint: "/v3/catalog/products/77",
    fields: ["description"],
    build: (live) => ({
      description: swap(live.description, "Each pound contains approximately 18 diamond pieces.", 'Each pound contains approximately 18 diamond pieces. Prefer milk or pistachio? See our full <a href="/barfi/">Indian barfi collection</a>.'),
    }),
  },
  pageSwaps(10, "/menu/", [CARD_TEXT]),
  pageSwaps(12, "/menu/street-food-snacks/", [CARD_TEXT]),
  pageSwaps(14, "/menu/drinks/", [CARD_TEXT]),
  pageMeta(6, "/about-us", "About Quality Sweets: Iselin Sweet Makers Since 2003", "Quality Sweets opened on Oak Tree Road in Iselin, NJ in 2003. Learn how we make Bengali and traditional mithai every morning with milk, chhena and desi ghee."),
  pageMeta(2, "/shipping-refunds/", "Shipping Times, Packaging & Refunds | Quality Sweets", "See FedEx transit times by state, our Monday to Wednesday dispatch days, how we pack sweets with cold gel packs, and what to do if a box arrives damaged."),
  pageMeta(8, "/contact-us/", "Contact Our Sweet Shop in Iselin, NJ | Quality Sweets", "Questions about an order, pickup or catering? Call (732) 283-3799 or send us a message. Our store is at 1384 Oak Tree Road, Iselin, NJ, open every day."),
  pageMeta(5, "/security-and-privacy/", "Payment Security & Privacy Policy | Quality Sweets", "Read which cards Quality Sweets accepts, how card payments are authorized for online and phone orders, and how we keep your personal information private."),
  category(22, (live) => ({
    page_title: "Fresh Indian Barfi & Kaju Katli Online | Quality Sweets",
    meta_description: "Order Kaju Katli, Milk Cake, Khoya Pista Burfi and other Indian barfi made in our Iselin, NJ kitchen with no preservatives. Shipped across the USA by FedEx.",
    description: swap(live.description, "Look for the current Kaju Katli options in the catalog above.", 'Our <a href="/kaju-katli/">Kaju Katli</a> is ground from whole cashews and has about 18 diamonds per pound.'),
  })),
  category(2, (live) => ({
    page_title: "Traditional Mithai: Ladoo, Jalebi & Peda | Quality Sweets",
    meta_description: "Shop Motichur and Besan Ladoo, Kesar Peda, Jalebi, Gujia and Gulab Jamun made fresh in Iselin, NJ. No preservatives. Order online with delivery across the USA.",
  })),
  category(1, (live) => ({
    meta_description: "Shop crisp Indian snacks and namkeen for chai time, from savory mixes to sweet-and-salty treats. Order online for delivery across the USA or pick up in Iselin.",
  })),
  pageSwaps(23, "/menu/pani-puri/", [
    ["Step 3: Easy Storefront Parking &amp; Fast Counter Checkout", "Step 3: Free Parking &amp; Fast Counter Checkout"],
    ["Park right in our lot along Oak Tree Road, step inside", "Park free behind the store or on the street in front, step inside"],
  ]),
  pageSwaps(24, "/menu/chole-bhatura/", [
    ["Step 3: Easy Storefront Parking &amp; Quick Pickup", "Step 3: Free Parking &amp; Quick Pickup"],
    ["Park right in our customer lot off Oak Tree Road, step up", "Park free behind the store or on the street in front, step up"],
  ]),
  menuPage(22, "/menu/samosas/", {
    name: "Fresh Handmade Samosas in Iselin, NJ",
    meta_title: "Fresh Handmade Samosas in Iselin, NJ | Quality Sweets",
    meta_description: "Handmade vegetable samosas for $1.75 each, fried fresh daily and served with tamarind and mint chutneys. Walk in or call ahead for pickup in Iselin, NJ.",
  }, [
    [",\n    {\n      \"@type\": \"MenuItem\",\n      \"@id\": \"https://qualitysweetsnj.com/menu/samosas/#samosa-chaat\",\n      \"name\": \"Authentic Samosa Chaat\",\n      \"description\": \"Two hot samosas crushed over rich Punjabi chole, spiced creamy yogurt, sweet tamarind, mint chutneys, sev, and fresh cilantro.\",\n      \"image\": \"https://cdn10.bigcommerce.com/s-2ygwtj/products/176/images/409/samosa-chaat-menu-hero__27274.1789244397.1280.1280.jpg?c=2\",\n      \"offers\": {\n        \"@type\": \"Offer\",\n        \"price\": \"8.00\",\n        \"priceCurrency\": \"USD\",\n        \"availability\": \"https://schema.org/InStoreOnly\",\n        \"seller\": { \"@id\": \"https://qualitysweetsnj.com/#business\" }\n      },\n      \"suitableForDiet\": \"https://schema.org/VegetarianDiet\"\n    }",
      ""],
    ["            <h3>Authentic Samosa Chaat with Punjabi Chole ($8.00)</h3>\n            <span class=\"qs-item-price\">$8.00</span>\n          </div>\n          <p>\n            Two fresh samosas crushed right into a bowl of thick, slow-simmered Punjabi chole (spiced chickpea curry), ladled with whisked yogurt, sharp mint chutney, dark date-tamarind sauce, crunchy sev, and fresh cilantro. Packed in deep leak-resistant containers so it stays hot and doesn't spill on the ride home.\n          </p>\n        </div>\n        <a class=\"qs-item-cta\" href=\"tel:+17322833799\">\n          <span>Call (732) 283-3799 to Order</span> &rarr;\n        </a>",
      "            <h3>Want It as Chaat?</h3>\n            <span class=\"qs-item-price\">$8.00</span>\n          </div>\n          <p>\n            Our samosa chaat is two samosas crushed under warm Punjabi chole, yogurt, chutneys and sev. It has its own page with ingredients, spice level and pickup tips.\n          </p>\n        </div>\n        <a class=\"qs-item-cta\" href=\"/menu/samosa-chaat/\">\n          <span>See our Samosa Chaat</span> &rarr;\n        </a>"],
    ["\"name\": \"Fresh Samosas & Samosa Chaat To-Go | Quality Sweets Iselin NJ\"",
      "\"name\": \"Fresh Handmade Samosas in Iselin, NJ | Quality Sweets\""],
    ["\"description\": \"Fresh, never-frozen hot samosas ($1.75 each) & samosa chaat ($8) at Quality Sweets on Oak Tree Rd, Iselin, NJ. Walk-in takeout. Call (732) 283-3799.\"",
      "\"description\": \"Fresh, never-frozen vegetable samosas ($1.75 each) at Quality Sweets on Oak Tree Rd, Iselin, NJ. Walk-in takeout. Call (732) 283-3799.\""],
    ["<h1>Fresh Handmade Samosas &amp; Samosa Chaat: Iselin, NJ Takeout &amp; Pickup</h1>",
      "<h1>Fresh Handmade Samosas in Iselin, NJ</h1>"],
    ["Street-Style Samosa Chaat with Punjabi Chole ($8.00)</strong>",
      "Also Served as Chaat ($8.00)</strong>"],
    ["ship them to all 50 states.",
      "ship them across the continental United States."],
  ], [
    ["Step 3: Quick Parking &amp; Easy Counter Pickup", "Step 3: Free Parking &amp; Easy Counter Pickup"],
    ["Park right in our storefront lot off Oak Tree Road, grab", "Park free behind the store or on the street in front, grab"],
  ]),
  menuPage(11, "/menu/chaats/", {
    name: "Indian Chaat Takeout in Iselin, NJ",
    meta_title: "Indian Chaat Takeout in Iselin, NJ | Quality Sweets",
    meta_description: "Pick up Papri Chaat, Dahi Puri, Dahi Bhalla, Aloo Tikki Chaat and more for $8 each. Fresh vegetarian chaat to go from our Oak Tree Road counter in Iselin.",
  }, [
    CARD_TEXT,
    ["Each item is made for pickup; order ahead if you need a particular selection prepared for your arrival.</p>",
      "Every chaat on this menu is $8.00. Just want samosas with chutney? Get <a href=\"/menu/samosas/\">fresh handmade samosas</a> for $1.75 each.</p>"],
    ["View dedicated Samosa Chaat page &raquo;",
      "See what goes into our Samosa Chaat &raquo;"],
    ["or our dedicated <a href=\"/menu/samosas/\">Fresh Samosas page</a>",
      "or visit <a href=\"/locations/iselin-nj/\">our Iselin store</a>"],
  ]),
  {
    key: "page-15",
    endpoint: "/v2/pages/15",
    fields: ["meta_title", "meta_description", "body"],
    // The v2 endpoint receives the other page fields unchanged.
    keep: ["name", "type", "url", "is_visible"],
    build: (live) => {
      if (live.url !== "/locations/iselin-nj/") throw new Error("Page 15 is not the Iselin page.");
      const body = [
        ["We proudly serve Iselin, Edison, Woodbridge, and Central New Jersey.", "We are open every day from 10 AM to 8 PM, right by the Edison line, with free parking."],
        ["Bengali sweets, Kaju Katli, Motichur Ladoo, milk cake, pedas, and more.", '<a href="/bengali-sweets/">Bengali sweets</a>, <a href="/barfi/">barfi and Kaju Katli</a>, <a href="/traditional-mithai/">ladoo and pedas</a>, and more.'],
        ["freshly fried samosas, pani puri, samosa chaat, chole bhatura, parathas, pakodas, and more.", '<a href="/menu/samosas/">fresh samosas</a>, <a href="/menu/pani-puri/">pani puri</a>, <a href="/menu/samosa-chaat/">samosa chaat</a>, <a href="/menu/chole-bhatura/">chole bhatura</a>, parathas, pakodas, and more.'],
        ["Customer parking is available behind the store; please use the rear parking area when visiting Oak Tree Road.", "Free in the plaza lot behind the store, and free on the street in front."],
        ["Customer parking is available behind the store. Please use the rear parking area during busy Oak Tree Road hours.", "Parking is free. Use the plaza lot behind the store, or park on the street in front if you see a spot."],
        ["</details>\n    <details><summary>Where should I park?", `</details>
    <details><summary>Do you make party trays and wedding sweets?</summary><p>Yes. See our <a href="/catering/">catering and bulk orders</a> page, or call the store with your date and guest count.</p></details>
    <details><summary>Where should I park?`],
      ].reduce((text, pair) => swap(text, ...pair), live.body);
      if (!body.includes('id="qs-iselin-single-h1"')) throw new Error("The Iselin H1 script is missing.");
      return {
        meta_title: "Indian Sweet Shop in Iselin, NJ Near Edison | Quality Sweets",
        meta_description: "Visit our Indian sweet shop at 1384 Oak Tree Road, Iselin, NJ. Fresh mithai by the pound, hot samosas and chaat to go. Open daily 10 AM to 8 PM. Free parking.",
        body,
      };
    },
  },
  {
    key: "provider-6",
    endpoint: "/v3/settings/analytics/6",
    fields: ["code"],
    keep: ["enabled", "data_tag_enabled"],
    build: (live) => ({
      code: live.code.includes('id="qs-html-lang-v1"')
        ? live.code
        : `${live.code.trimEnd()}\n<script id="qs-html-lang-v1">document.documentElement.lang = document.documentElement.lang || "en";</script>`,
    }),
  },
];

const pick = (object, fields) => Object.fromEntries(fields.map((field) => [field, object[field]]));
const normalize = (value) => String(value ?? "").replace(/\r\n/g, "\n").trim();

const restoreFile = argument("--restore");
if (restoreFile) {
  const saved = JSON.parse(fs.readFileSync(restoreFile, "utf8")).items;
  for (const { key, endpoint, before } of saved) {
    await api(endpoint, "PUT", before);
    console.log(`Restored ${key}.`);
  }
  process.exit(0);
}

const items = await Promise.all(targets.map(async (target) => {
  const live = await api(target.endpoint);
  const after = target.build(live);
  for (const [field, min, max] of [["page_title", 50, 60], ["meta_title", 50, 60], ["meta_description", 150, 160]]) {
    if (after[field] && (after[field].length < min || after[field].length > max)) throw new Error(`${target.key} ${field} has ${after[field].length} characters.`);
  }
  const changed = Object.keys(after).filter((field) => normalize(after[field]) !== normalize(live[field]));
  return { ...target, before: pick(live, [...target.fields, ...(target.keep || [])]), after, changed };
}));

const pending = items.filter((item) => item.changed.length);
console.log(`${APPLY ? "APPLY" : "DRY RUN"}: ${pending.length} item(s) to change.`);
for (const { key, before, after, changed } of pending) {
  console.log(`- ${key}`);
  for (const field of changed) {
    console.log(["name", "page_title", "meta_title", "meta_description"].includes(field) ? `    ${field}: ${before[field] || "(empty)"}\n      -> ${after[field]}` : `    ${field}: ${before[field].length} -> ${after[field].length} chars`);
  }
}

const previewDirectory = argument("--preview");
if (previewDirectory) {
  fs.mkdirSync(previewDirectory, { recursive: true });
  for (const { key, before, after } of items) fs.writeFileSync(path.join(previewDirectory, `${key}.json`), JSON.stringify({ before, after }, null, 2));
}

if (APPLY && pending.length) {
  const backupPath = path.join(__dirname, "backups", `seo-top10-before-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.mkdirSync(path.dirname(backupPath), { recursive: true });
  fs.writeFileSync(backupPath, JSON.stringify({ captured_at: new Date().toISOString(), items: pending.map(({ key, endpoint, before }) => ({ key, endpoint, before })) }, null, 2));
  console.log(`Backup: ${path.relative(ROOT, backupPath)}`);
  for (const { key, endpoint, keep = [], before, after } of pending) {
    await api(endpoint, "PUT", { ...pick(before, keep), ...after });
    const saved = await api(endpoint);
    const wrong = Object.keys(after).filter((field) => normalize(saved[field]) !== normalize(after[field]));
    if (wrong.length) throw new Error(`${key}: BigCommerce stored a different value for ${wrong.join(", ")}. Backup: ${backupPath}`);
    console.log(`Updated ${key}.`);
  }
}
