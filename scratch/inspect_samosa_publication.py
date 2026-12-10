import difflib
import json
import subprocess
import urllib.request
from pathlib import Path

env = {}
for line in Path('.env').read_text(encoding='utf-8').splitlines():
    if '=' in line and not line.lstrip().startswith('#'):
        key, value = line.split('=', 1)
        env[key.strip()] = value.strip().strip('"').strip("'")
base = 'https://api.bigcommerce.com/stores/' + env['BIGCOMMERCE_STORE_HASH']
headers = {'X-Auth-Token': env['BIGCOMMERCE_ACCESS_TOKEN'], 'Accept': 'application/json'}

def get(path):
    request = urllib.request.Request(base + path, headers=headers)
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)

for path, api, field in [
    ('content/menu/samosas.html', '/v2/pages/22', 'body'),
    ('content/catering/index.html', '/v2/categories/21', 'description'),
]:
    obj = get(api)
    remote = obj.get(field, '').replace('\r\n', '\n')
    Path('scratch/' + ('published_samosas.html' if field == 'body' else 'published_catering.html')).write_text(remote, encoding='utf-8')
    previous = subprocess.run(['git', 'show', 'HEAD:' + path], capture_output=True, check=True).stdout.decode('utf-8').replace('\r\n', '\n')
    print(path, 'remote length:', len(remote), 'previous length:', len(previous), 'matching:', remote.strip() == previous.strip())
    if remote.strip() != previous.strip():
        diff = list(difflib.unified_diff(previous.splitlines(), remote.splitlines(), n=1))
        print('Diff lines:', len(diff))
        print('\n'.join(line[:700] for line in diff[:35]))

for path in ['/menu/samosas/', '/catering/', '/catering/bulk-samosa-orders/']:
    req = urllib.request.Request('https://qualitysweetsnj.com' + path, headers={'User-Agent': 'Mozilla/5.0', 'Cache-Control': 'no-cache'})
    with urllib.request.urlopen(req, timeout=30) as res:
        body = res.read().decode('utf-8', errors='replace')
        print(path, 'HTTP', res.status, 'final URL:', res.url, 'old prices:', '$62.50' in body, '$120.00' in body, '$1.75:', '$1.75' in body)
