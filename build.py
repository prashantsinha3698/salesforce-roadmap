#!/usr/bin/env python3
"""Assemble index.html from src/ parts.

  python3 build.py            build index.html (prints its size)
  python3 build.py --serve    build, then serve the site at http://localhost:8000 and open it
"""
import os,shutil,subprocess,datetime
D=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(D,'src')
def r(n): return open(os.path.join(S,n),encoding='utf-8').read()
js_parts=['data-core.js','data-videos.js','ch-0.js','ch-a.js','ch-b.js','ch-c.js','ch-d.js','ch-g.js','interview.js','projects.js','explore.js','career.js','site.js','app.js']
js='\n'.join(r(n) for n in js_parts if os.path.exists(os.path.join(S,n)))
for bad in ('</script','<!--','<script'):
    assert bad not in js, 'unsafe sequence in JS: '+bad
# Text versions for search engines, AI assistants and no-JavaScript readers (see tools/crawlers.mjs).
# Without Node the last generated copies are used.
if shutil.which('node'):
    subprocess.run(['node',os.path.join(D,'tools','crawlers.mjs')]+js_parts[:-1],check=True)
else:
    print('note: Node not found, so llms.txt and the plain-text outline were not refreshed')
head=r('head.html')+r('schema.html')
shell=r('shell.html'); assert shell.count('<main>')==1
shell=shell.replace('<main>','<main>\n'+r('outline.html'))
out='<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+head+'<style>\n'+r('style.css')+'</style>\n</head>\n<body>\n'+shell+'\n<script>\n(function(){\n"use strict";\n'+js+'\n})();\n</script>\n</body>\n</html>\n'
idx=os.path.join(D,'index.html'); smap=os.path.join(D,'sitemap.xml'); URL='https://www.prashantsinha.dev/roadmaps/salesforce'
old=open(idx,encoding='utf-8').read() if os.path.exists(idx) else ''
# <lastmod> moves only when the page really changed
if old!=out or not os.path.exists(smap):
    open(smap,'w',encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n<url>\n<loc>%s</loc>\n<lastmod>%s</lastmod>\n<image:image><image:loc>%s/share.png</image:loc></image:image>\n</url>\n</urlset>\n'%(URL,datetime.date.today().isoformat(),URL))
open(idx,'w',encoding='utf-8').write(out)
print('built', len(out), 'bytes')

if __name__=='__main__':
    import sys
    if '--serve' in sys.argv:
        import http.server,socketserver,webbrowser,functools
        port=8000
        for a in sys.argv:
            if a.startswith('--port='): port=int(a.split('=',1)[1])
        handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=D)
        socketserver.TCPServer.allow_reuse_address=True
        with socketserver.TCPServer(('127.0.0.1',port),handler) as httpd:
            url='http://localhost:%d/'%port
            print('Serving',url,'- press Ctrl+C to stop')
            try: webbrowser.open(url)
            except Exception: pass
            try: httpd.serve_forever()
            except KeyboardInterrupt: print('\nStopped.')
