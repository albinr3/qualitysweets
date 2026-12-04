"""Publish the Diwali draft and add privacy-safe interaction events to both seasonal pages."""
from pathlib import Path
import json
import os
import re
import sys
import requests
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / '.env')
base = 'https://api.bigcommerce.com/stores/' + os.environ['BIGCOMMERCE_STORE_HASH']
session = requests.Session()
session.headers.update({'X-Auth-Token': os.environ['BIGCOMMERCE_ACCESS_TOKEN'], 'Accept': 'application/json'})
url = '/seasonal/diwali-sweets-online/'
source = (ROOT / 'content/seasonal/diwali-sweets-online-draft.html').read_text(encoding='utf-8')
assets = {
    'diwali-indian-sweets-gift-boxes-800.webp': 'Diwali greeting with Indian sweets and gifts',
    'diwali-indian-sweets-gift-boxes-1600.webp': 'Diwali greeting with Indian sweets and gifts',
    'diwali-mithai-gift-boxes-illustration.webp': 'Illustrative Diwali mithai gift boxes',
    'diwali-corporate-mithai-gift-boxes.webp': 'Illustrative corporate Diwali mithai gift boxes',
    '../catering/images/webp/handcrafted-mithai-kitchen-preparation.webp': 'Mithai prepared in the kitchen',
}
paths = {name: (ROOT / 'content/seasonal' / name).resolve() for name in assets}
for path in paths.values():
    if not path.is_file(): sys.exit('Missing asset: ' + str(path))

def api(method, path, **kwargs):
    response = session.request(method, base + path, timeout=60, **kwargs)
    response.raise_for_status()
    return response.json()

pages = api('GET', '/v2/pages')
if any('diwali' in (p.get('url') or '').lower() or 'diwali' in (p.get('name') or '').lower() for p in pages):
    sys.exit('A Diwali page already exists; stopped to avoid overwriting it.')
holi = next((p for p in pages if (p.get('url') or '').rstrip('/') == '/seasonal/holi-sweets-snacks'), None)
if not holi: sys.exit('Published Holi page not found.')
holi = api('GET', '/v2/pages/' + str(holi['id']))
backup_dir = ROOT / 'scripts/backups'
backup_dir.mkdir(exist_ok=True)
(backup_dir / 'holi-before-seasonal-analytics.json').write_text(json.dumps(holi, indent=2), encoding='utf-8')

cdn = json.loads((backup_dir / 'holi-image-upload-map.json').read_text(encoding='utf-8'))
for name, description in assets.items():
    path = paths[name]
    with path.open('rb') as f:
        result = api('POST', '/v3/catalog/products/176/images', files={'image_file': (path.name, f)}, data={'description': description, 'is_thumbnail': 'false'})
    cdn[name] = result['data']['url_zoom']
    (backup_dir / 'diwali-image-upload-map.json').write_text(json.dumps(cdn, indent=2), encoding='utf-8')
    print('Uploaded', path.name, flush=True)

def scoped_css(css):
    # All declarations in this draft use ordinary rules or nested @media rules.
    out, i = [], 0
    while i < len(css):
        start = css.find('{', i)
        if start < 0: break
        depth, end = 1, start + 1
        while depth and end < len(css):
            if css[end] == '{': depth += 1
            elif css[end] == '}': depth -= 1
            end += 1
        if depth: raise ValueError('Unbalanced CSS')
        selector, body = css[i:start].strip(), css[start + 1:end - 1]
        if selector.startswith('@media'):
            out.append(selector + '{' + scoped_css(body) + '}')
        elif selector == 'html':
            pass
        else:
            parts = [x.strip() for x in selector.split(',')]
            out.append(', '.join('.qs-diwali' if x == 'body' else '.qs-diwali ' + x for x in parts) + '{' + body + '}')
        i = end
    return '\n'.join(out)

style = re.search(r'<style>(.*?)</style>', source, re.S).group(1)
main = re.search(r'<main class="page" id="top">(.*?)</main>', source, re.S).group(0)
main = main.replace('<main class="page" id="top">', '<div class="page" id="top">').replace('</main>', '</div>')
main = re.sub(r'\s*<h1>[^<]+</h1>', '', main, count=1)
html = main
for name, target in cdn.items(): html = html.replace(name, target)

tracking = '''<script id="qs-seasonal-tracking-v1">
(function(){
  var root=document.querySelector('.qs-diwali, .qs-holi'); if(!root || root.dataset.seasonalTracking) return;
  root.dataset.seasonalTracking='1';
  var season=location.pathname.toLowerCase().indexOf('/diwali-')!==-1?'diwali':'holi';
  function send(name,params){if(typeof window.gtag==='function') window.gtag('event',name,params);}
  root.addEventListener('click',function(e){
    var link=e.target.closest && e.target.closest('a[href]'); if(!link || !root.contains(link)) return;
    var href=link.getAttribute('href')||''; if(href.indexOf('#')===0) return;
    var dest; try{dest=new URL(href,location.href);}catch(err){return;}
    if(dest.protocol!=='https:' && dest.protocol!=='http:') return;
    send('seasonal_link_click',{season:season,link_path:dest.pathname,link_text:(link.textContent||'').trim().slice(0,80)});
  });
  var form=root.querySelector('.bulk-form'); if(form){
    var started=false; form.addEventListener('focusin',function(){if(!started){started=true;send('seasonal_form_start',{season:season});}});
    form.addEventListener('submit',function(){if(form.checkValidity())send('seasonal_form_submit_attempt',{season:season});});
  }
})();
</script>'''
body = '<style>#PageBreadcrumb { display:none; }\n#LayoutColumn1 > h1.TitleHeading { display:block; color:#541522; font-family:Georgia,serif; font-size:clamp(2rem,5vw,3.5rem); line-height:1.2; margin:24px 20px 12px; }\n' + scoped_css(style) + '</style><div class="qs-diwali">' + html + '</div>' + tracking
payload = {'name':'Diwali Sweets and Mithai Gift Boxes','type':'page','url':url,'body':body,'is_visible':True,'meta_title':'Diwali Sweets & Gift Boxes | Quality Sweets','meta_description':'Shop mithai and gift boxes for Diwali. Explore sweets for family celebrations and ask about corporate or bulk orders from Quality Sweets.'}
created = api('POST', '/v2/pages', json=payload)
print('Created Diwali page', created.get('id'), created.get('url'), flush=True)
if 'qs-seasonal-tracking-v1' not in holi['body']:
    api('PUT', '/v2/pages/' + str(holi['id']), json={'body':holi['body'] + tracking})
    print('Added seasonal interaction tracking to Holi', flush=True)
