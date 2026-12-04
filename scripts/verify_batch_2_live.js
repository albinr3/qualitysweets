import fs from "fs";
import { batch2Products } from "./deploy_pdp_batch_2.js";

async function verifyLive() {
  console.log("=== VERIFYING LIVE PDP BATCH 2 ON QUALITYSWEETSNJ.COM ===\n");

  let allPassed = true;

  for (const p of batch2Products) {
    console.log(`Checking Product ID ${p.id}: ${p.canonicalName} (${p.url})...`);

    try {
      const res = await fetch(p.url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
      });

      if (!res.ok) {
        console.error(`  FAIL: HTTP status ${res.status}`);
        allPassed = false;
        continue;
      }

      const html = await res.text();

      // Check Title
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      const liveTitle = titleMatch ? titleMatch[1].trim() : "NOT_FOUND";
      const titleOk = liveTitle.includes(p.canonicalName) || liveTitle === p.page_title;

      // Check Meta Description
      const metaMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i) ||
                        html.match(/<meta\s+content=["']([^"']+)["']\s+name=["']description["']/i);
      const liveMeta = metaMatch ? metaMatch[1].trim() : "NOT_FOUND";
      const metaOk = liveMeta.length > 50 && (liveMeta.includes("preservatives") || liveMeta.includes("Quality Sweets") || liveMeta === p.meta_description);

      // Check Moat Heading
      const moatOk = html.includes(p.moatHeading);

      // Check Schema v2
      const schemaOk = html.includes(`qs-schema-product-${p.id}-v2`);

      console.log(`  HTTP Status: ${res.status} OK`);
      console.log(`  Title Match (${liveTitle.length} ch): ${titleOk ? "PASS" : "FAIL"}`);
      console.log(`    Live: "${liveTitle}"`);
      console.log(`  Meta Desc Match (${liveMeta.length} ch): ${metaOk ? "PASS" : "FAIL"}`);
      console.log(`    Live: "${liveMeta}"`);
      console.log(`  Content Moat: ${moatOk ? "PASS" : "FAIL"}`);
      console.log(`  Schema v2 JSON-LD: ${schemaOk ? "PASS" : "FAIL"}`);

      if (!titleOk || !metaOk || !moatOk || !schemaOk) {
        allPassed = false;
        console.log(`  -> ISSUES DETECTED ON ${p.canonicalName}`);
      } else {
        console.log(`  -> ALL CHECKS PASSED FOR ${p.canonicalName}`);
      }
    } catch (err) {
      console.error(`  FAIL with network/parse error: ${err.message}`);
      allPassed = false;
    }

    console.log("------------------------------------------------------------");
  }

  console.log(`\n=== FINAL BATCH 2 VERIFICATION RESULT: ${allPassed ? "ALL 10 PASSED (100% OK)" : "SOME FAILED"} ===`);
}

verifyLive().catch(console.error);
