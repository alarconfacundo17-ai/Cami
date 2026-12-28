# Arma la carpeta "publicar/" lista para subir a Netlify (o cualquier hosting gratis).
# Uso: python3 sitio/armar.py   (desde la raíz del repo)
import os, re, shutil, subprocess, sys
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'demos/unificada/armar.py')], check=True)
R = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(R)
OUT = os.path.join(R, 'publicar')
PAGES = {  # destino : origen
  'index.html': 'demos/unificada/index.html',
  'ejemplos/barberia/index.html': 'demos/barberia/publicada.html',
  'ejemplos/unas/index.html': 'demos/unas/index.html',
  'ejemplos/burger/index.html': 'demos/burger/index.html',
  'ejemplos/link/index.html': 'demos/productos/link/index.html',
  'ejemplos/kit-whatsapp/index.html': 'demos/productos/kit-whatsapp/index.html',
  'ejemplos/disenos/index.html': 'demos/productos/disenos/index.html',
  'pedido/index.html': 'demos/productos/pedido/index.html',
  'pedido/gracias/index.html': 'demos/productos/pedido/gracias/index.html',
}
LINKS = {
  'https://claude.ai/artifact/VZwUYx4dkVRt7a2EXdXYrW': '/',
  'https://claude.ai/artifact/RKfYsYXUMEKiW6qrA3oDjT': '/guias/',
  'https://claude.ai/artifact/AZEuKuFV6dqxoixgATYEbY': '/respuestas/',
  'https://claude.ai/artifact/Cp8huG887zKUWcbmS3VvbP': '/ejemplos/barberia/',
  'https://claude.ai/artifact/DkbRCjo1movKpCpgn9UEHx': '/ejemplos/unas/',
  'https://claude.ai/artifact/9JDuR9bbcTdAXtq8WzQZPu': '/ejemplos/burger/',
}
HEAD = ('<!doctype html>\n<html lang="es-AR">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n{extra}'
        '<style>body{{margin:0}}img{{max-width:100%}}[hidden]{{display:none!important}}</style>\n')
OG = ('<meta name="description" content="Ideas gratis y webs para negocios: respuestas para WhatsApp, guías, servicios con precio y ejemplos.">\n'
      '<meta property="og:title" content="Negocios + IA">\n'
      '<meta property="og:description" content="Lo gratis y lo que te armamos para tu negocio, en un solo lugar.">\n')
shutil.rmtree(OUT, ignore_errors=True)
for dst, src in PAGES.items():
    h = open(os.path.join(ROOT, src), encoding='utf-8').read()
    for a, b in LINKS.items():
        h = h.replace(a + '#', b + '#').replace(a, b)
    left = re.findall(r'https://claude\.ai/artifact/\w+', h)
    assert not left, (dst, left)
    if not h.lstrip().lower().startswith('<!doctype'):
        h = HEAD.format(extra=OG if dst == 'index.html' else '') + h + '\n</html>\n'
    p = os.path.join(OUT, dst); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8').write(h)
    print('ok', dst)

# imágenes de la página unificada
shutil.copytree(os.path.join(ROOT, 'demos/unificada/img'), os.path.join(OUT, 'img'))
shutil.copytree(os.path.join(ROOT, 'demos/productos/disenos/img'), os.path.join(OUT, 'ejemplos/disenos/img'))
# las direcciones viejas llevan a la página nueva (conservan la palabra: /guias/#color -> /#color)
REDIR = ('<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><title>Negocios + IA</title>'
         '<meta http-equiv="refresh" content="0;url=/#{d}"><script>location.replace("/"+(location.hash||"#{d}"))</script></head>'
         '<body><a href="/#{d}">Ir a las guías</a></body></html>')
for d, h in [('guias', 'guias'), ('respuestas', 'respuestas')]:
    os.makedirs(os.path.join(OUT, d), exist_ok=True)
    open(os.path.join(OUT, d, 'index.html'), 'w', encoding='utf-8').write(REDIR.format(d=h))
    print('ok', d + '/ (redirige)')
