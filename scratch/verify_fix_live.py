import urllib.request
import re

for url in ['https://qualitysweetsnj.com/', 'https://qualitysweetsnj.com/kaju-katli/']:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    html = urllib.request.urlopen(req).read().decode('utf-8', 'ignore')
    print('Testing URL:', url)
    print('  - Contains Temporary Store Notice:', 'Temporary Store Notice' in html)
    print('  - Contains Temporary Measure:', 'Temporary Measure' in html)
    print('  - Contains Until Further Notice:', 'Until Further Notice' in html)
    
    idx = html.find('id="qs-walkin-only-mode"')
    if idx != -1:
        script_snippet = html[idx:idx+5000]
        bad_q = re.findall(r'\?\s+[A-Za-z]+', script_snippet)
        print('  - Corrupt ? in script snippet:', bad_q)

