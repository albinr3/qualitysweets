"""Hide the Blueprint-generated heading on the Holi page, leaving its hero heading visible."""
import os
from pathlib import Path
import requests
from dotenv import load_dotenv
root = Path(__file__).resolve().parent.parent
load_dotenv(root / '.env')
base = f"https://api.bigcommerce.com/stores/{os.environ['BIGCOMMERCE_STORE_HASH']}/v2/pages/25"
headers = {'X-Auth-Token': os.environ['BIGCOMMERCE_ACCESS_TOKEN'], 'Accept': 'application/json'}
r = requests.get(base, headers=headers, timeout=30)
r.raise_for_status()
p = r.json()
assert p['url'] == '/seasonal/holi-sweets-snacks/'
old = '#PageHeading .TitleHeading, #PageHeading h1, #PageBreadcrumb { display:none; }'
new = '#LayoutColumn1 > h1.TitleHeading, ' + old
assert p['body'].count(old) == 1
backup = root / 'scripts/backups/holi-page-before-heading-fix.json'
backup.write_text(__import__('json').dumps(p, ensure_ascii=False, indent=2), encoding='utf-8')
r = requests.put(base, headers=headers, json={'body':p['body'].replace(old,new,1)}, timeout=30)
r.raise_for_status()
print('Updated heading visibility for page', p['id'])
