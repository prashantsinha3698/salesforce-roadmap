#!/usr/bin/env python3
"""Assemble index.html from src/ parts.

  python3 build.py            build index.html (prints its size)
  python3 build.py --serve    build, then serve the site at http://localhost:8000 and open it
"""
import os
D=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(D,'src')
def r(n): return open(os.path.join(S,n),encoding='utf-8').read()
js_parts=['data-core.js','data-videos.js','ch-a.js','ch-b.js','ch-c.js','ch-d.js','ch-g.js','interview.js','projects.js','explore.js','career.js','site.js','app.js']
js='\n'.join(r(n) for n in js_parts if os.path.exists(os.path.join(S,n)))
for bad in ('</script','<!--','<script'):
    assert bad not in js, 'unsafe sequence in JS: '+bad
# Inline the icons so the page works at any path (it's served at prashantsinha.dev/roadmaps/salesforce
# through a rewrite, where relative icon URLs would resolve to the wrong folder).
import base64
def data_uri(name,mime):
    with open(os.path.join(D,name),'rb') as f: return 'data:'+mime+';base64,'+base64.b64encode(f.read()).decode()
head=r('head.html')
head=head.replace('href="favicon.ico"','href="'+data_uri('favicon.ico','image/x-icon')+'"')
head=head.replace('href="favicon.svg"','href="'+data_uri('favicon.svg','image/svg+xml')+'"')
head=head.replace('href="apple-touch-icon.png"','href="'+data_uri('apple-touch-icon.png','image/png')+'"')
out='<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+head+'<style>\n'+r('style.css')+'</style>\n</head>\n<body>\n'+r('shell.html')+'\n<script>\n(function(){\n"use strict";\n'+js+'\n})();\n</script>\n</body>\n</html>\n'
open(os.path.join(D,'index.html'),'w',encoding='utf-8').write(out)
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
