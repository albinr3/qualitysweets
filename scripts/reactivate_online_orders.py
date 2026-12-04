import os
import json
import urllib.request
import re
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

store_hash = os.environ.get("BIGCOMMERCE_STORE_HASH")
token = os.environ.get("BIGCOMMERCE_ACCESS_TOKEN")

if not store_hash or not token:
    raise ValueError("Missing BIGCOMMERCE_STORE_HASH or BIGCOMMERCE_ACCESS_TOKEN in .env")

headers = {
    "X-Auth-Token": token,
    "Content-Type": "application/json",
    "Accept": "application/json"
}

timestamp = datetime.utcnow().strftime("%Y%m%dT%H%M%SZ")
os.makedirs("scripts/backups", exist_ok=True)

# ----------------------------------------------------------------------
# 1. Backup & Clean Provider 6
# ----------------------------------------------------------------------
print("1. Fetching current Analytics Provider 6...")
url_p6 = f"https://api.bigcommerce.com/stores/{store_hash}/v3/settings/analytics/6"
req_p6 = urllib.request.Request(url_p6, headers=headers)
with urllib.request.urlopen(req_p6) as res:
    p6_data = json.loads(res.read().decode())

backup_p6_path = f"scripts/backups/provider6-before-reactivate-orders-{timestamp}.json"
with open(backup_p6_path, "w", encoding="utf-8") as f:
    json.dump(p6_data, f, indent=2)
print(f"Provider 6 backed up to {backup_p6_path}")

current_code = p6_data.get("data", {}).get("code", "")
print(f"Current Provider 6 code length: {len(current_code)}")

pattern = r'\n*(?:<!-- QUALITY SWEETS - TEMPORARY IN-STORE WALKIN ONLY & ONLINE ORDERS PAUSED -->\s*)+<script id="qs-walkin-only-mode">[\s\S]*?</script>\s*'
if re.search(pattern, current_code):
    cleaned_code = re.sub(pattern, '\n', current_code).rstrip() + '\n'
    print(f"Cleaned Provider 6 code length: {len(cleaned_code)}")
    print(f"Difference: -{len(current_code) - len(cleaned_code)} chars")
    
    # Update Provider 6
    payload_p6 = {
        "channel_id": 1,
        "id": 6,
        "is_enabled": True,
        "code": cleaned_code
    }
    req_update = urllib.request.Request(
        url_p6,
        data=json.dumps(payload_p6).encode("utf-8"),
        headers=headers,
        method="PUT"
    )
    with urllib.request.urlopen(req_update) as res:
        updated_res = json.loads(res.read().decode())
        print(f"Provider 6 updated successfully! Status: {res.status}")
else:
    print("Warning: qs-walkin-only-mode pattern not found in Provider 6 code.")

# ----------------------------------------------------------------------
# 2. Backup & Delete Script Manager Walk-in Script
# ----------------------------------------------------------------------
print("\n2. Fetching Script Manager scripts...")
url_scripts = f"https://api.bigcommerce.com/stores/{store_hash}/v3/content/scripts"
req_scripts = urllib.request.Request(url_scripts, headers=headers)
with urllib.request.urlopen(req_scripts) as res:
    scripts_data = json.loads(res.read().decode())

backup_scripts_path = f"scripts/backups/scripts-before-reactivate-orders-{timestamp}.json"
with open(backup_scripts_path, "w", encoding="utf-8") as f:
    json.dump(scripts_data, f, indent=2)
print(f"Script Manager backed up to {backup_scripts_path}")

walkin_script = None
for s in scripts_data.get("data", []):
    if "walk-in" in s.get("name", "").lower() or "walkin" in s.get("name", "").lower():
        walkin_script = s
        break

if walkin_script:
    script_uuid = walkin_script.get("uuid")
    script_name = walkin_script.get("name")
    print(f"Found walk-in script: '{script_name}' (uuid: {script_uuid}). Deleting...")
    del_url = f"https://api.bigcommerce.com/stores/{store_hash}/v3/content/scripts/{script_uuid}"
    del_req = urllib.request.Request(del_url, headers=headers, method="DELETE")
    with urllib.request.urlopen(del_req) as res:
        print(f"Script {script_uuid} deleted successfully! Status: {res.status}")
else:
    print("No walk-in script found in Script Manager.")

print("\nReactivation complete! Proceeding to verify live storefront...")

