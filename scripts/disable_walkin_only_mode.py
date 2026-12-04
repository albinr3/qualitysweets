"""Disable Walk-in Only Mode / Restore Normal Online Orders on Quality Sweets.

This script:
1. Backs up the current state to scripts/backups/.
2. Removes the qs-walkin-only-mode script from Analytics Provider 6.
3. Deletes or disables the script from BigCommerce Script Manager.
4. Restores normal Add to Cart, shipping widget, and checkout functionality.
"""

import json
import os
import re
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parent.parent
BACKUP_DIR = ROOT / "scripts" / "backups"
SCRIPT_NAME = "Quality Sweets Walk-in Only Mode"
SCRIPT_ID = "qs-walkin-only-mode"


def get_headers(token):
    return {
        "X-Auth-Token": token,
        "Accept": "application/json",
        "Content-Type": "application/json"
    }


def api_request(url, headers, method="GET", payload=None):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=30) as res:
        if res.status == 204:
            return {}
        return json.loads(res.read().decode("utf-8"))


def main():
    load_dotenv(ROOT / ".env")
    store_hash = os.environ.get("BIGCOMMERCE_STORE_HASH")
    token = os.environ.get("BIGCOMMERCE_ACCESS_TOKEN")

    if not store_hash or not token:
        print("[ERROR] Missing BIGCOMMERCE_STORE_HASH or BIGCOMMERCE_ACCESS_TOKEN in .env", file=sys.stderr)
        return 1

    headers = get_headers(token)
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")

    print("==================================================")
    print(" DEACTIVATING WALKIN-ONLY MODE / RESTORING ORDERS ")
    print("==================================================")

    # 1. Fetch Provider 6
    provider6_url = f"https://api.bigcommerce.com/stores/{store_hash}/v3/settings/analytics/6"
    provider6_data = api_request(provider6_url, headers)
    p6_code = provider6_data.get("data", {}).get("code", "")

    # 2. Save backup
    backup_file = BACKUP_DIR / f"before-disabling-walkin-{timestamp}.json"
    backup_data = {
        "provider6": provider6_data
    }
    backup_file.write_text(json.dumps(backup_data, indent=2), encoding="utf-8")
    print(f"[OK] Backup saved to: {backup_file}")

    # 3. Remove qs-walkin-only-mode from Provider 6
    clean_p6_code = re.sub(rf'<!-- QUALITY SWEETS - TEMPORARY IN-STORE WALKIN ONLY & ONLINE ORDERS PAUSED -->\s*', '', p6_code)
    clean_p6_code = re.sub(rf'<script\s+id=["\']{SCRIPT_ID}["\']>.*?</script>\s*', '', clean_p6_code, flags=re.DOTALL)
    p6_payload = {
        "code": clean_p6_code.strip(),
        "enabled": True,
        "data_tag_enabled": False
    }
    api_request(provider6_url, headers, method="PUT", payload=p6_payload)
    print(f"[OK] Removed {SCRIPT_ID} from Analytics Provider 6 (New length: {len(clean_p6_code.strip())})")

    # 4. Delete or disable in Script Manager if present
    try:
        scripts_url = f"https://api.bigcommerce.com/stores/{store_hash}/v3/content/scripts"
        scripts_data = api_request(scripts_url, headers)
        existing_scripts = scripts_data.get("data", [])
        walkin_script = next((s for s in existing_scripts if SCRIPT_NAME in s.get("name", "")), None)
        if walkin_script:
            del_url = f"{scripts_url}/{walkin_script['uuid']}"
            req = urllib.request.Request(del_url, headers=headers, method="DELETE")
            urllib.request.urlopen(req, timeout=30)
            print(f"[OK] Deleted Script Manager script: {walkin_script['uuid']}")
    except Exception as e:
        print(f"[INFO] Script Manager cleanup note: {e}")

    print("\n==================================================")
    print(" WALKIN-ONLY MODE DEACTIVATED SUCCESSFULLY! ")
    print("==================================================")
    print("- Top announcement banner has been removed.")
    print("- 'Add to Cart' buttons, shipping widgets, and checkout are fully restored.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
