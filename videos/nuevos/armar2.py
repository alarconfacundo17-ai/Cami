"""Formatos nuevos copiados de los competidores: ESCALERA (pirámide de 5 escalones) y CARRERA (3 negocios, el mismo mensaje).
Cada video cierra con su propia palabra clave para comentar (estilo "Comentá PALABRA").
Uso: ELEVEN_KEY_FILE=... python3 armar2.py e1-whatsapp [c1-corte ...]   (escribe en ../edu/<clave>/)
     FAKE=1 python3 armar2.py ...   -> tiempos estimados y voz muda, solo para revisar el diseño."""
import json, os, re, subprocess, sys, time

EDU = os.path.join(os.path.dirname(__file__), '..', 'edu')
norm = lambda w: re.sub(r'[^\wáéíóúñü]', '', w.lower())

V = {
 'e1-whatsapp': dict(fmt='escalera', kw='ESCALERA',
  hook='¿En qué escalón está el <span style="color:#3DDC84">WhatsApp</span> de tu negocio?',
  lines=['[curious] ¿En qué escalón está el WhatsApp de tu negocio?',
         '[confident] Escalón uno: respondes cuando puedes, a mano. Aquí está casi todo el mundo.',
         'Escalón dos: horario y mensaje de ausencia. Nadie se queda sin respuesta.',
         'Escalón tres: catálogo con precios. Ya nadie te pregunta "¿precio?".',
         'Escalón cuatro: respuestas rápidas para las preguntas de siempre. Contestas en dos segundos.',
         '[excited] Escalón cinco: turnos por link. El cliente reserva solo, aunque estés durmiendo.',
         '[confident] ¿En qué escalón estás? Comenta ESCALERA y tu número, y te mando la guía para subir cada escalón.'],
  steps=[('Respondo a mano', 'Respondes cuando puedes 😩', 'CASI TODOS ESTÁN ACÁ 👇'),
         ('Horario + ausencia', 'Nadie queda sin respuesta', None),
         ('Catálogo con precios', 'Nadie te pregunta "¿precio?"', None),
         ('Respuestas rápidas', 'Contestas en 2 segundos ⚡', None),
         ('Turnos por link', 'Reservan solos, aunque duermas 😴', None)]),
 'e2-perfil': dict(fmt='escalera', kw='PERFIL',
  hook='¿En qué escalón está el <span style="color:#3DDC84">Instagram</span> de tu negocio?',
  lines=['[curious] ¿En qué escalón está el Instagram de tu negocio?',
         '[confident] Escalón uno: la foto es el logo, y el nombre no dice qué haces. Aquí está casi todo el mundo.',
         'Escalón dos: el nombre dice tu rubro y tu ciudad. Te encuentran cuando te buscan.',
         'Escalón tres: la bio dice qué resuelves, tu horario, y un link a tu WhatsApp.',
         'Escalón cuatro: destacadas con precios, trabajos y opiniones de clientes.',
         '[excited] Escalón cinco: un link para reservar o pedir sin escribirte. Vendes mientras duermes.',
         '[confident] ¿En qué escalón estás? Comenta PERFIL y tu número, y te mando la guía para subir cada escalón.'],
  steps=[('Solo el logo', 'Nadie sabe qué haces 🤷', 'CASI TODOS ESTÁN ACÁ 👇'),
         ('Rubro + ciudad', 'Te encuentran cuando te buscan 🔎', None),
         ('Bio + WhatsApp', 'Qué resuelves, horario y link', None),
         ('Destacadas', 'Precios, trabajos y opiniones ⭐', None),
         ('Link para reservar', 'Vendes mientras duermes 😴', None)]),
 'c1-corte': dict(fmt='carrera', kw='CARRERA', msg='¿Cuánto sale un corte?', icons=['💈', '💈', '💈'],
  hook='El <span style="color:#3DDC84">MISMO</span> mensaje a 3 barberías',
  lines=['[curious] Tres barberías reciben el mismo mensaje a las nueve de la noche: "¿Cuánto sale un corte?".',
         '[confident] El negocio A responde en un minuto: el precio, y el link para reservar.',
         'El negocio B responde a la hora: "Hola, ¿qué necesitas?".',
         'El negocio C responde al otro día.',
         '[excited] ¿Quién se queda con el cliente? A. Reservó en un minuto. B lo perdió en el visto. Y C ni se enteró.',
         '[confident] ¿Cuál de los tres eres tú? Comenta CARRERA y te mando la respuesta del negocio A, lista para copiar.'],
  replies=['"$8.000 💈 Reserva aquí: barberia.link/turnos"', '"Hola, ¿qué necesitas?"', '"¡Buen día! ¿Sigues interesado?" (al otro día)'],
  to=[1, 0.45, 0.12], clock=['21:00', '21:01', '22:00', 'MAÑANA'],
  results=['RESERVÓ ✅', 'VISTO 👀', 'YA SE FUE ❌']),
 'c2-regalo': dict(fmt='carrera', kw='REGALO', msg='¿Tienen algo para regalo?', icons=['🎁', '🎁', '🎁'],
  hook='El <span style="color:#3DDC84">MISMO</span> mensaje a 3 tiendas',
  lines=['[curious] Tres tiendas reciben el mismo mensaje el veintitrés de diciembre: "¿Tienen algo para regalo?".',
         '[confident] El negocio A responde al toque: tres opciones con precio, y envío mañana.',
         'El negocio B responde: "Sí, tenemos muchas cosas, pasa por el local".',
         'El negocio C responde el veintiséis.',
         '[excited] ¿Quién vendió? A. Vendió en dos minutos. B lo dejó pensando. Y C llegó tarde a la Navidad.',
         '[confident] ¿Cuál de los tres eres tú? Comenta REGALO y te mando la respuesta del negocio A, lista para copiar.'],
  replies=['"Te paso 3 opciones con precio 🎁 Envío mañana"', '"Sí, tenemos muchas cosas, pasa por el local"', '"¡Hola! ¿Todavía buscas?" (el 26)'],
  to=[1, 0.5, 0.12], clock=['23/12', '23/12', '23/12', '26/12'], clockSize=56,
  results=['VENDIÓ ✅', 'LO PENSARÁ 🤔', 'TARDE ❌']),
}


def fake_words(d, text):
    """Tiempos estimados (0,33 s por palabra + pausas) y voz muda, para revisar el diseño sin gastar voz."""
    words, t = [], 0.2
    for tok in text.split():
        if re.fullmatch(r'\[.*\]', tok): continue
        words.append([tok, round(t, 3)]); t += 0.33 + (0.35 if re.search(r'[.?!:]["”]?$', tok) else 0.12 if tok.endswith(',') else 0)
    json.dump(words, open(os.path.join(d, 'words.json'), 'w'), ensure_ascii=False)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', str(t + 1), os.path.join(d, 'voz.mp3')], check=True)


for key in sys.argv[1:]:
    v = V[key]; d = os.path.join(EDU, key); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'texto.txt'), 'w').write('\n'.join(v['lines']) + '\n')
    if os.environ.get('FAKE'): fake_words(d, ' '.join(v['lines']))
    else:
        for _ in range(4):
            if subprocess.run(['python3', os.path.join(EDU, 'tts.py'), d], env={**os.environ, 'ELEVEN_MODEL': 'eleven_v3', 'ELEVEN_VOICE': 'pNInz6obpgDQGcFmaJgB'}).returncode == 0: break
            time.sleep(8)
    w = [x for x in json.load(open(os.path.join(d, 'words.json'))) if not re.fullmatch(r'\[.*\]', x[0])]
    for x in w: x[0] = re.sub(r'([?!]["”»]?)\.$', r'\1', x[0])
    json.dump(w, open(os.path.join(d, 'words.json'), 'w'), ensure_ascii=False)
    ws = [norm(x[0]) for x in w]
    raw = [x[0].strip('.,:;!?¿¡"“”') for x in w]
    find = lambda pred, frm=0: next(j for j in range(frm, len(w)) if pred(j))
    cta = max(j for j, x in enumerate(ws) if x == 'comenta')
    q = max(j for j in range(cta) if raw[j].lower() in ('en', 'cuál') and w[j][0].startswith('¿'))  # "¿En qué escalón estás?" / "¿Cuál de los tres…"
    mando = find(lambda j: ws[j] == 'mando', cta)
    keys = [v['kw'].lower()]
    if v['fmt'] == 'escalera':
        starts = [j for j, x in enumerate(ws) if x == 'escalón' and j + 1 < len(w) and w[j][0].startswith('Escalón')]
        steps = []
        for k, (label, line, st) in enumerate(v['steps']):
            s = dict(at=starts[k], label=label, line=line)
            if st: s.update(stamp=st, stampAt=find(lambda j: ws[j] == 'aquí', starts[k]))
            steps.append(s)
        spec = dict(fmt='escalera', last=len(w) - 1, hook=v['hook'], steps=steps,
                    cta=dict(at=q, q='¿En qué escalón estás?', kw=v['kw'], plus='+ tu número (1 al 5)', gift='Te mando la guía para subir cada escalón', giftAt=mando))
        keys += ['escalón', 'aquí', 'solo', 'durmiendo', 'duermes', 'número']
    else:
        lanes_at = [find(lambda j: ws[j] == 'negocio' and raw[j + 1] == L) - 1 for L in 'ABC']
        dot = lambda frm: find(lambda j: re.search(r'[.?!]["”]?$', w[j][0]) is not None, frm)
        rv = find(lambda j: w[j][0].startswith('¿'), lanes_at[2] + 2)
        ats = [find(lambda j: raw[j] == L, rv) for L in 'ABC']
        lanes = [dict(k=L, at=lanes_at[k], done=dot(lanes_at[k] + 2), reply=v['replies'][k], to=v['to'][k], icon=v['icons'][k]) for k, L in enumerate('ABC')]
        clock = [[-1, v['clock'][0]]] + [[lanes_at[k], v['clock'][k + 1]] for k in range(3)]
        spec = dict(fmt='carrera', last=len(w) - 1, hook=v['hook'], msg=v['msg'], clock=clock, lanes=lanes,
                    reveal=dict(at=rv, ats=ats, results=v['results']),
                    cta=dict(at=q, q='¿Cuál de los tres eres tú?', kw=v['kw'], gift='Te mando la respuesta del negocio A, lista para copiar', giftAt=mando))
        if 'clockSize' in v: spec['clockSize'] = v['clockSize']
        keys += ['minuto', 'hora', 'día', 'visto', 'reservó', 'vendió', 'tarde']
    open(os.path.join(d, 'data.js'), 'w').write(f'// Formato {v["fmt"]}: {key} (palabra clave {v["kw"]})\nwindow.SPEC = {json.dumps({**spec, "keys": keys}, ensure_ascii=False)};\nwindow.SCENE = FMT.run;\n')
    print(key, f'{w[-1][1]:.1f}s', 'cta', cta, 'q', q)
