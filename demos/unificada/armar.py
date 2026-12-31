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
UP = {'web': ('Página web con WhatsApp', 'US$120'), 'menu': ('Menú o catálogo online', 'US$80'), 'reels': ('Pack de 8 reels por mes', 'US$80/mes'),
      'kit': ('Kit WhatsApp listo para pegar', 'US$30'), 'disenos': ('Pack de diseños', 'US$40'), 'link': ('Link de biografía', 'US$25')}
UPK = {'online':'web','valor':'web','cuotas':'menu','envio':'menu','combo':'menu','precio':'menu','perfil':'link','foto':'disenos','color':'disenos',
       'navidad':'disenos','resenas':'disenos','carrera':'reels','google':'disenos'}
EMO = {'escalera':'🪜','perfil':'📱','carrera':'🏁','regalo':'🎁','respuestas':'💬','color':'🎨','cuotas':'💳','helado':'🍦','precio':'🏷️','valor':'💎','combo':'🍔',
 'envio':'🛵','resenas':'⭐','foto':'📸','navidad':'🎄','ganancia':'💰','clientes':'🤝','cambios':'🔁','online':'🛒','detalles':'🔍','vuelve':'🔁','google':'⭐','pienso':'🤔','caro':'💸','visto':'✔️','kit':'📲','barato':'🏷️','escribo':'⏳','mirando':'👀','estilos':'🎨','ausencia':'🌙','precios':'📢','masfotos':'📸','fotos':'🪟','cuotas':'💳','hacenenvio':'📦'}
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

# --- guías de los videos de diálogo (Nego y el dueño). Las más nuevas primero en la sección "Lo de los videos".
def st(n, h, inner): return f'<div class="step"><div class="n">{n}</div><div><h3>{h}</h3>{inner}</div></div>'
def mg(t, b='Copiar'): return f'<div class="msg">{html.escape(t)}</div><button class="copy">{b}</button>'
WA = '<p class="path">WhatsApp Business → Herramientas para la empresa → '
NEW = [
 ('ausencia', 'AUSENCIA', 'El mensaje de ausencia que vende de noche', '<p class="lead">"Estamos cerrados" no vende. Que el mensaje automático conteste solo y ya deje los precios.</p><div class="steps">'
   + st(1, 'Dónde se activa', '<p class="path">WhatsApp Business → Herramientas para la empresa → Mensaje de ausencia → Enviar fuera del horario comercial.</p>')
   + st(2, 'El mensaje', mg('¡Hola! 🌙 Ahora estamos cerrados. Mañana a las [hora] te contesto. Mientras, acá tenés los precios 👇\n[servicio 1]: $[precio]\n[servicio 2]: $[precio]\nDecime cuál querés y a la mañana te lo confirmo 😊'))
   + st(3, 'A la mañana', mg('¡Buen día! Vi tu mensaje 😊 ¿Te confirmo [lo que pidió] para hoy?'))
   + '</div>'),
 ('precios', 'PRECIOS', 'Cómo subir precios sin perder clientes', '<p class="lead">No se van por el precio: se van por la sorpresa. Avisá antes, con fecha, y dales un último turno al precio viejo.</p><div class="steps">'
   + st(1, 'Una semana antes', mg('📢 ¡Hola! Te aviso con tiempo: desde el [día y fecha], [servicio] pasa a $[precio nuevo]. Esta semana todavía está a $[precio actual]: ¿te guardo un turno?'))
   + st(2, 'El día del cambio', mg('¡Hola! Desde hoy [servicio] está a $[precio nuevo]. Gracias por seguir eligiéndonos 🙌 ¿Cuándo te viene bien venir?'))
   + st(3, 'Si alguien se queja', mg('Te entiendo. Subieron [insumos/alquiler] y prefiero mantener la calidad antes que bajarla. Si querés, tenemos [opción más simple] a $[precio].'))
   + '</div>'),
 ('masfotos', 'MASFOTOS', 'Cuando te piden más fotos', '<p class="lead">Con veinte fotos el cliente se marea y no elige. Mandá tres y una pregunta.</p><div class="steps">'
   + st(1, 'Las 3 fotos', '<p>📸 De frente · 📸 De cerca (el detalle) · 📸 En uso (puesto o funcionando).</p>')
   + st(2, 'El mensaje', mg('¡Acá van! 📸 ¿Cuál te gusta más, [opción 1] o [opción 2]? Así te paso el precio y cuándo te llega.'))
   + st(3, 'Si no contesta', mg('¡Hola! ¿Pudiste ver las fotos? Me queda [cantidad] de [opción 1], ¿te la separo?'))
   + '</div>'),
 ('fotos', 'FOTOS', 'Fotos de catálogo con el celular y la IA', '<p class="lead">No necesitás fotógrafo: luz de ventana, fondo blanco y la IA hace el resto.</p><div class="steps">'
   + st(1, 'Cómo sacarla', '<p>🪟 Al lado de una ventana, de día, sin flash. 📄 Sobre una hoja o cartulina blanca. 📱 Celular a la altura del producto.</p>')
   + st(2, 'El pedido para la IA', mg('Convertí esta foto en una foto de catálogo profesional: fondo blanco limpio, luz suave de estudio, sombra natural debajo del producto. No cambies el producto ni su color. Formato cuadrado.'))
   + st(3, 'Dónde pegarlo', '<p>En ChatGPT o Gemini: adjuntá tu foto y pegá el pedido. Gratis, en segundos.</p>')
   + '</div>'),
 ('cuotas', 'CUOTAS', 'Cómo ofrecer cuotas sin perder plata', '<p class="lead">La cuota lleva un recargo chiquito. Mostrá las dos opciones y que el cliente elija: ganás en las dos.</p><div class="steps">'
   + st(1, 'La cuenta', '<p>Precio en efectivo × 1,10 a 1,15 = total en cuotas (cubre la comisión de la tarjeta). Ejemplo: $40.000 → $45.000 en 6 cuotas de $7.500.</p>')
   + st(2, 'El mensaje', mg('¡Sí! Tenés dos opciones:\n💵 Efectivo o transferencia: $[precio]\n💳 [cantidad] cuotas de $[cuota]\n¿Cuál te queda mejor?'))
   + st(3, 'Consejo', '<p>Fijate en la app de tu cobro (Mercado Pago, tu banco) cuánto te cobran por cuotas antes de poner el recargo.</p>')
   + '</div>'),
 ('hacenenvio', 'ENVIO', 'Cuando te preguntan "¿hacen envío?"', '<p class="lead">Si contestás solo "sí", el cliente tiene que preguntar todo de nuevo. Y no pregunta: se va.</p><div class="steps">'
   + st(1, 'El mensaje', mg('¡Sí! 📦 Llega [cuándo] y el envío sale $[precio]. ¿Te lo mando hoy?'))
   + st(2, 'Si es gratis', mg('¡Sí, y el envío es gratis! 📦 Si lo pedís hoy te llega [cuándo]. ¿Te lo preparo?'))
   + st(3, 'La regla', '<p>💲 Precio + 📅 cuándo llega + ❓ una pregunta al final. Siempre las tres.</p>')
   + '</div>'),
 ('estilos', 'ESTILOS', 'La publicidad de tu negocio en 8 estilos con IA', '<p class="lead">Copiá un pedido, cambiá lo que está entre corchetes por tu negocio y pegalo en ChatGPT, Gemini o cualquier IA que haga imágenes. Gratis y en un minuto.</p><div class="steps">'
   + st(1, 'Dibujito', mg('Dibujo infantil hecho con crayones sobre papel blanco: [tu negocio, por ejemplo: una barbería de barrio] con [qué pasa, por ejemplo: el barbero cortándole el pelo a un cliente contento]. Líneas temblorosas, colores fuertes, un sol sonriente en una esquina. Formato vertical, sin texto.'))
   + st(2, 'Ciudad de juguete', mg('Estilo maqueta 3D de juguete: [tu negocio, por ejemplo: una barbería de barrio] con [qué pasa, por ejemplo: el barbero cortándole el pelo a un cliente contento], en una calle de juguete con autitos y árboles redondos. Colores pastel, materiales de plástico y plastilina, cámara desde arriba. Formato vertical, sin texto.'))
   + st(3, 'Libreta', mg('Boceto con birome azul en una hoja de cuaderno rayada: [tu negocio, por ejemplo: una barbería de barrio] con [qué pasa, por ejemplo: el barbero cortándole el pelo a un cliente contento]. Trazos rápidos, la esquina de la hoja un poco doblada. Solo tinta azul. Formato vertical, sin texto.'))
   + st(4, 'Cómic', mg('Estilo cómic retro: [tu negocio, por ejemplo: una barbería de barrio] con [qué pasa, por ejemplo: el barbero cortándole el pelo a un cliente contento], en pose de acción. Contornos negros gruesos, puntitos de imprenta, colores magenta, celeste y amarillo, líneas de velocidad. Formato vertical, sin texto ni globos.'))
   + st(5, 'Anime', mg('Estilo película de anime japonesa: [tu negocio, por ejemplo: una barbería de barrio] con [qué pasa, por ejemplo: el barbero cortándole el pelo a un cliente contento], al atardecer, con luz entrando por la ventana y plantas. Colores cálidos, cinematográfico. Formato vertical, sin texto.'))
   + st(6, 'Collage', mg('Collage con recortes de diario: [tu negocio, por ejemplo: una barbería de barrio] con [qué pasa, por ejemplo: el barbero cortándole el pelo a un cliente contento]. Papel rasgado, resaltador amarillo, flechas y círculos de marcador rojo, pedazos de cinta. Formato vertical, sin texto legible.'))
   + st(7, 'Acuarela', mg('Pintura en acuarela: [tu negocio, por ejemplo: una barbería de barrio] con [qué pasa, por ejemplo: el barbero cortándole el pelo a un cliente contento], visto desde la vereda, con plantas en la puerta. Manchas suaves, textura de papel, tonos verdes, ocre y rojo suave. Formato vertical, sin texto.'))
   + st(8, 'Videojuego', mg('Estilo videojuego retro en pixel art de 16 bits, vista de costado: [tu negocio, por ejemplo: una barbería de barrio] con [qué pasa, por ejemplo: el barbero cortándole el pelo a un cliente contento], con monedas flotando arriba. Colores vivos, píxeles nítidos. Formato vertical, sin texto.'))
   + '</div><p class="tip">Si no te convence, pedile: "hacelo más colorido" o "agregá el nombre de mi negocio en un cartel".</p>'),
 ('barato', 'BARATO', 'Cuando te piden algo más barato', '<p class="lead">"Es lo que hay" cierra la charla. Dale a elegir entre dos opciones: elija la que elija, vendiste.</p><div class="steps">'
   + st(1, 'Las dos opciones', mg('Tengo [opción simple] a $[precio] o [opción completa] a $[precio]. ¿Cuál preferís?'))
   + st(2, 'Ejemplo en una barbería', mg('Tengo solo corte a $9.000 o corte y barba a $12.000. ¿Cuál preferís?'))
   + st(3, 'Cómo armarlas', '<p>La opción simple es tu servicio con menos cosas, no el mismo con descuento. La completa suma algo que el cliente valora. Así cuidás tu precio.</p>')
   + '</div>'),
 ('escribo', 'ESCRIBO', 'Cuando te dicen "después te escribo"', '<p class="lead">"Quedo atento" no le da ningún motivo para volver. Dale uno: un lugar que se puede ocupar.</p><div class="steps">'
   + st(1, 'La respuesta', mg('¡Dale! Tengo un solo lugar el [día] a las [hora]. ¿Te lo guardo hasta mañana?'))
   + st(2, 'Al otro día, si no contestó', mg('¡Hola! Te guardé el lugar hasta hoy, ¿lo confirmo? 😊'))
   + st(3, 'Y listo', '<p>Una sola vez. Si no responde, liberá el lugar sin rogar: el que insiste de más espanta.</p>')
   + '</div>'),
 ('mirando', 'MIRANDO', 'Cuando te dicen "solo estoy mirando"', '<p class="lead">"Cualquier cosa avisame" y no vuelve. Mejor una pregunta fácil, que se conteste sin pensar.</p><div class="steps">'
   + st(1, 'La pregunta fácil', mg('¡Dale, mirá tranquilo! ¿Es para vos o para regalar?'))
   + st(2, 'Cuando contesta, dos opciones', mg('Para eso tengo [opción 1] a $[precio] o [opción 2] a $[precio]. ¿Te muestro?'))
   + st(3, 'Por WhatsApp también sirve', mg('¡Hola! ¿Lo buscás para vos o para regalar? Así te paso lo que mejor te sirve 😊'))
   + '</div><p class="tip">Una pregunta de dos opciones es más fácil de contestar que una abierta.</p>'),
 ('vuelve', 'VUELVE', 'Que tus clientes vuelvan', '<p class="lead">El cliente que vino una vez y no volvió no está enojado: se olvidó. Un solo mensaje, con fecha, lo trae de vuelta.</p><div class="steps">'
   + st(1, 'El mensaje, a los 20 días', mg('¡Hola [nombre]! ¿Ya toca el [servicio]? ✂️ Tengo lugar el [día] a las [hora] o el [día] a las [hora]. ¿Te lo reservo?'))
   + st(2, 'Si no contesta, uno más (y listo)', mg('¡Hola! Te escribo por última vez para no molestar 😊 Si querés turno esta semana, avisame y te lo guardo.'))
   + st(3, 'Etiquetas para acordarte', WA + 'Etiquetas → ➕ nueva: "Enero", "Febrero"…</p><p>Cuando alguien viene, ponele la etiqueta del mes. A los 20 días, abrí esa etiqueta y escribile a todos.</p>')
   + '</div><p class="tip">Uno solo y con fecha. Las promos todos los días son las que cansan.</p>'),
 ('google', 'GOOGLE', 'Más reseñas en Google', '<p class="lead">La mayoría deja la reseña si se la pedís en el momento justo: cuando te dice "¡quedó bárbaro!".</p><div class="steps">'
   + st(1, 'Sacá tu link de reseñas', '<p>Buscá tu negocio en Google (con tu cuenta) → <b>Pedir reseñas</b> → Copiar link. Lo hacés una sola vez.</p><p>¿Todavía no tenés perfil? Crealo gratis en google.com/business.</p>')
   + st(2, 'El mensaje', mg('¡Gracias [nombre]! 🙌 ¿Me dejás una reseña? Son 30 segundos y me ayuda un montón: [link]'))
   + st(3, 'Guardalo como respuesta rápida', WA + 'Respuestas rápidas → ➕ → atajo /resena.</p>')
   + '</div><p class="tip">Respondé cada reseña con su nombre: los que miran tu perfil lo ven.</p>'),
 ('pienso', 'PIENSO', 'Cuando te dicen "lo pienso"', '<p class="lead">"Lo pienso" casi siempre es una duda que no te dijeron. Preguntala y dejá una fecha.</p><div class="steps">'
   + st(1, 'La pregunta', mg('¡Dale! ¿Qué te hace dudar: el precio o el horario? Así te ayudo.'))
   + st(2, 'Si es el precio', mg('Tengo una opción más simple: [servicio chico] por $[precio]. ¿Te sirve?'))
   + st(3, 'Si es el horario', mg('Tengo lugar el [día] a las [hora] o el [día] a las [hora]. ¿Cuál te queda mejor?'))
   + st(4, 'Si igual lo quiere pensar', mg('¡Perfecto! Te escribo el [día] para ver qué decidiste 👌') + '<p>Y ese día le escribís. Anotalo.</p>')
   + '</div>'),
 ('caro', 'CARO', 'Cuando te dicen "está caro"', '<p class="lead">Si bajás el precio, le confirmás que estaba caro. Mejor preguntá y mostrá la diferencia.</p><div class="steps">'
   + st(1, 'La pregunta', mg('¿Caro comparado con qué? Así te explico la diferencia.'))
   + st(2, 'Si te compara con otro', mg('Entiendo. Acá incluye [beneficio 1] y [beneficio 2], por eso el precio es ese.'))
   + st(3, 'Si es por plata', mg('Si preferís, tengo una opción más simple: [servicio chico] por $[precio]. ¿Te sirve?'))
   + '</div><p class="tip">Algo más chico, no más barato: así cuidás tu precio.</p>'),
 ('visto', 'VISTO', 'Que no te claven el visto', '<p class="lead">El precio solo, sin nada más, es el mensaje que más visto recibe. Sumale qué incluye y una pregunta.</p><div class="steps">'
   + st(1, 'Cuando pasás el precio', mg('Sale $[precio] e incluye [beneficio 1] y [beneficio 2]. ¿Te reservo el [día] o el [día]?'))
   + st(2, 'A las 24 horas, si no contestó', mg('¡Hola! ¿Pudiste verlo? Me queda un lugar para esta semana 😊'))
   + st(3, 'Si sigue sin responder', mg('Te dejo el lugar libre entonces. Cuando quieras, escribime y lo vemos 🙌'))
   + '</div><p class="tip">Terminá con una pregunta de dos opciones: es más fácil contestar que no contestar.</p>'),
 ('kit', 'KIT', 'Tu WhatsApp responde mientras dormís', '<p class="lead">Tres mensajes automáticos de WhatsApp Business, gratis. Cambiá lo que está entre corchetes por tus datos.</p><div class="steps">'
   + st(1, 'Bienvenida', WA + 'Mensaje de bienvenida.</p>' + mg('¡Hola! Gracias por escribir a [negocio] 😊 Contanos qué necesitás y te respondemos enseguida. Precios y horarios: [link]'))
   + st(2, 'Ausencia', WA + 'Mensaje de ausencia → Fuera del horario comercial.</p>' + mg('¡Hola! Ahora estamos cerrados, pero mañana a primera hora te respondemos. Si querés turno, dejanos día y horario 🙌'))
   + st(3, 'Respuestas rápidas', WA + 'Respuestas rápidas → ➕</p><p class="when">/precio</p>' + mg('Sale $[precio] e incluye [beneficio]. ¿Te reservo para esta semana?') + '<p class="when">/turno</p>' + mg('Tengo lugar el [día] a las [hora] o el [día] a las [hora]. ¿Cuál te queda mejor?'))
   + '</div><p class="tip">¿Querés 20 respuestas más? Están en "Las 20 respuestas para WhatsApp".</p>'),
]
for gid, kw, title, body in NEW: G.append((gid, kw, title, body))
VIDS = [g for g, *_ in NEW]
def fixlinks(b):
    b = re.sub(r'https://claude\.ai/artifact/AZEuKuFV6dqxoixgATYEbY', '#respuestas', b)
    b = re.sub(r'https://claude\.ai/artifact/VZwUYx4dkVRt7a2EXdXYrW', '#servicios', b)
    assert 'claude.ai' not in b; return b
arts = ''
for gid, kw, title, body in G:
    s, p = UP[UPK.get(gid, 'kit')]
    arts += (f'<article class="guia" id="g-{gid}" data-k="{kw}" hidden><div class="gtop"><span class="kw">{EMO[gid]} {kw}</span></div><h2>{title}</h2>{fixlinks(body)}'
             f'<div class="up"><div><b>¿Preferís que te lo armemos?</b><span>{s}</span></div><span class="tag">{p}</span><a class="btn sm" href="/pedido/?p={UPK.get(gid, 'kit')}">Lo quiero</a></div></article>\n')
chips = ''.join(f'<a class="chip" href="#{g}" data-q="{k.lower()}">{EMO[g]} {k}</a>' for g, k, t, _ in sorted(G, key=lambda x: x[1]))
S = [('web', 'Página web con WhatsApp', 'US$120', ['Servicios, precios, fotos y ubicación', 'Botón para reservar con el mensaje ya escrito', 'Online en 3 días, con tu propio link'], '/ejemplos/barberia/', 1),
     ('menu', 'Menú o catálogo online', 'US$80', ['Tus productos con foto y precio', 'Carrito que manda el pedido por WhatsApp', 'QR para la mesa o la vidriera'], '/ejemplos/burger/', 0),
     ('reels', 'Pack de 8 reels por mes', 'US$80/mes', ['Videos animados con voz, como los nuestros', 'Hechos para tu rubro y tus precios', 'Listos para Instagram y TikTok'], 'https://tiktok.com/@negociosmasia', 0),
     ('kit', 'Kit WhatsApp listo para pegar', 'US$30', ['Bienvenida y ausencia con tus datos', '20 respuestas rápidas con tus precios', 'Guía paso a paso para cargarlo en 5 minutos'], '/ejemplos/kit-whatsapp/', 0),
     ('disenos', 'Pack de diseños', 'US$40', ['10 historias o posts de promo', 'Cartel con QR para pedir reseñas', 'Lista de precios para imprimir'], '/ejemplos/disenos/', 0),
     ('link', 'Link de biografía', 'US$25', ['Todos tus links en una sola página', 'WhatsApp, ubicación, precios y reseñas', 'Para tu Instagram y TikTok'], '/ejemplos/link/', 0)]
svcs = ''.join(f'<div class="svc{" best" if t else ""}">{"<span class=stk2>El más pedido</span>" if t else ""}<div class="hd"><h3>{n}</h3><span class="tag">{p}</span></div><ul>{"".join(f"<li>{x}</li>" for x in l)}</ul><div class="acts"><a class="btn" href="/pedido/?p={i}">Lo quiero</a><a class="ver" href="{e}">Ver ejemplo →</a></div></div>' for i, n, p, l, e, t in S)
page = open(os.path.join(D, 'plantilla.html'), encoding='utf-8').read()
vids = ''.join(f'<a class="card" href="#{g}"><span class="ic">{EMO[g]}</span><h3>{t}</h3><span class="go">Ver y copiar →</span></a>' for g, k, t, _ in G if g in VIDS)
page = page.replace('{{VIDS}}', vids).replace('{{NG}}', str(len(G)))
page = page.replace('{{SVCS}}', svcs).replace('{{CHIPS}}', chips).replace('{{GUIAS}}', arts).replace('{{DM}}', DM)
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(page)
left = [w for _, _, t, b in G for w in re.findall(r'\b(puedes|tienes|quieres|Elige|Usa|Pide|Escribe)\b', re.sub('<[^>]+>', ' ', t + b))]
print('ok', len(G), 'guías; restos tú:', left)
