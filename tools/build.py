"""Build the static GitHub Pages artifact. Never copy the repository root."""
from html.parser import HTMLParser
from pathlib import Path
from shutil import copyfile
from hashlib import sha256
import os
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://digitale-welt.app/"
PUBLIC = {
    "index.html", "404.html", "assets/github.svg", "CNAME", "robots.txt", "sitemap.xml", "assets/icon.svg",
    "assets/font/dm-sans.woff2", "assets/font/OFL.txt", "assets/readme/startseite.jpg",
    "assets/lab/entwurf0.webp", "assets/lab/entwurf1.webp", "assets/lab/entwurf2.webp",
    "assets/winter/szenen.js", "assets/ton/tracks.js", "assets/ton/tracks-105.js", "assets/ton/tracks-120.js",
    "assets/lab/abend.webp", "assets/lab/feld.mp3", "assets/lab/gleis.webp", "assets/lab/kristall.webp",
    "assets/lab/park.webp", "assets/lab/wartebank.webp", "assets/lab/markt.webp",
    "assets/lab/atelier.webp", "assets/lab/rucksack.webp",
    "assets/lab/ansage0.mp3", "assets/lab/ansage1.mp3", "assets/lab/ansage2.mp3",
    "assets/lab/chorus.mp3", "assets/lab/skate.webp", "assets/lab/erde.webp",
    "assets/werkstatt/dosen-pruefung.webp", "assets/werkstatt/fahrrad-aushang.webp",
    "assets/werkstatt/robotermodell.webp",
}
PUBLIC.update(f"assets/lab/{name}.webp" for name in
              ("bild", "buch", "clips", "feed", "lupe", "mikro", "musik", "wort",
               "ki-netz", "ki-sortieren", "datenschutz", "roboter", "ablauf", "tonspur"))
PUBLIC.update(f"assets/lab/{name}{i}.webp" for name in ("bahn", "rad", "turm", "zug") for i in range(4))


def minify_css(text):
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"[ \t]*\n[ \t]*", "\n", text)
    text = re.sub(r"\n+", "\n", text)
    return text.strip()


def clean_js(text):
    return "\n".join(line for line in text.splitlines() if line.strip() and not line.lstrip().startswith("//"))


class Includes(HTMLParser):
    def __init__(self):
        super().__init__()
        self.groups = {"css": [], "js": []}

    """Only scripts and stylesheets referenced by the entry point are public."""
    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "script":
            path, pattern = values.get("src", ""), r"js/(?:[a-z0-9-]+/)*[a-z0-9-]+\.js"
        elif tag == "link" and values.get("rel") == "stylesheet":
            path, pattern = values.get("href", ""), r"css/[a-z0-9-]+\.css"
        else:
            return
        if not re.fullmatch(pattern, path):
            raise ValueError(f"Unexpected resource: {path!r}")
        self.groups[path.rsplit(".", 1)[1]].append(path)
        PUBLIC.add(path)

    def bundle(self, index):
        """Keep source order, isolate JS statements, and version by content."""
        assets = {}
        bundle_names = {}
        for ext, files in self.groups.items():
            divider = "\n;\n" if ext == "js" else "\n"
            content = divider.join((ROOT / f).read_text(encoding="utf-8") for f in files)
            content = minify_css(content) if ext == "css" else clean_js(content)
            tag = '<script defer src="{}"></script>' if ext == "js" else '<link rel="stylesheet" href="{}">'
            digest = sha256(content.encode()).hexdigest()[:14]
            name = f"{ext}/welt-{digest}.{ext}"
            assets[name] = content
            bundle_names[ext] = name
            for i, original in enumerate(files):
                before = tag.format(original)
                if index.count(before) != 1:
                    raise ValueError(f"Check entry point for {original}")
                index = index.replace(before, tag.format(name) if i == 0 else "")
        index = index.replace(
            "</title>",
            '</title>\n'
            '  <link rel="preload" href="assets/font/dm-sans.woff2" as="font" type="font/woff2" crossorigin>\n'
            '  <link rel="preload" href="assets/lab/skate.webp" as="image" type="image/webp" fetchpriority="high">'
        )
        return re.sub(r"(?m)^[ \t]+\n", "", index), assets, bundle_names



def with_analytics(index):
    """Only enable cookieless visit counts in configured Pages builds."""
    token = os.environ.get("CF_WEB_ANALYTICS_TOKEN", "").strip()
    if not token:
        return index
    if not re.fullmatch(r"[a-fA-F0-9]{32}", token):
        raise ValueError("Expected the public 32-digit hexadecimal Cloudflare Web Analytics site token.")
    replacements = {
        "script-src 'self';": "script-src 'self' https://static.cloudflareinsights.com;",
        "connect-src 'none'": "connect-src https://cloudflareinsights.com/cdn-cgi/rum",
        "</body>": (
            '  <script type="module" crossorigin="anonymous" referrerpolicy="no-referrer" '
            'src="https://static.cloudflareinsights.com/beacon.min.js" '
            f"data-cf-beacon='{{\"token\":\"{token}\",\"spa\":false}}'></script>\n</body>"
        ),
    }
    for old, new in replacements.items():
        if index.count(old) != 1:
            raise ValueError(f"Check analytics insertion point: {old}")
        index = index.replace(old, new)
    return index


def build(out):
    index = (ROOT / "index.html").read_text(encoding="utf-8")
    if (ROOT / "CNAME").read_text().strip() != "digitale-welt.app":
        raise ValueError("Check CNAME before building.")
    includes = Includes()
    includes.feed(index)
    entries = set(includes.groups["js"] + includes.groups["css"])
    if f'rel="canonical" href="{ORIGIN}"' not in index:
        raise ValueError("Check the canonical domain.")
    if out.exists() and any(out.iterdir()):
        raise SystemExit("Use a new or empty output directory to avoid publishing stale files.")
    for name in sorted(PUBLIC):
        source = ROOT / name
        if source.resolve() != source or not source.is_file():
            raise ValueError(f"Missing file or symlink: {name}")
        if source.suffix in {".html", ".js", ".css"}:
            body = source.read_text(encoding="utf-8")
            if any(k in body.lower() for k in ('#datenschutz','#impressum','recht-entwurf','legaldraft','[vorname und nachname]','datenschutz.js')):
                raise ValueError(f"Local-only page or link detected in {name}")
            if "assets/material/" in body or "sourceMappingURL=" in body or "http://" in body:
                raise ValueError(f"Review private, mapped or insecure resources in {name}")
        if name in entries or name in {"index.html", "404.html"}:
            continue
        target = out / name
        target.parent.mkdir(parents=True, exist_ok=True)
        copyfile(source, target)
    index, assets, bundle_names = includes.bundle(index)
    for name, content in assets.items():
        target = out / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content, encoding="utf-8")
    (out / "index.html").write_text(with_analytics(index), encoding="utf-8")
    error_page = (ROOT / "404.html").read_text(encoding="utf-8")
    css_pair = '  <link rel="stylesheet" href="/css/style.css">\n  <link rel="stylesheet" href="/css/welt.css">'
    if error_page.count(css_pair) != 1:
        raise ValueError("Check stylesheet tags in 404.html")
    error_page = error_page.replace(css_pair, f'  <link rel="stylesheet" href="/{bundle_names["css"]}">')
    (out / "404.html").write_text(error_page, encoding="utf-8")
    print(f"{len(PUBLIC - entries) + len(assets)} files for {ORIGIN} in {out}")


if __name__ == "__main__":
    build(Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "_site")
