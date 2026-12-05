#!/usr/bin/env bash
# Lints every src/href/poster/media data URL on the pages: local files exist,
# local fragments resolve, nothing points at the private app repo. By default the
# same local URLs are checked against the live GitHub Pages deployment; set
# CHECK_LIVE=0 for pre-merge local validation of not-yet-deployed pages.
set -uo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
BASE="https://nkunal1992.github.io/Trakisilo-site"
fail=0
cd "$HERE"

python3 - <<'PY' > /tmp/site-links.txt
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urldefrag, unquote

root = Path.cwd()
pages = [Path(p) for p in ['index.html', 'features.html', 'download.html', 'guide.html', 'docs.html', 'blog.html', 'roadmap.html', '404.html']]
pages += sorted(Path('docs').glob('*.html'))
pages += sorted(Path('blog').glob('*.html'))
attrs = {'src', 'href', 'poster', 'data-src', 'data-src-light', 'data-poster-light'}

class Scan(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.urls = []
        self.ids = set()
    def handle_starttag(self, tag, attrs_list):
        for name, value in attrs_list:
            if name == 'id' and value:
                self.ids.add(value)
            if name in attrs and value:
                self.urls.append(value)
    def handle_startendtag(self, tag, attrs_list):
        self.handle_starttag(tag, attrs_list)

scans = {}
rows = []
for page in pages:
    if not page.exists():
        continue
    scan = Scan()
    scan.feed(page.read_text(errors='replace'))
    scans[str(page)] = scan
    for raw in scan.urls:
        rows.append((str(page), raw))

def local_target(page, raw):
    if raw.startswith(('http://', 'https://', 'mailto:', 'tel:', 'data:', 'javascript:')):
        return None
    nofrag, frag = urldefrag(raw)
    pathpart = nofrag.split('?', 1)[0]
    if not pathpart:
        target = Path(page)
    elif pathpart.startswith('/'):
        target = Path(unquote(pathpart.lstrip('/')))
    else:
        target = (Path(page).parent / unquote(pathpart)).resolve().relative_to(root.resolve())
    return target, frag

seen = set()
for page, raw in rows:
    if raw in ('', '#'):
        continue
    if raw.startswith('#'):
        if raw[1:] not in scans[page].ids:
            print('BADFRAG', raw)
        continue
    if raw.startswith(('https://github.com/nkunal1992/Trakisilo/', 'http://github.com/nkunal1992/Trakisilo/')) or raw in ('https://github.com/nkunal1992/Trakisilo', 'http://github.com/nkunal1992/Trakisilo'):
        print('PRIVATE-LINK', raw)
        continue
    if raw.startswith(('http://', 'https://', 'mailto:', 'tel:', 'data:', 'javascript:')):
        print('EXT ', raw)
        continue
    resolved = local_target(page, raw)
    if not resolved:
        continue
    target, frag = resolved
    key = str(target)
    exists = (root / target).exists()
    status = 'ok  ' if exists else 'MISS'
    print(status, raw)
    if exists and frag and target.suffix == '.html':
        target_scan = scans.get(str(target))
        if target_scan is None:
            target_scan = Scan()
            target_scan.feed((root / target).read_text(errors='replace'))
            scans[str(target)] = target_scan
        if frag not in target_scan.ids:
            print('BADFRAG', raw)
    if key not in seen:
        seen.add(key)
        # The live check uses the URL path as it appears on the deployed site.
        live = '/' + str(target).replace('\\', '/')
        print('LIVEPATH', live)
PY

cat /tmp/site-links.txt | grep -v '^LIVEPATH'
grep -c "^EXT" /tmp/site-links.txt | xargs echo "external links:"
grep -c "^ok"  /tmp/site-links.txt | xargs echo "local references ok:"
grep -c "^LIVEPATH" /tmp/site-links.txt | xargs echo "unique local targets:"
if grep -q -E "^(MISS|PRIVATE-LINK|BADFRAG)" /tmp/site-links.txt; then
  grep -E "^(MISS|PRIVATE-LINK|BADFRAG)" /tmp/site-links.txt
  fail=1
fi

# live check — new pages are expected to 404 before merge, so local pre-merge
# validation can opt out with CHECK_LIVE=0. After deploy this must be green.
if [ "${CHECK_LIVE:-1}" != "0" ]; then
  awk '/^LIVEPATH/{print $2}' /tmp/site-links.txt | sort -u | while read -r path; do
    code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "$BASE$path")
    [ "$code" = 200 ] || echo "LIVE-$code $path"
  done > /tmp/site-live.txt
  cat /tmp/site-live.txt
  [ -s /tmp/site-live.txt ] && fail=1
else
  echo "live check skipped (CHECK_LIVE=0)"
fi

# the stable macOS download link must resolve through the latest-release redirect
code=$(curl -s -o /dev/null -w '%{http_code}' -L --max-time 30 \
  "https://github.com/nkunal1992/Trakisilo-site/releases/latest/download/Trakisilo-macOS-universal.dmg")
[ "$code" = 200 ] || { echo "DMG-$code stable macOS download link"; fail=1; }

# CSS-var lint — every var(--x) used must be defined somewhere in site.css
defs=$(grep -oE '\-\-[a-zA-Z0-9-]+:' assets/site.css | tr -d ':' | sort -u)
uses=$(grep -oE 'var\(--[a-zA-Z0-9-]+\)' assets/site.css | sed -E 's/var\(|\)//g' | sort -u)
missing=$(comm -13 <(echo "$defs") <(echo "$uses"))
if [ -n "$missing" ]; then
  echo "CSS-VAR undefined: $missing"; fail=1
fi

[ "$fail" = 0 ] && echo "ALL GREEN" || exit 1
