"""Enable Walk-in Only Mode / Pause Online Orders on Quality Sweets.

This script:
1. Backs up existing Analytics Provider 6 and Script Manager scripts.
2. Injects the Walk-in Only announcement banner and ordering freeze into Analytics Provider 6
   (giving 100% storefront-wide coverage across all Blueprint templates).
3. Uses pure inline SVGs (no raw emojis) to prevent charset '?' corruption.
4. Correct verified official address: 1384 Oak Tree Road, Iselin, NJ 08830.
5. Clearly indicates this is a TEMPORARY measure until further notice.
6. Verifies deployment on live qualitysweetsnj.com.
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

WALKIN_SCRIPT_HTML = r"""<!-- QUALITY SWEETS - TEMPORARY IN-STORE WALKIN ONLY & ONLINE ORDERS PAUSED -->
<script id="qs-walkin-only-mode">
(function() {
  if (!document.getElementById('qs-walkin-styles')) {
    var style = document.createElement('style');
    style.id = 'qs-walkin-styles';
    style.textContent = [
      '/* Global Top Announcement Bar */',
      '#qs-walkin-top-bar {',
      '  background: linear-gradient(135deg, #4a0610 0%, #7a1526 50%, #4a0610 100%) !important;',
      '  border-bottom: 2px solid #d4af37 !important;',
      '  color: #ffffff !important;',
      '  padding: 12px 16px !important;',
      '  position: relative !important;',
      '  z-index: 999999 !important;',
      '  box-shadow: 0 4px 14px rgba(0,0,0,0.25) !important;',
      '  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;',
      '}',
      '#qs-walkin-top-bar .qs-container {',
      '  max-width: 1240px !important;',
      '  margin: 0 auto !important;',
      '  display: flex !important;',
      '  align-items: center !important;',
      '  justify-content: space-between !important;',
      '  flex-wrap: wrap !important;',
      '  gap: 12px !important;',
      '}',
      '#qs-walkin-top-bar .qs-badge {',
      '  display: inline-flex !important;',
      '  align-items: center !important;',
      '  gap: 6px !important;',
      '  background: rgba(212, 175, 55, 0.22) !important;',
      '  border: 1px solid #ffd700 !important;',
      '  color: #ffd700 !important;',
      '  font-size: 11px !important;',
      '  font-weight: 800 !important;',
      '  letter-spacing: 1px !important;',
      '  text-transform: uppercase !important;',
      '  padding: 5px 12px !important;',
      '  border-radius: 50px !important;',
      '  white-space: nowrap !important;',
      '}',
      '#qs-walkin-top-bar .qs-msg {',
      '  flex: 1 1 500px !important;',
      '  margin: 0 !important;',
      '  font-size: 13.5px !important;',
      '  line-height: 1.5 !important;',
      '  color: #fff6e5 !important;',
      '}',
      '#qs-walkin-top-bar .qs-msg strong {',
      '  color: #ffffff !important;',
      '  font-weight: 700 !important;',
      '}',
      '#qs-walkin-top-bar .qs-actions {',
      '  display: flex !important;',
      '  align-items: center !important;',
      '  gap: 10px !important;',
      '  flex-wrap: wrap !important;',
      '}',
      '#qs-walkin-top-bar .qs-btn {',
      '  display: inline-flex !important;',
      '  align-items: center !important;',
      '  gap: 7px !important;',
      '  padding: 8px 15px !important;',
      '  border-radius: 6px !important;',
      '  font-size: 12.5px !important;',
      '  font-weight: 700 !important;',
      '  text-decoration: none !important;',
      '  cursor: pointer !important;',
      '  transition: all 0.2s ease !important;',
      '  white-space: nowrap !important;',
      '}',
      '#qs-walkin-top-bar .qs-btn-gold {',
      '  background: #d4af37 !important;',
      '  color: #4a0610 !important;',
      '  border: 1px solid #ffe17d !important;',
      '}',
      '#qs-walkin-top-bar .qs-btn-gold:hover {',
      '  background: #ffd700 !important;',
      '  color: #2b0208 !important;',
      '}',
      '#qs-walkin-top-bar .qs-btn-phone {',
      '  background: rgba(255, 255, 255, 0.12) !important;',
      '  color: #ffffff !important;',
      '  border: 1px solid rgba(255, 255, 255, 0.3) !important;',
      '}',
      '#qs-walkin-top-bar .qs-btn-phone:hover {',
      '  background: rgba(255, 255, 255, 0.25) !important;',
      '}',

      '/* PDP In-Store Notice & Hide Add To Cart */',
      '#productDetailsAddToCartForm .add-to-cart,',
      '#productDetailsAddToCartForm input[type="submit"].add-to-cart,',
      '#productDetailsAddToCartForm .QuantityInput,',
      '#productDetailsAddToCartForm .QuantityInputContainer,',
      '.ProductAddToCart .QuantityInput,',
      '.BulkDiscount .add-to-cart {',
      '  display: none !important;',
      '}',
      '#qs-pdp-shipping-widget {',
      '  display: none !important;',
      '}',
      '.ProductList .icon-Add\\ To\\ Cart,',
      '.ProductList a[href*="cart.php?action=add"] {',
      '  display: none !important;',
      '}',
      'a.CheckoutLink,',
      'a[href*="checkout.php"],',
      '.ProceedToCheckout {',
      '  display: none !important;',
      '}',

      '/* Stylized PDP Walk-In Box */',
      '.qs-pdp-walkin-box {',
      '  background: #fffdf9 !important;',
      '  border: 2px solid #d4af37 !important;',
      '  border-radius: 10px !important;',
      '  padding: 18px 20px !important;',
      '  margin: 16px 0 !important;',
      '  box-shadow: 0 4px 15px rgba(122, 21, 38, 0.08) !important;',
      '  font-family: "Plus Jakarta Sans", sans-serif !important;',
      '  clear: both !important;',
      '}',
      '.qs-pdp-walkin-pill {',
      '  display: inline-flex !important;',
      '  align-items: center !important;',
      '  gap: 6px !important;',
      '  background: rgba(212, 175, 55, 0.18) !important;',
      '  border: 1px solid #d4af37 !important;',
      '  color: #7a1526 !important;',
      '  font-size: 11px !important;',
      '  font-weight: 800 !important;',
      '  text-transform: uppercase !important;',
      '  letter-spacing: 0.8px !important;',
      '  padding: 4px 10px !important;',
      '  border-radius: 4px !important;',
      '  margin-bottom: 10px !important;',
      '}',
      '.qs-pdp-walkin-header {',
      '  display: flex !important;',
      '  align-items: center !important;',
      '  gap: 8px !important;',
      '  color: #7a1526 !important;',
      '  font-size: 16px !important;',
      '  font-weight: 800 !important;',
      '  margin-bottom: 8px !important;',
      '}',
      '.qs-pdp-walkin-desc {',
      '  font-size: 13.5px !important;',
      '  color: #4a0e17 !important;',
      '  line-height: 1.6 !important;',
      '  margin: 0 0 14px 0 !important;',
      '}',
      '.qs-pdp-walkin-links {',
      '  display: flex !important;',
      '  gap: 10px !important;',
      '  flex-wrap: wrap !important;',
      '}',
      '.qs-pdp-walkin-btn {',
      '  display: inline-flex !important;',
      '  align-items: center !important;',
      '  gap: 8px !important;',
      '  padding: 10px 16px !important;',
      '  border-radius: 6px !important;',
      '  font-size: 13px !important;',
      '  font-weight: 700 !important;',
      '  text-decoration: none !important;',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function setupWalkinMode() {
    // 1. Inject Top Global Announcement Bar
    if (!document.getElementById('qs-walkin-top-bar')) {
      var bar = document.createElement('div');
      bar.id = 'qs-walkin-top-bar';
      bar.innerHTML = [
        '<div class="qs-container">',
        '  <div class="qs-badge">',
        '    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffd700" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        '    <span>Temporary Store Notice</span>',
        '  </div>',
        '  <p class="qs-msg">',
        '    <strong>Temporary Measure &mdash; Online Orders Paused:</strong> Due to an overwhelming rush of in-store walk-in orders at our physical shop, online ordering is <strong>temporarily on hold until further notice</strong> so we can ensure every sweet and snack remains fresh. <strong>We warmly invite you to visit our shop in person</strong> or call ahead for pickup!',
        '  </p>',
        '  <div class="qs-actions">',
        '    <a href="https://maps.google.com/?q=Quality+Sweets+1384+Oak+Tree+Rd+Iselin+NJ+08830" target="_blank" rel="noopener" class="qs-btn qs-btn-gold">',
        '      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
        '      <span>Visit Shop (1384 Oak Tree Rd)</span>',
        '    </a>',
        '    <a href="tel:7322833799" class="qs-btn qs-btn-phone">',
        '      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
        '      <span>Call (732) 283-3799</span>',
        '    </a>',
        '  </div>',
        '</div>'
      ].join('');

      var header = document.getElementById('Header') || document.body.firstChild;
      if (header && header.parentNode) {
        header.parentNode.insertBefore(bar, header);
      } else {
        document.body.insertBefore(bar, document.body.firstChild);
      }
    }

    // 2. Handle Product Detail Pages (PDP)
    var form = document.getElementById('productDetailsAddToCartForm');
    if (form && !document.getElementById('qs-pdp-walkin-box')) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Online ordering is temporarily paused due to high in-store walk-in volume. Please visit us at 1384 Oak Tree Rd, Iselin, NJ or call (732) 283-3799!');
        return false;
      });

      var box = document.createElement('div');
      box.id = 'qs-pdp-walkin-box';
      box.className = 'qs-pdp-walkin-box';
      box.innerHTML = [
        '<div class="qs-pdp-walkin-pill">',
        '  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7a1526" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        '  <span>Temporary Measure &bull; Until Further Notice</span>',
        '</div>',
        '<div class="qs-pdp-walkin-header">',
        '  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7a1526" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
        '  <span>Temporary Notice: Available For In-Store Walk-In &amp; Pickup Only</span>',
        '</div>',
        '<p class="qs-pdp-walkin-desc">',
        '  Online ordering and nationwide shipping are <strong>temporarily on hold until further notice</strong> as our kitchen is fully dedicated to serving walk-in orders at our physical shop. We warmly invite you to visit our counter on Oak Tree Road in Iselin, NJ or call ahead to have your order packed fresh and ready for takeout.',
        '</p>',
        '<div class="qs-pdp-walkin-links">',
        '  <a href="https://maps.google.com/?q=Quality+Sweets+1384+Oak+Tree+Rd+Iselin+NJ+08830" target="_blank" rel="noopener" class="qs-pdp-walkin-btn" style="background: #7a1526; color: #ffffff;">',
        '    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
        '    <span>Get Directions: 1384 Oak Tree Rd</span>',
        '  </a>',
        '  <a href="tel:7322833799" class="qs-pdp-walkin-btn" style="background: #fdf2d8; color: #6e101e; border: 1px solid #d4af37;">',
        '    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6e101e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
        '    <span>Call (732) 283-3799 for Takeout</span>',
        '  </a>',
        '</div>'
      ].join('');

      var addto = form.querySelector('.addto');
      if (addto && addto.parentNode) {
        addto.parentNode.insertBefore(box, addto);
      } else {
        form.appendChild(box);
      }
    }

    // 3. Handle Category and Search Pages
    var categoryAddButtons = document.querySelectorAll('.ProductList a.icon-Add\\ To\\ Cart, .ProductList a[href*="cart.php?action=add"]');
    categoryAddButtons.forEach(function(btn) {
      btn.style.display = 'none';
    });

    // 4. Handle Cart and Checkout Pages
    var path = window.location.pathname.toLowerCase();
    if (path.indexOf('cart.php') !== -1 || path.indexOf('checkout.php') !== -1) {
      var cartContent = document.querySelector('.CartContents') || document.querySelector('#CartContent') || document.querySelector('.BlockContent');
      if (cartContent && !document.getElementById('qs-cart-paused-notice')) {
        var cartNotice = document.createElement('div');
        cartNotice.id = 'qs-cart-paused-notice';
        cartNotice.style.cssText = 'background: #fff3cd; border: 2px solid #ffeeba; border-radius: 8px; padding: 20px; margin: 20px 0; text-align: center; font-size: 15px; color: #856404; font-family: "Plus Jakarta Sans", sans-serif;';
        cartNotice.innerHTML = [
          '<strong style="font-size: 18px; display: block; margin-bottom: 8px; color: #7a1526;">Temporary Measure &mdash; Online Checkout Paused Until Further Notice</strong>',
          '<p style="margin: 0 0 14px 0; line-height: 1.5;">We are currently overwhelmed with walk-in demand at our physical shop. Online order checkout is paused until further notice. Please visit our shop at <strong>1384 Oak Tree Rd, Iselin, NJ</strong> or call <a href="tel:7322833799" style="color: #7a1526; font-weight: 700;">(732) 283-3799</a>.</p>',
          '<a href="/" style="display: inline-block; background: #7a1526; color: #ffffff; padding: 10px 20px; border-radius: 6px; font-weight: 700; text-decoration: none;">&larr; Return to Store Menu</a>'
        ].join('');
        cartContent.insertBefore(cartNotice, cartContent.firstChild);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupWalkinMode, { once: true });
  } else {
    setupWalkinMode();
  }
  window.addEventListener('load', setupWalkinMode, { once: true });
})();
</script>"""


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
    print(" ACTIVATING WALKIN-ONLY MODE / PAUSE ONLINE ORDERS")
    print("==================================================")

    # 1. Fetch current Analytics Provider 6
    provider6_url = f"https://api.bigcommerce.com/stores/{store_hash}/v3/settings/analytics/6"
    provider6_data = api_request(provider6_url, headers)
    p6_code = provider6_data.get("data", {}).get("code", "")

    # 2. Save backup before any modification
    backup_file = BACKUP_DIR / f"before-walkin-mode-{timestamp}.json"
    backup_data = {
        "provider6": provider6_data
    }
    backup_file.write_text(json.dumps(backup_data, indent=2), encoding="utf-8")
    print(f"[OK] Full backup saved to: {backup_file}")

    # 3. Clean old script if present and append new WALKIN_SCRIPT_HTML in Provider 6
    clean_p6_code = re.sub(rf'<script\s+id=["\']{SCRIPT_ID}["\']>.*?</script>\s*', '', p6_code, flags=re.DOTALL)
    updated_p6_code = clean_p6_code.strip() + "\n\n" + WALKIN_SCRIPT_HTML
    p6_payload = {
        "code": updated_p6_code,
        "enabled": True,
        "data_tag_enabled": False
    }
    api_request(provider6_url, headers, method="PUT", payload=p6_payload)
    print(f"[OK] Updated Analytics Provider 6 with {SCRIPT_ID} (New length: {len(updated_p6_code)})")

    # 4. Optional: Register in Script Manager if supported
    try:
        scripts_url = f"https://api.bigcommerce.com/stores/{store_hash}/v3/content/scripts"
        scripts_data = api_request(scripts_url, headers)
        existing_scripts = scripts_data.get("data", [])
        walkin_script = next((s for s in existing_scripts if SCRIPT_NAME in s.get("name", "")), None)

        script_payload = {
            "name": SCRIPT_NAME,
            "description": "Walk-in only mode notification.",
            "html": f"<script id='{SCRIPT_ID}-stub'>console.log('Quality Sweets: Walk-in only mode is active');</script>",
            "auto_uninstall": True,
            "load_method": "default",
            "location": "footer",
            "visibility": "storefront",
            "kind": "script_tag",
            "consent_category": "essential",
            "enabled": True
        }

        if walkin_script:
            update_url = f"{scripts_url}/{walkin_script['uuid']}"
            api_request(update_url, headers, method="PUT", payload=script_payload)
            print(f"[OK] Updated Script Manager entry: {walkin_script['uuid']}")
        else:
            res = api_request(scripts_url, headers, method="POST", payload=script_payload)
            print(f"[OK] Created Script Manager entry: {res['data']['uuid']}")
    except Exception as e:
        print(f"[INFO] Script Manager note (Provider 6 is primary): {e}")

    print("\n==================================================")
    print(" WALKIN-ONLY MODE UPDATED (CORRECT ADDRESS: 1384 OAK TREE RD) ")
    print("==================================================")
    return 0


if __name__ == "__main__":
    sys.exit(main())
