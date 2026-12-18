"""Tanda de objeciones (formato historia de chat, voz de David, palabra RESPUESTAS).
Paso 1: python3 armar-objeciones.py textos   -> escribe texto.txt de cada carpeta
Paso 2: tts.py en cada carpeta
Paso 3: python3 armar-objeciones.py data     -> escribe data.js, ubicando cada mensaje en la palabra donde se nombra
"""
import json, os, sys

V = {
 'h2-caro': dict(
  texto='Te escriben: "¿Cuánto sale el arreglo?". Le dices veinticinco mil… y te contesta: "Uh, está caro". Si le respondes "es lo que hay", se va para siempre. Pregúntale: "¿Caro comparado con qué?". Te dice: "En otro lado me cobran veinte". Le cuentas que el tuyo tiene tres meses de garantía… y te lo trae hoy. Comenta RESPUESTAS y te mando las veinte por privado.',
  name='Cliente', hook='Te dicen <span style="color:#FF5A3C">"está caro"</span>…<br>mirá qué responder 👀',
  msgs=[('in', '¿Cuánto sale el arreglo? 📱', 'escriben:'), ('out', 'Son $25.000 🙂', 'dices'), ('in', 'Uh, está caro 😬', 'contesta:'),
        ('out', '¿Caro comparado con qué? 🤔', 'Pregúntale:'), ('in', 'En otro lado me cobran $20.000', 'dice:'),
        ('out', 'El nuestro tiene 3 meses de garantía 🛡️', 'cuentas'), ('in', '¡Dale, te lo llevo hoy! 🙌', 'trae')],
  stamps=[('"Es lo que hay" = ❌', '#FF5A3C', 'hay",'), ('VENDISTE ✅', '#3DDC84', 'trae')],
  keys=['caro', 'compara', 'garantía', 'hoy', 'respuestas']),
 'h2-barato': dict(
  texto='Te preguntan: "¿No tienes algo más barato?". Si dices "no, es lo que hay", se termina la charla. Mejor ofrécele otra opción: "Tengo el corte solo a doce mil, o el completo a dieciocho. ¿Cuál prefieres?". Ahora no elige entre comprar o no… elige cuál. Y casi siempre elige uno. Comenta RESPUESTAS y te mando las veinte por privado.',
  name='Clienta', hook='<span style="color:#FF5A3C">"¿No tenés algo más barato?"</span><br>respondé esto 👇',
  msgs=[('in', '¿No tenés algo más barato? 😕', 'preguntan:'), ('out', 'Tengo el corte solo a $12.000 ✂️', 'Tengo'),
        ('out', 'O el completo a $18.000 ✨ ¿Cuál preferís?', 'completo'), ('in', '¡El completo! 🙌', 'casi')],
  stamps=[('"No, es lo que hay" = ❌', '#FF5A3C', 'termina'), ('ELIGIÓ ✅', '#3DDC84', 'casi')],
  keys=['barato', 'opción', 'prefieres', 'elige', 'respuestas']),
 'h2-despues': dict(
  texto='Le pasas el precio y te dice: "Después te escribo". Spoiler: no te escribe más. No le respondas "dale, quedo atento". Respóndele: "¡Genial! Te guardo el lugar hasta mañana a las doce, ¿te parece?". Ahora tiene un motivo para contestar… y te confirma esa misma noche. Comenta RESPUESTAS y te mando las veinte por privado.',
  name='Clienta', hook='<span style="color:#FF5A3C">"Después te escribo"</span>…<br>y nunca escribe 😶',
  msgs=[('out', 'Son $18.000 la sesión 🙂', 'pasas'), ('in', 'Dale, después te escribo 👋', 'dice:'),
        ('out', '¡Genial! Te guardo el lugar hasta mañana a las 12, ¿te parece? 📅', 'Respóndele:'), ('in', '¡Sí! Confirmo 🙌', 'confirma')],
  stamps=[('"Quedo atento" = ❌', '#FF5A3C', 'quedo'), ('CONFIRMÓ ✅', '#3DDC84', 'confirma')],
  keys=['después', 'guardo', 'mañana', 'confirma', 'respuestas']),
 'h2-otrolado': dict(
  texto='Te escriben: "En otro lado lo vi más barato". No bajes el precio ni hables mal del otro. Dile: "¡Puede ser! El nuestro incluye envío y cambio sin vueltas. ¿El otro también?". No peleas por el precio: muestras lo que vale. Y muchas veces te compran igual. Comenta RESPUESTAS y te mando las veinte por privado.',
  name='Cliente', hook='<span style="color:#FF5A3C">"En otro lado está más barato"</span><br>no bajes el precio 🛑',
  msgs=[('in', 'En otro lado lo vi más barato 🤨', 'escriben:'), ('out', '¡Puede ser! El nuestro incluye envío y cambio sin vueltas 📦', 'Dile:'),
        ('out', '¿El otro también? 🙂', 'otro'), ('in', 'Mmm no… ¡te lo compro a vos! 🙌', 'compran')],
  stamps=[('BAJAR EL PRECIO = ❌', '#FF5A3C', 'bajes'), ('VENDISTE ✅', '#3DDC84', 'compran')],
  keys=['barato', 'envío', 'vale', 'igual', 'respuestas']),
 'h2-precio': dict(
  texto='Te escriben: "¿Me haces un precio?". Si le bajas el diez por ciento, le enseñas que siempre se puede regatear. Respóndele: "El precio es ese, pero si llevas dos, te regalo el envío". No bajas el precio, y vendes más. El cliente siente que ganó igual. Comenta RESPUESTAS y te mando las veinte por privado.',
  name='Clienta', hook='<span style="color:#FF5A3C">"¿Me hacés precio?"</span><br>no le bajes el 10 % 🛑',
  msgs=[('in', '¿Me hacés un precio? 🙏', 'escriben:'), ('out', 'El precio es ese 🙂', 'Respóndele:'),
        ('out', 'Pero si llevás 2, te regalo el envío 🎁', 'pero'), ('in', '¡Trato hecho! Llevo 2 🙌', 'vendes')],
  stamps=[('-10 % = ❌', '#FF5A3C', 'regatear.'), ('VENDISTE x2 ✅', '#3DDC84', 'vendes')],
  keys=['precio', 'regatear', 'envío', 'ganó', 'respuestas']),
 'h2-mirando': dict(
  texto='Entra alguien a tu chat y te dice: "Solo estoy mirando". La mayoría responde "dale, cualquier cosa avísame"… y lo pierde. Respóndele: "¡Mira tranquilo! ¿Es para ti o para regalar?". Una pregunta fácil, y la charla sigue. Te dice: "Para regalar"… y le recomiendas el más vendido. Comenta RESPUESTAS y te mando las veinte por privado.',
  name='Clienta', hook='<span style="color:#FF5A3C">"Solo estoy mirando"</span>…<br>no la dejes ir 👀',
  msgs=[('in', 'Hola, solo estoy mirando 👀', 'dice:'), ('out', '¡Mirá tranquila! ¿Es para vos o para regalar? 🎁', 'Respóndele:'),
        ('in', 'Para regalar 🙂', 'dice:'), ('out', 'Este es el más vendido 🔥 ¿Te lo separo?', 'recomiendas'), ('in', '¡Sí, dale! 🙌', 'Comenta')],
  stamps=[('"Avisame" = ❌', '#FF5A3C', 'pierde.'), ('VENDISTE ✅', '#3DDC84', 'recomiendas')],
  keys=['mirando', 'pierde', 'regalar', 'vendido', 'respuestas']),
}


def idx(words, key, after=0):
    k = key.lower().strip('"¡¿…')
    for i in range(after, len(words)):
        if words[i][0].lower().strip('"“”¡¿…').startswith(k):
            return i
    raise SystemExit(f'no encuentro "{key}"')


if sys.argv[1] == 'textos':
    for d, v in V.items():
        os.makedirs(d, exist_ok=True)
        open(f'{d}/texto.txt', 'w').write('upper: respuestas\n' + v['texto'] + '\n')
else:
    for d, v in V.items():
        w = json.load(open(f'{d}/words.json'))
        kw = idx(w, 'RESPUESTAS') - 1  # "Comenta"
        msgs, a = [], 0
        for who, tx, key in v['msgs']:
            a = idx(w, key, a) if key != 'Comenta' else kw
            msgs.append([who, tx, min(a, kw - 1)])
        stamps = [[tx, col, idx(w, key), 200, 560] for tx, col, key in v['stamps']]
        spec = dict(fmt='historia', last=len(w) - 1, name=v['name'], hookUntil=max(msgs[0][2], 4), hook=v['hook'], msgs=msgs, stamps=stamps,
                    cta=dict(type='kw', at=kw, q='¿Querés las 20?', kw='RESPUESTAS', gift='Te las mando por privado', giftAt=kw + 3),
                    keys=v['keys'])
        open(f'{d}/data.js', 'w').write('// Historia de chat · objeción (tanda objeciones)\nwindow.SPEC = ' + json.dumps(spec, ensure_ascii=False) + ';\nwindow.SCENE = FMT.run;\n')
        print(d, len(w), 'palabras', [m[2] for m in msgs])
