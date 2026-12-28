"""Arma un video de la serie "Si abriera un…": texto.txt, voz (ElevenLabs) y data.js con los tiempos.
Uso: ELEVEN_KEY_FILE=... python3 armar.py a03-lavadero [a04-peluqueria ...]   (escribe en ../edu/<rubro>/)"""
import json, os, re, subprocess, sys, time
sys.path.insert(0, os.path.dirname(__file__))
from rubros import R, ORDEN
NOMBRE = {'a02-pasteleria': 'una pastelería', 'a03-lavadero': 'un lavadero de autos', 'a04-peluqueria': 'una peluquería',
          'a05-unas': 'un estudio de uñas', 'a06-gimnasio': 'un gimnasio', 'a07-veterinaria': 'una veterinaria',
          'a08-ropa': 'una tienda de ropa', 'a09-heladeria': 'una heladería', 'a10-consultorio': 'un consultorio',
          'a11-foodtruck': 'un food truck', 'a12-taller': 'un taller mecánico', 'a13-panaderia': 'una panadería'}
EDU = os.path.join(os.path.dirname(__file__), '..', 'edu')
norm = lambda w: re.sub(r'[^\wáéíóúñü]', '', w.lower())
for key in sys.argv[1:]:
    r = R[key]; d = os.path.join(EDU, key); os.makedirs(d, exist_ok=True)
    i = ORDEN.index(key); nxt = NOMBRE.get(ORDEN[i + 1]) if i + 1 < len(ORDEN) else None
    lines = [f'[confident] {r["intro"]}']
    for n, (title, desc, *_ ) in zip(['Uno', 'Dos', 'Tres'], r['items']):
        lines.append(f'[{"excited" if n != "Dos" else "confident"}] {n}: {title.lower()}. {desc}')
    lines.append(f'[curious] Sígueme: mañana, si abriera {nxt}.' if nxt else '[curious] Sígueme: cada día, un negocio nuevo.')
    open(os.path.join(d, 'texto.txt'), 'w').write('\n'.join(lines) + '\n')
    for _ in range(0 if os.environ.get('SKIP_TTS') else 4):
        ok = subprocess.run(['python3', os.path.join(EDU, 'tts.py'), d], env={**os.environ, 'ELEVEN_MODEL': 'eleven_v3', 'ELEVEN_VOICE': 'pNInz6obpgDQGcFmaJgB'}, capture_output=True).returncode == 0
        if ok: break
        time.sleep(8)
    if os.environ.get('SKIP_TTS'): w = json.load(open(os.path.join(d, 'words.json')))
    else: w = [x for x in json.load(open(os.path.join(d, 'words.json'))) if not re.fullmatch(r'\[.*\]', x[0])]
    for x in w: x[0] = re.sub(r'([?!]["”»]?)\.$', r'\1', x[0])
    json.dump(w, open(os.path.join(d, 'words.json'), 'w'), ensure_ascii=False)
    ws = [norm(x[0]) for x in w]
    starts = [next(j for j, x in enumerate(w) if x[0].lower() == n + ':') for n in ['uno', 'dos', 'tres']]
    cta = max(j for j, x in enumerate(ws) if x == 'sígueme')
    items = []
    for k, (title, desc, html, stamp, sw) in enumerate(r['items']):
        end = starts[k + 1] if k + 1 < 3 else cta
        sa = next((j for j in range(starts[k], end) if ws[j].startswith(norm(sw))), starts[k] + 4)
        size = 104 if len(title) > 20 else 116 if len(title) > 15 else 130
        items.append(dict(at=starts[k], title=title, size=size, html=html, stamp=stamp, stampAt=sa))
    G = 'style="color:#3DDC84"'
    spec = dict(fmt='abriera', last=len(w) - 1, pre=r['pre'], niche=r['niche'], ghost=r['ghost'], nicheSize=r['size'],
                tagL=list(r['tags'][0]), tagR=list(r['tags'][1]), items=items,
                cta=dict(type='sub', at=cta, text=(f'Mañana 👉 <span {G}>si abriera {nxt}</span>' if nxt else f'Sígueme 👉 <span {G}>un negocio nuevo cada día</span>')),
                keys=[r['niche'].lower()] + [norm(x[4]) for x in r['items']] + ['sígueme'])
    open(os.path.join(d, 'data.js'), 'w').write(f'// Serie "Si abriera un…": {key}\nwindow.SPEC = {json.dumps(spec, ensure_ascii=False)};\nwindow.SCENE = FMT.run;\n')
    print(key, f'{w[-1][1]:.1f}s', 'items', starts, 'cta', cta, 'stamps', [it["stampAt"] for it in items])
