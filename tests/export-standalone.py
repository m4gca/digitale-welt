"""Optional convenience export; the modular source works without this step."""
from pathlib import Path
import base64, hashlib, json, re, sys
root = Path(__file__).resolve().parents[1]
target = Path(sys.argv[1]) if len(sys.argv)>1 else root.parent / 'Digitale-Welt.html'
html = (root/'index.html').read_text()
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m:'<style>\n'+(root/m[1]).read_text()+'\n</style>', html)
html = html.replace('<script defer src="js/components/musikstudio.js">', '<script defer src="assets/ton/tracks.js"></script><script defer src="assets/ton/tracks-105.js"></script><script defer src="assets/ton/tracks-120.js"></script><script defer src="js/components/musikstudio.js">')
html = html.replace('<script defer src="js/core/simulations.js">', '<script defer src="assets/winter/szenen.js"></script><script defer src="js/core/simulations.js">')
html = re.sub(r'<script defer src="([^"]+)"></script>', lambda m:'<script>\n'+(root/m[1]).read_text()+'\n</script>', html)
# Inline scripts must run after the static DOM exists.
scripts = re.findall(r'<script>.*?</script>', html, re.S)
html = re.sub(r'<script>.*?</script>', '', html, flags=re.S)
images = {
    image.name: 'data:image/' + ('webp' if image.suffix == '.webp' else 'jpeg') + ';base64,' + base64.b64encode(image.read_bytes()).decode()
    for image in sorted((root / 'assets/werkstatt').iterdir())
    if image.suffix in {'.webp', '.jpg'}
}
lab = {}
for path in sorted((root / 'assets/lab').iterdir()):
    mime = {'.png':'image/png', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.webp': 'image/webp'}.get(path.suffix)
    if mime and not (path.suffix=='.png' and (path.with_suffix('.webp').exists() or path.with_suffix('.jpg').exists())):
        lab[path.name] = 'data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode()
scripts.insert(0, '<script>window.RL = ' + json.dumps({'workshopAssets':images, 'labAssets':lab}) + ';</script>')
font = base64.b64encode((root/'assets/font/dm-sans.woff2').read_bytes()).decode()
html = html.replace('../assets/font/dm-sans.woff2', 'data:font/woff2;base64,'+font)
html = html.replace('</head>', '<!-- DM Sans\n'+(root/'assets/font/OFL.txt').read_text()+'\n-->\n</head>')
html = html.replace('</body>','\n'+'\n'.join(scripts)+'\n</body>')
icon='data:image/svg+xml;base64,'+base64.b64encode((root/'assets/icon.svg').read_bytes()).decode()
html=html.replace('href="assets/icon.svg"','href="'+icon+'"')
mark=base64.b64encode((root/'assets/github.svg').read_bytes()).decode()
html=html.replace('src="assets/github.svg"','src="data:image/svg+xml;base64,'+mark+'"')
# Authorize only the bundled scripts, without unsafe-inline or a server.
hashes = []
for script in scripts:
    body = script[len('<script>'):-len('</script>')]
    digest = hashlib.sha256(body.encode('utf-8')).digest()
    hashes.append("'sha256-" + base64.b64encode(digest).decode() + "'")
html = html.replace("script-src 'self';", "script-src " + ' '.join(hashes) + ";", 1)
assert 'assets/material/' not in html and 'data:application/pdf;' not in html
target.write_text(html)
print(target)
