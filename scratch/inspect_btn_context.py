import urllib.request
import re

html = urllib.request.urlopen(urllib.request.Request('https://qualitysweetsnj.com/kaju-katli/', headers={'User-Agent': 'Mozilla/5.0'})).read().decode('utf-8', 'ignore')

idx = html.find('Get Directions: 1445 Oak Tree Rd')
if idx != -1:
    print('Button HTML context:')
    print(html[idx-150:idx+250])

