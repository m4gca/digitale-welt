"""Optional convenience export; the modular source works without this step."""
from pathlib import Path
import base64, json, re, sys
root = Path(__file__).resolve().parents[1]
target = Path(sys.argv[1]) if len(sys.argv)>1 else root.parent / 'Digitale-Welt.html'
html = (root/'index.html').read_text()
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m:'<style>\n'+(root/m[1]).read_text()+'\n</style>', html)
html = html.replace('<script defer src="js/components/musikstudio.js">', '<script defer src="assets/ton/tracks.js"></script><script defer src="assets/ton/tracks-105.js"></script><script defer src="assets/ton/tracks-120.js"></script><script defer src="js/components/musikstudio.js">')
html = re.sub(r'<script defer src="([^"]+)"></script>', lambda m:'<script>\n'+(root/m[1]).read_text()+'\n</script>', html)
# Inline scripts must run after the static DOM exists.
scripts = re.findall(r'<script>.*?</script>', html, re.S)
html = re.sub(r'<script>.*?</script>', '', html, flags=re.S)
images = {
    image.name: 'data:image/jpeg;base64,' + base64.b64encode(image.read_bytes()).decode()
    for image in sorted((root / 'assets/werkstatt').glob('*.jpg'))
}
lab = {}
for path in sorted((root / 'assets/lab').iterdir()):
    mime = {'.mp3': 'audio/mpeg', '.jpg': 'image/jpeg'}.get(path.suffix)
    if mime:
        lab[path.name] = 'data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode()
scripts.insert(0, '<script>window.RL = ' + json.dumps({'workshopAssets':images, 'labAssets':lab}) + ';</script>')
font = base64.b64encode((root/'assets/font/dm-sans.woff2').read_bytes()).decode()
html = html.replace('../assets/font/dm-sans.woff2', 'data:font/woff2;base64,'+font)
html = html.replace('</head>', '<!-- DM Sans\n'+(root/'assets/font/OFL.txt').read_text()+'\n-->\n</head>')
html = html.replace('</body>','\n'+'\n'.join(scripts)+'\n</body>')
icon='data:image/svg+xml;base64,'+base64.b64encode((root/'assets/icon.svg').read_bytes()).decode()
html=html.replace('href="assets/icon.svg"','href="'+icon+'"')
for name in ['grundlagen.pdf','loesungshinweise.pdf']:
    data='data:application/pdf;base64,'+base64.b64encode((root/'assets/material'/name).read_bytes()).decode()
    html=html.replace('assets/material/'+name,data)
# Convert embedded PDFs into local Blob links at click time. Browsers block
# top-level navigation to data URLs, while Blob PDFs remain usable offline.
bootstrap = '''<script>
document.addEventListener('click',function(event){
  const link=event.target.closest('a[href^="data:application/pdf;base64,"]');
  if(!link)return;
  const bytes=Uint8Array.from(atob(link.getAttribute('href').split(',')[1]),c=>c.charCodeAt(0));
  link.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
});
</script>'''
html=html.replace('</body>',bootstrap+'\n</body>')
target.write_text(html)
print(target)
