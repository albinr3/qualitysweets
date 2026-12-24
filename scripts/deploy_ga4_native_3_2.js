/**
 * Publishes the GA4 tracking code kept in scripts/ga4/ to BigCommerce.
 *
 * - Provider 6 (global code): replaces ONLY the qs-ga4-interaction-events
 *   block. The other widgets stored there (shipping, headings, footer NAP...)
 *   are left untouched.
 * - Provider 7 (order confirmation): replaces the purchase code.
 *
 * BigCommerce's native GA4 provider is unavailable on this Blueprint store.
 * Run without --apply for a dry run. A backup is saved before every change.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const APPLY = process.argv.includes("--apply");
const INTERACTION_BLOCK = /<script id="qs-ga4-interaction-events-v\d+">[\s\S]*?<\/script>/g;

function loadEnv() {
  const envPath = path.join(ROOT, ".env");
  if (!fs.existsSync(envPath)) return;
  for (const sourceLine of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const line = sourceLine.trim();
    if (!line || line.startsWith("#") || !line.includes("=")) continue;
    const separator = line.indexOf("=");
    process.env[line.slice(0, separator).trim()] = line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, "");
  }
}

loadEnv();
const storeHash = process.env.BIGCOMMERCE_STORE_HASH;
const accessToken = process.env.BIGCOMMERCE_ACCESS_TOKEN;
const clientId = process.env.BIGCOMMERCE_CLIENT_ID;
if (!storeHash || !accessToken) throw new Error("Missing BigCommerce credentials in .env.");

const headers = { "X-Auth-Token": accessToken, Accept: "application/json", "Content-Type": "application/json" };
if (clientId) headers["X-Auth-Client"] = clientId;

async function api(pathname, options = {}) {
  const response = await fetch(`https://api.bigcommerce.com/stores/${storeHash}${pathname}`, { headers, ...options });
  const body = await response.text();
  if (!response.ok) throw new Error(`${options.method || "GET"} ${pathname} failed (${response.status}): ${body}`);
  return body ? JSON.parse(body).data : null;
}

const readSource = (name) => fs.readFileSync(path.join(__dirname, "ga4", name), "utf8").replace(/\r\n/g, "\n").trim();
const normalize = (code) => code.replace(/\r\n/g, "\n").trim();

const providers = await api("/v3/settings/analytics");
const globalCode = providers.find((provider) => provider.id === 6);
const purchaseCode = providers.find((provider) => provider.id === 7);
if (!globalCode || !purchaseCode) throw new Error("Expected BigCommerce analytics providers were not found.");

const blocks = globalCode.code.match(INTERACTION_BLOCK) || [];
if (blocks.length !== 1) throw new Error(`Expected exactly one GA4 interaction block in provider 6, found ${blocks.length}.`);

const changes = [
  { provider: globalCode, code: globalCode.code.replace(INTERACTION_BLOCK, () => readSource("interaction-events.html")) },
  { provider: purchaseCode, code: readSource("purchase.html") },
].filter(({ provider, code }) => normalize(provider.code) !== normalize(code));

console.log(`${APPLY ? "APPLY" : "DRY RUN"}: ${changes.length} change(s).`);
for (const { provider, code } of changes) console.log(`- ${provider.id} ${provider.name}: ${provider.code.length} -> ${code.length} chars`);

if (APPLY && changes.length) {
  const backupDirectory = path.join(__dirname, "backups");
  fs.mkdirSync(backupDirectory, { recursive: true });
  const backupPath = path.join(backupDirectory, `ga4-native-before-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.writeFileSync(backupPath, JSON.stringify({ captured_at: new Date().toISOString(), providers: { globalCode, purchaseCode } }, null, 2));
  console.log(`Backup: ${path.relative(ROOT, backupPath)}`);
  for (const { provider, code } of changes) {
    await api(`/v3/settings/analytics/${provider.id}`, {
      method: "PUT",
      body: JSON.stringify({ code, enabled: provider.enabled, data_tag_enabled: provider.data_tag_enabled }),
    });
    console.log(`Updated provider ${provider.id}.`);
  }
}
