/** Permanent redirect /gift-boxes/ -> /mithai-box/. Dry run by default; --apply publishes. */
import fs from "fs";
const env = Object.fromEntries(fs.readFileSync(new URL("../.env", import.meta.url), "utf8").split(/\r?\n/).filter((l) => /^\s*[A-Z_0-9]+\s*=/.test(l)).map((l) => { const i = l.indexOf("="); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, "")]; }));
const api = async (path, method = "GET", payload) => {
  const r = await fetch(`https://api.bigcommerce.com/stores/${env.BIGCOMMERCE_STORE_HASH}${path}`, { method, headers: { "X-Auth-Token": env.BIGCOMMERCE_ACCESS_TOKEN, Accept: "application/json", "Content-Type": "application/json" }, body: payload && JSON.stringify(payload) });
  const text = await r.text();
  if (!r.ok) throw new Error(`${method} ${path}: ${r.status} ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
};
const list = async () => (await api("/v3/storefront/redirects?limit=250")).data.filter((r) => /gift-boxes/.test(r.from_path));
const existing = await list();
console.log("Existing:", JSON.stringify(existing));
const category = (await api("/v3/catalog/categories/14")).data;
if (category.custom_url.url !== "/mithai-box/") throw new Error("Category 14 is not /mithai-box/.");
if (existing.some((r) => /^\/gift-boxes\/?$/.test(r.from_path))) console.log("Already redirected.");
else if (process.argv.includes("--apply")) {
  await api("/v3/storefront/redirects", "PUT", [{ from_path: "/gift-boxes/", site_id: existing[0]?.site_id ?? 1000, to: { type: "category", entity_id: 14 } }]);
  console.log("Now:", JSON.stringify(await list()));
} else console.log("DRY RUN: would redirect /gift-boxes/ to category 14 (/mithai-box/).");
