"""Publish the approved Holi page and upload its local images to BigCommerce."""
from pathlib import Path
import json
import re
import sys
import requests
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / '.env')
import os
store = os.getenv('BIGCOMMERCE_STORE_HASH')
token = os.getenv('BIGCOMMERCE_ACCESS_TOKEN')
if not store or not token:
    sys.exit('Missing BigCommerce credentials')
base = f'https://api.bigcommerce.com/stores/{store}'
headers = {'X-Auth-Token': token, 'Accept': 'application/json'}
url = '/seasonal/holi-sweets-snacks/'
source = (ROOT / 'content/seasonal/holi-sweets-snacks-draft.html').read_text(encoding='utf-8')
assets = {
    'gujia-holi-sweets-480.webp': ('content/seasonal/gujia-holi-sweets-480.webp', 'Gujia pastries and colorful Holi powder'),
    'gujia-holi-sweets-960.webp': ('content/seasonal/gujia-holi-sweets-960.webp', 'Gujia pastries and colorful Holi powder'),
    'dahi-bhalla-illustrative.png': ('content/seasonal/dahi-bhalla-illustrative.png', 'Illustrative image of dahi bhalla'),
    'samosas-holi-snacks.webp': ('content/seasonal/samosas-holi-snacks.webp', 'Illustrative image of samosas'),
    '../locations/quality-sweets-iselin-mithai-counter.jpg': ('content/locations/quality-sweets-iselin-mithai-counter.jpg', 'Indian sweets at the Quality Sweets counter'),
    '../catering/images/webp/bulk-namkeen-savory-snack-order.webp': ('content/catering/images/webp/bulk-namkeen-savory-snack-order.webp', 'Indian snacks for a group order'),
}
for local, _ in assets.values():
    if not (ROOT / local).is_file():
        sys.exit(f'Missing asset: {local}')
session = requests.Session()
session.headers.update(headers)
pages = session.get(base + '/v2/pages', timeout=30)
pages.raise_for_status()
existing = [p for p in pages.json() if (p.get('url') or '').rstrip('/') == url.rstrip('/') or 'holi' in (p.get('name') or '').lower()]
if existing:
    print('Existing Holi page detected; refusing to overwrite:', [(p.get('id'), p.get('url')) for p in existing])
    sys.exit(2)
cdn = {}
for reference, (local, description) in assets.items():
    path = ROOT / local
    with path.open('rb') as f:
        response = session.post(base + '/v3/catalog/products/176/images', files={'image_file': (path.name, f)}, data={'description': description, 'is_thumbnail': 'false'}, timeout=60)
    response.raise_for_status()
    cdn[reference] = response.json()['data']['url_zoom']
    print('Uploaded:', path.name, flush=True)
backup = ROOT / 'scripts/backups/holi-image-upload-map.json'
backup.parent.mkdir(parents=True, exist_ok=True)
backup.write_text(json.dumps(cdn, indent=2), encoding='utf-8')
style = re.search(r'<style>(.*?)</style>', source, re.S).group(1).split('@media')[0]
style = re.sub(r'(?m)^([ \t]*)([^\s@{}][^{}\n]*)\{', lambda m: m.group(1) + ', '.join('.qs-holi ' + s.strip() for s in m.group(2).split(',')) + ' {', style)
style = style.replace('.qs-holi body {', '.qs-holi {').replace('.qs-holi * {', '.qs-holi, .qs-holi * {')
style += '''
@media (max-width:800px) { .qs-holi .product-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (max-width:600px) { .qs-holi .page { padding:12px 14px 44px; } .qs-holi .hero { padding:30px 22px; grid-template-columns:1fr; } .qs-holi .hero-image { height:210px; } .qs-holi .grid, .qs-holi .product-grid { grid-template-columns:1fr; } .qs-holi .button { display:block; text-align:center; } .qs-holi .section { padding-top:32px; } }
'''
body = re.search(r'<main class="page">(.*?)</main>', source, re.S).group(1)
body = re.sub(r'\s*<h1>[^<]+</h1>', '', body, count=1)
for key, value in cdn.items():
    body = body.replace(key, value)
body = '<style>#PageBreadcrumb { display:none; }\n#LayoutColumn1 > h1.TitleHeading { display:block; color:#541522; font-family:Georgia,serif; font-size:clamp(2rem,5vw,3.5rem); line-height:1.2; margin:24px 20px 12px; }\n' + style + '</style><main class="qs-holi"><div class="page">' + body + '</div></main>'
payload = {'name': 'Holi Sweets and Snacks in Edison, NJ', 'type': 'page', 'url': url, 'body': body, 'is_visible': True, 'meta_title': 'Holi Sweets in Edison, NJ | Quality Sweets', 'meta_description': 'Explore gujia, Indian sweets and snacks for Holi gatherings. Check available products and pickup or shipping options at Quality Sweets.'}
response = session.post(base + '/v2/pages', json=payload, timeout=45)
if not response.ok:
    print('Page creation failed:', response.status_code, response.text[:1000])
    sys.exit(1)
page = response.json()
print('CREATED', page.get('id'), page.get('url'), flush=True)
