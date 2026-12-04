import urllib.request
import re

html = urllib.request.urlopen(urllib.request.Request('https://qualitysweetsnj.com/kaju-katli/', headers={'User-Agent': 'Mozilla/5.0'})).read().decode('utf-8', 'ignore')

match = re.search(r'<form[^>]*id=["\']productDetailsAddToCartForm["\'][^>]*>(.*?)</form>', html, re.DOTALL)
if match:
    print('Form content found, length:', len(match.group(1)))
    print(match.group(0)[:1200])
else:
    print('Form not found by regex')

