import urllib.request
import re

html = urllib.request.urlopen(urllib.request.Request('https://qualitysweetsnj.com/kaju-katli/', headers={'User-Agent': 'Mozilla/5.0'})).read().decode('utf-8', 'ignore')

idx = html.find('qs-pdp-walkin-box')
if idx != -1:
    print('PDP box snippet:')
    print(html[idx:idx+1500])

