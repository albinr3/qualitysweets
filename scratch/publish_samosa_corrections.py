import json
import re
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

root = Path('.')
env = {}
for line in (root / '.env').read_text(encoding='utf-8').splitlines():
    if '=' in line and not line.lstrip().startswith('#'):
        key, value = line.split('=', 1)
        env[key.strip()] = value.strip().strip('"').strip("'")
base = 'https://api.bigcommerce.com/stores/' + env['BIGCOMMERCE_STORE_HASH']
headers = {'X-Auth-Token': env['BIGCOMMERCE_ACCESS_TOKEN'], 'Accept': 'application/json', 'Content-Type': 'application/json'}

def request(path, method='GET', payload=None):
    data = json.dumps(payload).encode('utf-8') if payload is not None else None
    req = urllib.request.Request(base + path, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.load(response)

page = request('/v2/pages/22')
category = request('/v2/categories/21')
old_page = page['body'].replace('\r\n', '\n')
old_category = category['description'].replace('\r\n', '\n')
assert old_page == (root / 'scratch/published_samosas.html').read_text(encoding='utf-8')
assert old_category == (root / 'scratch/published_catering.html').read_text(encoding='utf-8')
assert page['url'].rstrip('/') == '/menu/samosas'

new_category = old_category
def replace(old, new):
    global new_category
    if new_category.count(old) != 1:
        raise ValueError('Expected exactly one match: ' + old[:120])
    new_category = new_category.replace(old, new)

replace('Fresh handmade samosas, artisan mithai, gift boxes, and prasad prepared daily on Oak Tree Road. Available for local counter pickup or Tri-State event delivery.', 'Fresh handmade samosas, artisan mithai, gift boxes, and prasad prepared daily on Oak Tree Road. Ask about pickup and delivery options for catering orders.')
replace('Samosa Catering &amp; Party Trays</h3><p>Piping-hot handmade samosas paired with fresh tamarind and mint chutneys, from 50 to 1,000+ pieces.', 'Fresh Samosas</h3><p>Fresh handmade samosas are $1.75 each. Call to ask about availability and pickup.')
replace('Explore Party &amp; Bulk Orders', 'Explore Samosas')
replace('alt="Freshly fried samosa platters for party catering"', 'alt="Fresh samosas"')
local_category = (root / 'content/catering/index.html').read_text(encoding='utf-8')
section_pattern = r'<section class="qs-section qs-feature" id="bulk-orders".*?</section>'
old_section = re.search(section_pattern, new_category, re.S).group(0)
new_section = re.search(section_pattern, local_category, re.S).group(0)
new_section = new_section.replace('alt="Fresh samosas" loading="lazy"', 'alt="Fresh samosas" width="350" height="350" loading="lazy" decoding="async"')
replace(old_section, new_section)
replace('Select samosa trays, sweets, live stations, favor boxes, or prasad.', 'Select sweets, live stations, favor boxes, or prasad.')
replace('Equipped to fulfill large orders reliably, from 50 samosas to 1,000+ piece event batches.', 'Ask our team about availability for your event order.')
replace('From party trays of hot samosas and golden jalebi to bulk Gud Para and handcrafted Kaju Rolls, here is a look at recent orders leaving our kitchen for celebrations across NJ, NY, and CT.', 'From golden jalebi to bulk Gud Para and handcrafted Kaju Rolls, here is a look at items prepared in our kitchen.')
replace('alt="Trays of fried samosas ready for event delivery"', 'alt="Freshly fried samosas at Quality Sweets"')
replace('Fresh Samosa Party Trays</h3><p>50 to 1,000+ pieces, fried fresh for parties, family gatherings, and corporate events.', 'Fresh Samosas</h3><p>Fresh samosas are $1.75 each. Call to ask about availability and pickup.')
replace('We recommend at least 48 hours for standard party trays (50 to 100 samosas), and 1 to 2 weeks for large wedding orders, custom favor boxes, or festival temple batches.', 'Lead times vary. Please contact the store with your date and order details to confirm availability.')
replace('Yes. We offer fixed pricing on 50-samosa ($62.50) and 100-samosa ($120.00) party trays, with mint and tamarind chutneys included. We also offer custom volume pricing for orders of 250 to 1,000+ pieces.', 'Samosas are $1.75 each. Call (732) 283-3799 to ask about availability and pickup. Special samosa tray packages are not offered.')
replace('placeholder="e.g., 75 guests or 250 samosas"', 'placeholder="e.g., 75 guests"')

new_page = (root / 'content/menu/samosas.html').read_text(encoding='utf-8')
for body in [new_page, new_category]:
    assert '$1.75' in body
    for bad in ['$62.50', '$120.00', '50 to 1,000+', 'Volume Pricing']:
        assert bad.lower() not in body.lower(), bad

backup_dir = root / 'scripts/backups'
backup_dir.mkdir(exist_ok=True)
timestamp = datetime.now(timezone.utc).strftime('%Y%m%d_%H%M%S')
backup = backup_dir / ('samosa_price_correction_' + timestamp + '.json')
backup.write_text(json.dumps({'page': page, 'category': category}, ensure_ascii=False, indent=2), encoding='utf-8')
print('Backed up current page and category.', flush=True)

request('/v2/pages/22', 'PUT', {'body': new_page, 'meta_description': 'Fresh, never-frozen samosas ($1.75 each) and samosa chaat ($8) at Quality Sweets in Iselin, NJ. Walk-in takeout. Call (732) 283-3799.'})
check_page = request('/v2/pages/22')
assert check_page['body'].replace('\r\n', '\n') == new_page.replace('\r\n', '\n')
print('Published and verified samosa page.', flush=True)

request('/v2/categories/21', 'PUT', {'description': new_category})
check_category = request('/v2/categories/21')
assert check_category['description'].replace('\r\n', '\n') == new_category.replace('\r\n', '\n')
print('Published and verified catering category.', flush=True)
