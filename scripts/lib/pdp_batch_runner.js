import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, "../..");

export function loadBigCommerceEnv() {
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
  return { storeHash, token };
}

export function buildProductSchema(p) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.canonicalName,
    url: p.url,
    description: p.meta_description,
    image: p.image,
    sku: p.sku,
    category: p.categoryName,
    brand: {
      "@type": "Brand",
      name: "Quality Sweets",
    },
    suitableForDiet: "https://schema.org/VegetarianDiet",
  };

  if (p.availability !== "disabled") {
    schema.offers = {
      "@type": "Offer",
      url: p.url,
      priceCurrency: "USD",
      price: Number(p.price),
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: "Quality Sweets",
      },
    };
  }
  return schema;
}

export function buildDescriptionHtml(p) {
  const schemaObj = buildProductSchema(p);
  const bulletsHtml = p.highlights
    .map((b) => {
      const colonIdx = b.indexOf(":");
      if (colonIdx > 0) {
        return `      <li style="margin-bottom: 6px;"><strong>${b.slice(0, colonIdx).trim()}:</strong> ${b.slice(colonIdx + 1).trim()}</li>`;
      }
      return `      <li style="margin-bottom: 6px;">${b}</li>`;
    })
    .join("\n");

  const faqsHtml = p.faqs
    .map(
      (f) => `    <details style="margin-bottom: 8px; font-size: 13.5px; cursor: pointer;">
      <summary style="font-weight: bold; color: #4a0e17; padding: 4px 0;">${f.q}</summary>
      <p style="margin: 6px 0 0 16px; color: #555; line-height: 1.5;">${f.a}</p>
    </details>`
    )
    .join("\n");

  return `<div class="qs-product-content-wrapper" style="font-family: inherit; line-height: 1.65; color: #333;">
  <p style="font-size: 15px; margin-bottom: 14px;">
    ${p.intro}
  </p>
  <p style="font-size: 15px; margin-bottom: 16px;">
    ${p.craftDetail}
  </p>

  <div style="background: #fdfbf7; border: 1px solid #ebdcc5; border-radius: 8px; padding: 14px 18px; margin: 18px 0;">
    <h3 style="color: #7a1526; font-size: 16px; margin: 0 0 10px 0; font-family: 'Marcellus', Georgia, serif;">${p.highlightsHeading}</h3>
    <ul style="margin: 0; padding-left: 20px; font-size: 13.5px; color: #4a0e17;">
${bulletsHtml}
    </ul>
  </div>

  <h3 style="color: #7a1526; font-size: 16px; margin-top: 20px; font-family: 'Marcellus', Georgia, serif;">${p.servingHeading}</h3>
  <p style="font-size: 14px; margin-bottom: 16px;">
    ${p.servingTips}
  </p>

  <h3 style="color: #7a1526; font-size: 16px; margin-top: 20px; font-family: 'Marcellus', Georgia, serif;">${p.storageHeading}</h3>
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

export async function runBatch({ batchLabel, backupTag, products }) {
  const { storeHash, token } = loadBigCommerceEnv();
  const isApply = process.argv.includes("--apply");
  console.log(`=== ${batchLabel} (${isApply ? "LIVE APPLY" : "DRY RUN"}) ===\n`);

  const backupDir = path.join(ROOT, "scripts", "backups");
  fs.mkdirSync(backupDir, { recursive: true });

  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    console.log(`[${i + 1}/${products.length}] Product ID ${p.id} (${p.canonicalName})...`);

    const getRes = await fetch(`https://api.bigcommerce.com/stores/${storeHash}/v3/catalog/products/${p.id}`, {
      headers: { "X-Auth-Token": token, Accept: "application/json" },
    });
    if (!getRes.ok) {
      throw new Error(`Failed fetching Product ID ${p.id}: ${getRes.status} ${getRes.statusText}`);
    }

    const currentProd = (await getRes.json()).data;
    const backupFile = path.join(
      backupDir,
      `product-${p.id}-before-${backupTag}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`
    );
    fs.writeFileSync(backupFile, JSON.stringify(currentProd, null, 2), "utf8");

    // Sync live price and availability so schema never drifts from catalog
    const syncedProduct = {
      ...p,
      price: currentProd.calculated_price ?? currentProd.price ?? p.price,
      availability: currentProd.availability ?? "available",
    };

    const payload = {
      page_title: syncedProduct.page_title,
      meta_description: syncedProduct.meta_description,
      search_keywords: syncedProduct.search_keywords,
      description: buildDescriptionHtml(syncedProduct),
    };

    console.log(`  Title (${payload.page_title.length}ch): ${payload.page_title}`);
    console.log(`  Meta  (${payload.meta_description.length}ch): ${payload.meta_description}`);
    console.log(`  Desc  (${payload.description.length}ch) | Live Price: $${syncedProduct.price}`);

    if (isApply) {
      const putRes = await fetch(`https://api.bigcommerce.com/stores/${storeHash}/v3/catalog/products/${p.id}`, {
        method: "PUT",
        headers: {
          "X-Auth-Token": token,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!putRes.ok) {
        const errText = await putRes.text();
        throw new Error(`Failed updating Product ID ${p.id}: ${putRes.status} - ${errText}`);
      }
      const updated = (await putRes.json()).data;
      console.log(`  [UPDATED] ID ${p.id} modified: ${updated.date_modified}`);
    } else {
      console.log("  [DRY RUN] No changes written.");
    }
  }
}
