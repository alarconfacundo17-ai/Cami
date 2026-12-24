# Arma demos/unificada/index.html: inicio + servicios + las guías de los videos (barra de palabras abajo).
# Uso: python3 demos/unificada/armar.py  (desde la raíz del repo). Lee marca/guias-palabras.html.
import re, html, os, json, ast
D = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(D))
src = open(os.path.join(ROOT, 'marca/guias-palabras.html'), encoding='utf-8').read()
DM = 'https://ig.me/m/negociomasia'
# --- tú -> vos (solo en el texto, no en las etiquetas)
VOS = {'Activa':'Activá','Agrega':'Agregá','Anota':'Anotá','Arma':'Armá','Averigua':'Averiguá','Avisa':'Avisá','Busca':'Buscá','Calcula':'Calculá',
 'Cobra':'Cobrá','Copia':'Copiá','Dilo':'Decilo','Edita':'Editá','Elige':'Elegí','Empieza':'Empezá','Escribe':'Escribí','Explica':'Explicá','Fíjate':'Fijate',
 'Guárdala':'Guardala','Hazlo':'Hacelo','Junta':'Juntá','Mira':'Mirá','Muestra':'Mostrá','Ofrécelo':'Ofrecelo','Pega':'Pegá','Pide':'Pedí','Pon':'Poné',
 'Ponle':'Ponele','Ponlo':'Ponelo','Pregúntale':'Preguntale','Prueba':'Probá','Pídele':'Pedile','Resta':'Restá','Revisa':'Revisá','Saca':'Sacá','Separa':'Separá',
 'Sube':'Subí','Suma':'Sumá','Súbela':'Subila','Súmalo':'Sumalo','Ten':'Tené','Termina':'Terminá','Toca':'Tocá','Usa':'Usá','Ábrelas':'Abrilas','Pones':'Ponés','Reserva':'Reservá',
 'déjanos':'dejanos','úsalo':'usalo','pídele':'pedile','guárdala':'guardala','fíjate':'fijate','ubícate':'ubicate','muéstralo':'mostralo','ofrécelo':'ofrecelo',
 'súmalo':'sumalo','pégalas':'pegalas','súbela':'subila','pregúntale':'preguntale','contéstale':'contestale','escríbenos':'escribinos',
 'cambias':'cambiás','contestas':'contestás','eliges':'elegís','escribes':'escribís','ganas':'ganás','guardas':'guardás','haces':'hacés','mandas':'mandás',
 'pagas':'pagás','pierdes':'perdés','pones':'ponés','puedes':'podés','quieres':'querés','respondes':'respondés','retiras':'retirás','tienes':'tenés','usas':'usás',
 'vendes':'vendés','ti':'vos','mantén':'mantené'}
CTX = [('y mira cuál','y mirá cuál'),(': mira la guía',': mirá la guía'),(': usa su nombre',': usá su nombre'),(': responde en el minuto',': respondé en el minuto'),
 ('pregunta antes con','preguntá antes con'),(': cambia la foto',': cambiá la foto'),('y ofrece algo','y ofrecé algo'),('y muestra el ahorro','y mostrá el ahorro'),
 ('reserva o compra ahora','reservá o comprá ahora'),('y suma el costo','y sumá el costo'),(', empieza por el 2',', empezá por el 2')]
def vos(h):
    parts = re.split(r'(<[^>]+>)', h)
    for i, p in enumerate(parts):
        if p.startswith('<'): continue
        for a, b in CTX: p = p.replace(a, b)
        parts[i] = re.sub(r'(?<![\wáéíóúñÁÉÍÓÚÑ])(' + '|'.join(sorted(map(re.escape, VOS), key=len, reverse=True)) + r')(?![\wáéíóúñ])', lambda m: VOS[m.group(1)], p)
    return ''.join(parts)
# --- guías
UP = {'web': ('Web con turnos por WhatsApp', 'desde US$120'), 'wa': ('WhatsApp Business + perfil de Google', 'US$40'), 'reels': ('8 reels por mes', 'US$80/mes')}
UPK = {'online':'web','cuotas':'web','envio':'web','carrera':'web','perfil':'reels','foto':'reels','navidad':'reels','color':'reels','valor':'reels'}
EMO = {'escalera':'🪜','perfil':'📱','carrera':'🏁','regalo':'🎁','respuestas':'💬','color':'🎨','cuotas':'💳','helado':'🍦','precio':'🏷️','valor':'💎','combo':'🍔',
 'envio':'🛵','resenas':'⭐','foto':'📸','navidad':'🎄','ganancia':'💰','clientes':'🤝','cambios':'🔁','online':'🛒','detalles':'🔍'}
G = []
for m in re.finditer(r'<section id="([a-z]+)" class="band"><div class="wrap">\s*<span class="kw">([^<]+)</span>\s*<h2>(.*?)</h2>(.*?)</div></section>', src, re.S):
    gid, kw, title, body = m.groups()
    G.append((gid, kw, vos(title), vos(body.strip())))
assert len(G) == 20, len(G)
# RESPUESTAS: las 20 respuestas completas, en lugar del link a la otra página
R = open(os.path.join(ROOT, 'demos/respuestas-whatsapp/index.html'), encoding='utf-8').read()
grp = re.search(r'const G=(\[.*?\]\]\]\]);', R, re.S).group(1)
grp = ast.literal_eval(grp)
rb = '<p class="lead">Las respuestas de los videos de objeciones, listas para copiar. Cambiá lo que está entre corchetes por tus datos.</p>\n<div class="steps">'
n = 0
for i, (ic, t, items) in enumerate(grp, 1):
    rb += f'<div class="step"><div class="n">{i}</div><div><h3>{ic} {t}</h3>'
    for w, txt in items:
        n += 1; rb += f'<p class="when">{n:02d} · {html.escape(w)}</p><div class="msg">{html.escape(txt)}</div><button class="copy">Copiar</button>'
    rb += '</div></div>'
rb += '</div>\n<p class="tip">Pedí siempre una seña chica: el cliente que pagó algo vuelve.</p>'
G = [(g, k, ('Las 20 respuestas para WhatsApp' if g == 'respuestas' else t), (rb if g == 'respuestas' else b)) for g, k, t, b in G]
def fixlinks(b):
    b = re.sub(r'https://claude\.ai/artifact/AZEuKuFV6dqxoixgATYEbY', '#respuestas', b)
    b = re.sub(r'https://claude\.ai/artifact/VZwUYx4dkVRt7a2EXdXYrW', '#servicios', b)
    assert 'claude.ai' not in b; return b
arts = ''
for gid, kw, title, body in G:
    s, p = UP[UPK.get(gid, 'wa')]
    arts += (f'<article class="guia" id="g-{gid}" data-k="{kw}" hidden><div class="gtop"><span class="kw">{EMO[gid]} {kw}</span></div><h2>{title}</h2>{fixlinks(body)}'
             f'<div class="up"><div><b>¿Preferís que te lo armemos?</b><span>{s}</span></div><span class="tag">{p}</span><a class="btn sm" href="{DM}">Lo quiero</a></div></article>\n')
chips = ''.join(f'<a class="chip" href="#{g}" data-q="{k.lower()}">{EMO[g]} {k}</a>' for g, k, t, _ in sorted(G, key=lambda x: x[1]))
S = [('Web con turnos por WhatsApp', 'desde US$120', ['Servicios, precios, horarios y ubicación', 'Botón para reservar turno', 'Lista en 5 días'], 1),
     ('WhatsApp Business + perfil de Google', 'US$40', ['Catálogo con precios', 'Mensajes automáticos de bienvenida y ausencia', 'Tu negocio en Google Maps'], 0),
     ('Sistema de turnos online', 'desde US$100', ['Tus clientes eligen día y hora solos', 'Vos recibís el aviso', 'Menos mensajes y menos ausencias'], 0),
     ('Pack de 8 reels por mes', 'US$80/mes', ['Guion, voz y edición', 'Para Instagram y TikTok', 'Pensados para tu rubro'], 0)]
svcs = ''.join(f'<div class="svc{" best" if t else ""}">{"<span class=stk2>El más pedido</span>" if t else ""}<div class="hd"><h3>{n}</h3><span class="tag">{p}</span></div><ul>{"".join(f"<li>{x}</li>" for x in l)}</ul><a class="btn" href="{DM}">Lo quiero</a></div>' for n, p, l, t in S)
page = open(os.path.join(D, 'plantilla.html'), encoding='utf-8').read()
page = page.replace('{{SVCS}}', svcs).replace('{{CHIPS}}', chips).replace('{{GUIAS}}', arts).replace('{{DM}}', DM)
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(page)
left = [w for _, _, t, b in G for w in re.findall(r'\b(puedes|tienes|quieres|Elige|Usa|Pide|Escribe)\b', re.sub('<[^>]+>', ' ', t + b))]
print('ok', len(G), 'guías; restos tú:', left)
