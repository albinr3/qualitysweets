import urllib.request
import re

html = urllib.request.urlopen(urllib.request.Request('https://qualitysweetsnj.com/', headers={'User-Agent': 'Mozilla/5.0'})).read().decode('utf-8', 'ignore')

header_match = re.search(r'<div[^>]*id=["\']Header["\'][^>]*>(.*?)<div id="Logo"', html, re.DOTALL)
if header_match:
    print('Header snippet before Logo:')
    print(header_match.group(0)[:500])
else:
    header_start = html.find('id="Header"')
    print(html[header_start:header_start+500])

