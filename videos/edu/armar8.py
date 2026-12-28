"""Tanda 8: arma data.js de parte 10 (reto), 3 carreras de datos y 3 listas de IA con palabra clave propia."""
import json, subprocess, os
os.chdir('/home/user/Cami/videos/edu')
clean = lambda s: s.strip('.,:;!?¿¡"“”…').lower()
def finder(W):
    pos = [0]
    def f(word, start=None, keep=False):
        s0 = pos[0] if start is None else start
        i = next(i for i in range(s0, len(W)) if clean(W[i][0]) == word)
        if not keep: pos[0] = i + 1
        return i
    return f
def write(d, spec, note):
    open(d+'/data.js','w').write(f"// Tanda 8 · {note}\nwindow.SPEC = {json.dumps(spec, ensure_ascii=False)};\nwindow.SCENE = FMT.run;\n")
    print(d, 'ok', round(json.load(open(d+'/words.json'))[-1][1],1), 's')

# --- parte 10 (reto) ---
c = 't8-cerebro10'
da = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',c+'/a/voz.mp3']))
subprocess.run(['ffmpeg','-v','error','-y','-i',c+'/a/voz.mp3','-f','lavfi','-t','3','-i','anullsrc=r=44100:cl=mono','-i',c+'/b/voz.mp3','-filter_complex','[0:a]aresample=44100,aformat=channel_layouts=mono[a];[2:a]aresample=44100,aformat=channel_layouts=mono[b];[a][1:a][b]concat=n=3:v=0:a=1','-b:a','128k',c+'/voz.mp3'], check=True)
wa = json.load(open(c+'/a/words.json')); wb = json.load(open(c+'/b/words.json'))
W = wa + [[w, t+da+3] + r for w, t, *r in wb]; json.dump(W, open(c+'/words.json','w'), ensure_ascii=False)
nA = len(wa); f = finder(W); sub = f('otra'); f('caíste', nA) if False else None
f2 = finder(W[nA:]); rv = nA + f2('caíste'); g = nA + f2('gratis'); m = nA + f2('multa'); su = nA + f2('suma'); cta = nA + f2('suscríbete'); ask = nA + f2('caíste')
write(c, dict(fmt='reto', last=len(W)-1, q='<span style="color:#3DDC84">PARTE 10</span> · ¿Cuál compras? 👟', qSize=76, yA=400,
  A=dict(k='A', html='Zapatillas <b>$25.000</b><br>+ envío <b>$3.000</b>', size=60, at=-1),
  B=dict(k='B', html='Zapatillas <b>$28.000</b><br><span style="color:#1E7B55">ENVÍO GRATIS</span>', size=60, at=-1),
  timer=nA-1, win='B', reveal=['CAÍSTE', rv], explain=dict(at=rv+1, rows=[['🎁','"Gratis" le gana a cualquier número',g],['😤','Pagar el envío aparte se siente como multa',m],['✅','En tu negocio: súmalo al precio y di "envío gratis"',su]]),
  cta=dict(type='sub', at=cta, text='Se viene 👉 <span style="color:#3DDC84">parte 11 🧠</span>'), ask=dict(at=ask, q='¿Caíste?', opts=['A · Sí 😅','B · No']),
  subAt=sub, subText='1 prueba por día 🧠', keys=['cerebro','compras','caíste','mismo','gratis','multa','envío','suscríbete']), 'Reto · Cerebro parte 10 (envío gratis)')

# --- carreras de datos ---
def datos(d, hook, unit, bars, final_words, win, stamp, src, lesson, kw, gift, q, keys, pre='', dec=2, post=''):
    W = json.load(open(d+'/words.json')); f = finder(W)
    start = f('arrancan')
    out = []
    for (fl, n, v), wd in zip(bars, final_words):
        f(n.lower().split()[0]); i = f(wd); out.append(dict(f=fl, n=n, v=v, at=i))
    rv = out[win]['at']
    lh, rows = lesson
    li = f(rows[0][2], keep=True)
    rws = [[ic, tx, f(k)] for ic, tx, k in rows]
    ck = f('comenta')
    write(d, dict(fmt='datos', last=len(W)-1, hook=hook, unit=unit, start=start, bars=out, win=win, hot=None, pre=pre, dec=dec, post=post,
        reveal=dict(at=rv, stamp=stamp), src=src, lesson=dict(at=li, head=lh, rows=rws),
        cta=dict(at=ck, q=q, kw=kw, gift=gift, giftAt=ck+3), keys=keys), 'Datos · ' + d)

datos('t8-bigmac', '¿Dónde es más cara<br>la <span style="color:#FFB13D">Big Mac</span>? 🍔', 'PRECIO EN DÓLARES · 7 PAÍSES',
  [('🇧🇷','Brasil',4.71),('🇵🇪','Perú',4.99),('🇨🇱','Chile',5.41),('🇦🇷','Argentina',5.91),('🇲🇽','México',6.27),('🇨🇴','Colombia',8.00),('🇺🇾','Uruguay',8.94)],
  ['uno','nueve','uno','uno','veintisiete','dólares','cuatro'], 6, '🏆 GANA URUGUAY',
  'Fuente: índice Big Mac de The Economist, julio 2026',
  ('La misma hamburguesa 🍔', [('🧾','El precio no lo pone el costo','costo'),('💡','Lo pone lo que tu cliente está dispuesto a pagar','dispuesto')]),
  'PRECIO', 'Te mando cómo ponerle precio a lo tuyo', '¿Tu país quedó<br>bien parado? 👇', ['big','mac','dólares','gana','uruguay','precio','cliente','comenta'], pre='US$ ')

datos('t8-sueldo', '¿Qué país paga el<br><span style="color:#FFB13D">sueldo mínimo</span> más alto? 💵', 'EN DÓLARES POR MES · APROX.',
  [('🇦🇷','Argentina',256),('🇵🇪','Perú',358),('🇪🇨','Ecuador',482),('🇲🇽','México',515),('🇨🇴','Colombia',540),('🇨🇱','Chile',564),('🇺🇾','Uruguay',625)],
  ['seis','ocho','dos','quince','cuarenta','cuatro','veinticinco'], 6, '🏆 GANA URUGUAY',
  'Aprox. 2026, según el tipo de cambio de cada país',
  ('Por eso tu cliente compara 🤔', [('⏱️','Cada peso le cuesta horas de trabajo','horas'),('💡','Si tu precio no explica qué gana, elige el más barato','explica')]),
  'VALOR', 'Te mando cómo mostrar el valor antes que el precio', '¿Tu país quedó bien? 👇', ['sueldo','mínimo','dólares','gana','uruguay','cliente','precio','comenta'], pre='US$ ', dec=0)

datos('t8-rinde', '¿Dónde rinde más<br>el <span style="color:#FFB13D">sueldo mínimo</span>? 🍔', 'BIG MAC QUE COMPRA UN SUELDO MÍNIMO',
  [('🇦🇷','Argentina',43),('🇨🇴','Colombia',68),('🇺🇾','Uruguay',70),('🇵🇪','Perú',72),('🇲🇽','México',82),('🇨🇱','Chile',104)],
  ['tres','ocho','setenta','dos','dos','cuatro'], 5, '🏆 GANA CHILE',
  'Aprox.: sueldo mínimo 2026 ÷ precio Big Mac (The Economist, jul. 2026)',
  ('Caro no es lo mismo que precio alto', [('💸','Importa cuánto le cuesta a tu cliente','importa'),('✅','Ofrece cuotas, combos o un tamaño más chico','ofrece')]),
  'COMBO', 'Te mando cómo armar el tuyo', '¿En tu país rinde? 👇', ['big','mac','sueldo','gana','chile','caro','cliente','comenta'], dec=0, post=' 🍔')

# --- listas de IA con palabra clave ---
def lista(d, hook, title, items, kw, gift, q, keys):
    W = json.load(open(d+'/words.json')); f = finder(W)
    its = [[ic, tx, f(k)] for ic, tx, k in items]
    ck = f('comenta')
    write(d, dict(fmt='lista', last=len(W)-1, hook=hook, hookSize=92, title=title, items=its,
        cta=dict(type='kw', at=ck, q=q, kw=kw, gift=gift, giftAt=ck+3), keys=keys), 'Lista IA · ' + d)
lista('t8-ia-resenas', 'Tus reseñas te dicen<br>qué arreglar… <span style="color:#3DDC84">la IA te lo resume</span> 🤖', 'Con ChatGPT 👇',
  [('📋','Copia tus últimas 20 reseñas','uno'),('🔍','"¿Qué se repite en las quejas?"','dos'),('💬','Una respuesta amable para cada una','tres'),('✅','3 cosas para mejorar esta semana','cuatro')],
  'RESEÑAS', 'Te mando el mensaje exacto para copiar', 'El mensaje exacto 👇', ['reseñas','google','chatgpt','quejas','respuesta','mejorar','comenta'])
lista('t8-ia-foto', 'Foto de celular → <span style="color:#3DDC84">foto de catálogo</span>, gratis con IA 📸', 'Así 👇',
  [('🪟','Luz de ventana, sin flash','uno'),('🤖','Súbela a ChatGPT o Gemini','dos'),('⬜','"Fondo blanco, luz suave, sombra natural"','tres'),('🗂️','El mismo pedido para todos tus productos','cuatro')],
  'FOTO', 'Te mando el pedido exacto para copiar', 'El pedido exacto 👇', ['celular','catálogo','gratis','ventana','chatgpt','fondo','comenta'])
lista('t8-ia-navidad', 'Tu promo de Navidad,<br><span style="color:#3DDC84">escrita por IA</span> en 10 segundos 🎄', 'Con ChatGPT 👇',
  [('🛍️','Pásale tus productos y precios','uno'),('🎄','"Un mensaje corto con promo de Navidad"','dos'),('📲','Adaptado a estado de WhatsApp e historia','tres'),('📅','Prográmalo hoy con Meta Business Suite','cuatro')],
  'NAVIDAD', 'Te mando el mensaje exacto para copiar', 'El mensaje exacto 👇', ['navidad','promo','chatgpt','precios','whatsapp','prográmalo','comenta'])
