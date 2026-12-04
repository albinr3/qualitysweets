import { runBatch } from "./lib/pdp_batch_runner.js";
import { batch6Part1 } from "./data/batch6_part1.js";
import { batch6Part2 } from "./data/batch6_part2.js";

export const batch6Products = [...batch6Part1, ...batch6Part2];

if (process.argv[1] && process.argv[1].endsWith("deploy_pdp_batch_6.js")) {
  runBatch({
    batchLabel: "PDP SEO BATCH 6: GIFT BOXES, BASKETS & REMAINING MITHAI (29 PRODUCTS)",
    backupTag: "pdp-seo-batch6",
    products: batch6Products,
  }).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
