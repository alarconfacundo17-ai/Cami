"""Tanda 9: datos (iPhone en sueldos mínimos), carrera (heladerías, HELADO) y objeción (guardar/seña, RESPUESTAS)."""
import json, os
os.chdir('/home/user/Cami/videos/edu')
clean = lambda s: s.strip('.,:;!?¿¡"“”…').lower()
def finder(W):
    pos = [0]
    def f(word, keep=False):
        i = next(i for i in range(pos[0], len(W)) if clean(W[i][0]) == word)
        if not keep: pos[0] = i + 1
        return i
    return f
def write(d, spec, note):
    open(d+'/data.js','w').write(f"// Tanda 9 · {note}\nwindow.SPEC = {json.dumps(spec, ensure_ascii=False)};\nwindow.SCENE = FMT.run;\n")
    print(d, 'ok')

# --- datos: iPhone 17 en sueldos mínimos ---
d = 't9-iphone'; W = json.load(open(d+'/words.json')); f = finder(W)
start = f('arrancan'); bars = []
for fl, n, v, wd in [('🇺🇸','EE.UU.',0.6,'sueldo'),('🇨🇱','Chile',1.9,'nueve'),('🇺🇾','Uruguay',2.3,'tres'),('🇵🇾','Paraguay',2.6,'seis'),('🇧🇷','Brasil',5.0,'sueldos'),('🇦🇷','Argentina',5.9,'mínimos')]:
    f({'EE.UU.':'estados'}.get(n, n.lower())); bars.append(dict(f=fl, n=n, v=v, at=f(wd)))
li = f('cuotas', keep=True); rows = [['💳','No es que no quiera: no le alcanza de una vez',f('cuotas')],['🚪','Si ofreces pagar en partes, le abres la puerta',f('partes')]]
ck = f('comenta')
write(d, dict(fmt='datos', last=len(W)-1, hook='¿Dónde un <span style="color:#FFB13D">iPhone 17</span><br>cuesta más sueldos? 📱', unit='SUELDOS MÍNIMOS PARA UN IPHONE 17 · APROX.',
    start=start, bars=bars, win=5, hot=None, pre='', dec=1, post=' sueldos', reveal=dict(at=bars[5]['at'], stamp='😱 GANA ARGENTINA'),
    src='Aprox.: precio de lanzamiento iPhone 17 (256 GB) ÷ sueldo mínimo 2026, en dólares',
    lesson=dict(at=li, head='Por eso te piden cuotas 💳', rows=rows),
    cta=dict(at=ck, q='¿En tu país cuánto cuesta? 👇', kw='CUOTAS', gift='Te mando cómo ofrecer cuotas sin perder plata', giftAt=ck+3),
    keys=['iphone','sueldos','mínimos','gana','argentina','cuotas','partes','comenta']), 'Datos · iPhone en sueldos')

# --- carrera: heladerías ---
d = 't9-helado'; W = json.load(open(d+'/words.json'))
write(d, dict(fmt='carrera', last=len(W)-1, hook='El <span style="color:#3DDC84">MISMO</span> mensaje a 3 heladerías', msg='¿Hacen envío? 🍦',
    clock=[[-1,'22:00'],[14,'22:01'],[30,'23:00'],[40,'MAÑANA']],
    lanes=[dict(k='A', at=14, done=29, reply='"🍦 Menú: 1 kg $12.000 · ¼ $4.000. Llega en 30 min 🛵"', to=1, icon='🍦'),
           dict(k='B', at=30, done=39, reply='"Sí, ¿qué querés?"', to=0.45, icon='🍦'),
           dict(k='C', at=40, done=46, reply='"¡Buen día! ¿Sigues interesado?" (al otro día)', to=0.12, icon='🍦')],
    reveal=dict(at=47, ats=[49,56,62], results=['VENDIÓ 1 KG ✅','VISTO 👀','YA SE FUE ❌']),
    cta=dict(at=67, q='¿Cuál de los tres eres tú?', kw='HELADO', gift='Te mando la respuesta del negocio A, lista para copiar', giftAt=77),
    keys=['heladerías','minuto','hora','día','visto','vendió','kilo','helado']), 'Carrera · heladerías (HELADO)')

# --- objeción: ¿me lo guardás? ---
d = 'h2-guardar'; W = json.load(open(d+'/words.json'))
def idx(key, after=0):
    k = key.lower().strip('"¡¿…')
    return next(i for i in range(after, len(W)) if W[i][0].lower().strip('"“”¡¿…').startswith(k))
kw = idx('respuestas') - 1; msgs = []; a = 0
for who, tx, key in [('in','¿Me lo guardás hasta el viernes? 🙏','escriben:'),('out','¡Claro! Con una seña de $5.000 te lo separo hasta el viernes 🔒','respóndele:'),
                     ('in','Listo, te transfiero ya 💸','seña,'),('in','¡Ya estoy en el local! 🛍️','viene')]:
    a = idx(key, a); msgs.append([who, tx, min(a, kw-1)])
stamps = [['"No hay problema" = ❌','#FF5A3C',idx('aparece'),200,560],['SEÑADO ✅','#3DDC84',idx('comprometió'),300,800]]
write(d, dict(fmt='historia', last=len(W)-1, name='Clienta', hookUntil=max(msgs[0][2],4), hook='<span style="color:#FF5A3C">"¿Me lo guardás?"</span><br>pedí una seña 🔒',
    msgs=msgs, stamps=stamps, cta=dict(type='kw', at=kw, q='¿Querés las 20?', kw='RESPUESTAS', gift='Te las mando por privado', giftAt=kw+3),
    keys=['guardas','viernes','seña','comprometió','respuestas']), 'Historia · objeción guardar')
print(msgs, stamps)
