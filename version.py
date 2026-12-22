"""Stamp viewer file links in index.html with a content hash. Run after editing viewer/."""
import hashlib, re
page = open('index.html').read()
stamp = lambda m: f"{m[1]}?v={hashlib.sha1(open(m[1], 'rb').read()).hexdigest()[:8]}"
open('index.html', 'w').write(re.sub(r'(viewer/[\w.-]+\.(?:js|css))(?:\?v=\w+)?', stamp, page))
