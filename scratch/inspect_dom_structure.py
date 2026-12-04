import urllib.request
import re

html = urllib.request.urlopen(urllib.request.Request('https://qualitysweetsnj.com/', headers={'User-Agent': 'Mozilla/5.0'})).read().decode('utf-8', 'ignore')

print('Top level body containers:')
for m in re.finditer(r'<div[^>]*id=["\']([^"\']+)["\'][^>]*>', html[:5000]):
    print('ID:', m.group(1))

header_match = re.search(r'<div[^>]*id=["\']Header["\'][^>]*>', html)
if header_match:
    print('Found Header tag:', header_match.group(0))
    pos = header_match.start()
    print('Context before Header:')
    print(html[max(0, pos-200):pos])

