import re

with open('scratch/live_provider_6.html', 'r', encoding='utf-8') as f:
    code = f.read()

pattern = r'\n*(?:<!-- QUALITY SWEETS - TEMPORARY IN-STORE WALKIN ONLY & ONLINE ORDERS PAUSED -->\s*)+<script id="qs-walkin-only-mode">[\s\S]*?</script>\s*'
match = re.search(pattern, code)

if match:
    print('Found match! Length:', len(match.group(0)))
    cleaned = re.sub(pattern, '\n', code).rstrip() + '\n'
    print('Original length:', len(code))
    print('Cleaned length:', len(cleaned))
    ids = re.findall(r'<script\s+id=["\']([^"\']+)["\']', cleaned)
    print('Remaining script IDs:', ids)
    has_walkin = 'walkin' in cleaned.lower() or 'online orders paused' in cleaned.lower()
    print('Has walkin/paused terms?:', has_walkin)
else:
    print('No match found!')

