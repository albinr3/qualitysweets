import urllib.request
import re

urls = [
    ("Homepage", "https://qualitysweetsnj.com/"),
    ("Product Page (Kaju Katli)", "https://qualitysweetsnj.com/kaju-katli/"),
    ("Category Page (Traditional Mithai)", "https://qualitysweetsnj.com/traditional-mithai/"),
    ("Cart Page", "https://qualitysweetsnj.com/cart.php")
]

print("=== VERIFYING LIVE STOREFRONT ===")
for name, url in urls:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    try:
        html = urllib.request.urlopen(req).read().decode("utf-8", "ignore")
        has_script = "qs-walkin-only-mode" in html
        has_bar_id = "qs-walkin-top-bar" in html or "qs-walkin-styles" in html
        print(f"[{name}]")
        print(f"  URL: {url}")
        print(f"  Status: 200 OK")
        print(f"  qs-walkin-only-mode script present: {has_script}")
        print(f"  qs-walkin-styles present: {has_bar_id}")
    except Exception as e:
        print(f"[{name}] ERROR: {e}")

