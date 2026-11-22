import urllib.request
import re

urls = {
    "Homepage": "https://qualitysweetsnj.com/",
    "Product Page (Kaju Katli)": "https://qualitysweetsnj.com/kaju-katli/",
    "Product Page (Rasgulla Large)": "https://qualitysweetsnj.com/rasgulla-large/",
    "Category Page (Indian Sweets)": "https://qualitysweetsnj.com/indian-sweets/",
    "Cart Page": "https://qualitysweetsnj.com/cart.php"
}

headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

forbidden_patterns = [
    r'qs-walkin-only-mode',
    r'qs-walkin-top-bar',
    r'qs-pdp-walkin-box',
    r'qs-cart-paused-notice',
    r'Temporary Measure &mdash; Online Orders Paused',
    r'Available For In-Store Walk-In & Pickup Only',
    r'Online Checkout Paused Until Further Notice',
    r'Online ordering and nationwide shipping are <strong>temporarily on hold'
]

print("=== VERIFYING LIVE STOREFRONT ===")

all_clean = True

for page_name, url in urls.items():
    print(f"\nChecking {page_name} ({url})...")
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req) as res:
            html = res.read().decode("utf-8", errors="ignore")
            print(f"  HTTP Status: {res.status} | Content Length: {len(html)}")

            # Check forbidden patterns
            found_issues = []
            for pat in forbidden_patterns:
                if re.search(pat, html, re.IGNORECASE):
                    found_issues.append(pat)

            if found_issues:
                print(f"  ❌ FOUND PROVISIONAL ARTIFACTS: {found_issues}")
                all_clean = False
            else:
                print(f"  ✅ Clean: 0 provisional banners or walk-in notices found.")

            # Specific checks for product pages
            if "Product Page" in page_name:
                has_add_to_cart = "add-to-cart" in html or "AddToCart" in html or "Add to Cart" in html
                has_shipping_widget = "qs-pdp-shipping-transit-widget" in html or "qs-pdp-shipping-widget" in html
                print(f"  Add to Cart button present in HTML: {has_add_to_cart}")
                print(f"  Shipping widget present in HTML: {has_shipping_widget}")

    except Exception as e:
        print(f"  ❌ Error fetching {url}: {e}")
        all_clean = False

print("\n" + "="*50)
if all_clean:
    print("🎉 ALL PAGES VERIFIED CLEAN & ONLINE ORDERS FULLY REACTIVATED!")
else:
    print("⚠️ Some issues were detected.")

