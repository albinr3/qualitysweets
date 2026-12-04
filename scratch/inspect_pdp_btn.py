import urllib.request
import re

html = urllib.request.urlopen(urllib.request.Request('https://qualitysweetsnj.com/kaju-katli/', headers={'User-Agent': 'Mozilla/5.0'})).read().decode('utf-8', 'ignore')

match = re.search(r'<form[^>]*id=["\']productDetailsAddToCartForm["\'][^>]*>(.*?)</form>', html, re.DOTALL)
if match:
    form = match.group(0)
    btn_area = form[form.find('add-to-cart')-200:form.find('add-to-cart')+300]
    print(btn_area)

