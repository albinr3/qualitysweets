import urllib.request
import re

html = urllib.request.urlopen(urllib.request.Request('https://qualitysweetsnj.com/cart.php', headers={'User-Agent': 'Mozilla/5.0'})).read().decode('utf-8', 'ignore')

print('Cart page fetched. Length:', len(html))
print('Title:', re.findall(r'<title>(.*?)</title>', html, re.I))
btns = re.findall(r'<a[^>]*checkout[^>]*>|<input[^>]*checkout[^>]*>', html, re.I)
print('Checkout buttons:', btns)

