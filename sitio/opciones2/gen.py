import base64
NEGO='data:image/png;base64,'+base64.b64encode(open('../../marca/mascota/senala.png','rb').read()).decode()
SAL='data:image/png;base64,'+base64.b64encode(open('../../marca/mascota/saluda.png','rb').read()).decode()
CAT=[('💬','Vender por WhatsApp',['RESPUESTAS','ESCALERA','HELADO','CARRERA','ONLINE','REGALO']),
 ('💲','Precios y plata',['PRECIO','CUOTAS','COMBO','ENVÍO','GANANCIA','CAMBIOS','VALOR']),
 ('🤝','Clientes',['CLIENTES','RESEÑAS','DETALLES','NAVIDAD']),
 ('📸','Instagram y fotos',['PERFIL','FOTO','COLOR'])]
KW=sorted(k for _,_,l in CAT for k in l)
SERV=[('Web con turnos por WhatsApp','Catálogo, horarios y botón para reservar.','desde US$120'),
 ('Sistema de turnos','Tus clientes reservan solos.','US$100'),
 ('8 reels por mes','Listos para Instagram y TikTok.','US$80/mes'),
 ('WhatsApp Business + Google','Perfil, catálogo y ficha en Maps.','US$40'),
 ('Mantenimiento','Cambios, precios y soporte.','US$15/mes')]
chips=lambda l,on='COLOR':''.join(f'<a class="chip{" on" if k==on else ""}">{k}</a>' for k in l)
GUIA='''<div class="guia"><div class="gh"><b>🎨 COLOR</b><span>✕</span></div><h3>Qué colores usar en tu negocio</h3><ol><li>Comida: rojo y amarillo dan hambre.</li><li>Belleza y salud: verde agua, rosa o blanco.</li><li>Ropa y tecnología: negro con un color fuerte.</li></ol>
<div class="up">¿Te lo armamos con estos colores?<b class="tag">US$40</b></div></div>'''
# mecanismos para las palabras (cerrado, abierto)
M={}
M['desplegable']=('<button class="big">🔑 Elegí la palabra que comentaste <i>▾</i></button>',
 '<button class="big">🔑 Elegí la palabra que comentaste <i>▴</i></button><div class="panel"><div class="chips">'+chips(KW)+'</div></div>'+GUIA)
M['buscador']=('<div class="sbox">🔍 <span class="ph">Escribí la palabra… ej: COLOR</span></div><p class="mini">o <u>ver todas las palabras</u></p>',
 '<div class="sbox on">🔍 <span>CO</span><i class="caret"></i></div><div class="sug"><a class="on">🎨 <b>CO</b>LOR</a><a>🍔 <b>CO</b>MBO</a><a>💳 <b>CU</b>OTAS</a></div>'+GUIA)
M['temas']=(''.join(f'<a class="tema"><span>{e}</span>{n}<i>{len(l)} guías ›</i></a>' for e,n,l in CAT),
 ''.join(f'<a class="tema{" ab" if n=="Instagram y fotos" else ""}"><span>{e}</span>{n}<i>{"▴" if n=="Instagram y fotos" else str(len(l))+" guías ›"}</i></a>'+(f'<div class="panel"><div class="chips">{chips(l)}</div></div>{GUIA}' if n=="Instagram y fotos" else '') for e,n,l in CAT))
M['chat']=(f'<div class="chat"><div class="b in"><img src="{SAL}">¿Qué palabra comentaste en el video? 👀</div><div class="reply">Tocá para responder… <b>➤</b></div></div>',
 f'<div class="chat"><div class="b in"><img src="{SAL}">¿Qué palabra comentaste en el video? 👀</div><div class="b out">COLOR</div><div class="b in wide">¡Acá la tenés! 👇</div></div>'+GUIA+'<div class="reply">Probá otra palabra… <b>➤</b></div>')
M['barra']=('<p class="mini">Las guías de cada palabra están en la barra de abajo 👇</p>',
 '<div class="sheet"><div class="grab"></div><h3>¿Qué palabra comentaste?</h3><div class="sbox">🔍 <span class="ph">Buscar…</span></div><div class="chips">'+chips(KW)+'</div></div>')
def page(o,open_):
    serv=''.join(f'<div class="sv"><div><h3>{t}</h3><p>{d}</p></div><b class="tag">{p}</b></div>' for t,d,p in SERV)
    mech=M[o['m']][1 if open_ else 0]
    bar='<div class="dock">🔑 ¿Venís de un video? <b>Elegí tu palabra ▴</b></div>' if o['m']=='barra' else ''
    return f'''<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>*{{box-sizing:border-box;margin:0}}body{{font:16px/1.5 'Archivo',sans-serif;background:#EFEAE2;color:#0E1A15;overflow-x:clip;-webkit-font-smoothing:antialiased}}a{{color:inherit;text-decoration:none}}button{{font:inherit;color:inherit}}
h1,h2,.tag{{font-family:'Archivo Black',sans-serif;font-weight:400}}h2{{font-size:28px;line-height:1.05;letter-spacing:-.02em;margin-bottom:12px}}h3{{font-size:17px;line-height:1.2}}
.w{{padding:26px 20px}}.top{{display:flex;justify-content:space-between;align-items:center;padding:12px 20px;background:#075E54;color:#fff}}.top b{{font-size:17px}}.top a{{background:#25D366;color:#0E1A15;font-weight:800;padding:5px 12px;border-radius:20px;font-size:14px}}
.hero{{position:relative;background:#075E54;color:#fff;padding-bottom:22px}}.hero h1{{font-size:48px;line-height:.95;letter-spacing:-.03em}}.hero h1 span{{color:#25D366}}
.stk{{display:inline-block;background:#DCF8C6;color:#0E1A15;border:3px solid #0E1A15;padding:5px 12px;font-weight:800;transform:rotate(-4deg);margin:14px 0 6px}}
.nego{{display:grid;grid-template-columns:96px 1fr;gap:10px;align-items:end;margin-top:12px}}.nego img{{width:96px}}.say{{background:#fff;color:#0E1A15;border-radius:16px 16px 16px 4px;padding:12px 14px;font-size:16px;border:3px solid #0E1A15}}
.two{{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}}.two a{{text-align:center;padding:14px 6px;border-radius:14px;font-weight:800;border:3px solid #0E1A15;box-shadow:4px 4px 0 #0E1A15}}.two a:first-child{{background:#25D366}}.two a+a{{background:#DCF8C6;color:#0E1A15}}
.card{{background:#fff;margin:14px;border-radius:20px;border:3px solid #0E1A15;box-shadow:5px 5px 0 #0E1A15}}.card p{{font-size:15px}}
.big{{width:100%;display:flex;justify-content:space-between;align-items:center;gap:10px;background:#25D366;border:3px solid #0E1A15;border-radius:14px;padding:15px 16px;font-weight:800;font-size:17px;text-align:left;margin-top:12px}}
.panel{{margin-top:10px}}.chips{{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0}}.chip{{padding:7px 11px;font-weight:800;font-size:14px;background:#E7F8EE;color:#075E54;border-radius:20px;border:2px solid #075E54}}.chip.on{{background:#25D366;color:#0E1A15;border-color:#0E1A15}}
.guia{{background:#DCF8C6;border:3px solid #0E1A15;border-radius:16px;padding:14px;margin-top:12px}}.gh{{display:flex;justify-content:space-between;font-size:14px;margin-bottom:4px}}.guia ol{{padding-left:20px;margin:8px 0;font-size:15px}}
.up{{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#fff;border-radius:12px;padding:10px 12px;font-weight:700;font-size:15px;border:2px solid #0E1A15}}
.tag{{display:inline-block;white-space:nowrap;background:#25D366;border:3px solid #0E1A15;padding:3px 9px;font-size:15px;transform:rotate(3deg);border-radius:4px}}
.sv{{display:flex;gap:12px;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:2px dashed #0E1A1533}}.sv p{{font-size:14px;color:#4D5E55}}.sv:nth-child(2n) .tag{{background:#DCF8C6;transform:rotate(-3deg)}}
.pago{{font-size:14px;margin-top:10px;color:#4D5E55}}.ejs{{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}}.ej{{text-align:center;font-weight:800;font-size:14px;padding:14px 4px;background:#EFEAE2;border:2px solid #0E1A15;border-radius:12px}}.ej span{{display:block;font-size:34px}}
.btn{{display:block;text-align:center;font-weight:800;font-size:18px;padding:16px;margin-top:14px;background:#25D366;border:3px solid #0E1A15;border-radius:30px;box-shadow:4px 4px 0 #0E1A15}}
.fin{{background:#075E54;color:#fff;text-align:left}}.mini{{font-size:14px;color:#4D5E55;margin-top:8px}}
.sbox{{display:flex;gap:8px;align-items:center;background:#F0F2F5;border:3px solid #0E1A15;border-radius:30px;padding:13px 16px;margin-top:12px;font-weight:700}}.sbox .ph{{color:#8696A0;font-weight:500}}.caret{{width:2px;height:20px;background:#0E1A15}}
.sug{{border:3px solid #0E1A15;border-top:0;border-radius:0 0 18px 18px;margin:-4px 10px 0;background:#fff;overflow:hidden}}.sug a{{display:block;padding:10px 14px;border-top:1px solid #E2DDD4;font-weight:600}}.sug a.on{{background:#DCF8C6}}
.tema{{display:grid;grid-template-columns:44px 1fr auto;align-items:center;gap:8px;padding:13px 12px;margin-top:9px;border:3px solid #0E1A15;border-radius:14px;font-weight:800;background:#F7F5F0}}.tema span{{font-size:26px}}.tema i{{font-style:normal;font-size:13px;color:#075E54}}.tema.ab{{background:#25D366}}.tema.ab i{{color:#0E1A15}}
.chat{{background:#EFEAE2;border-radius:16px;padding:12px;margin-top:10px}}.b{{max-width:85%;padding:9px 13px;border-radius:14px;margin:6px 0;font-size:16px;border:2px solid #0E1A15;display:flex;gap:8px;align-items:center}}.b img{{width:40px;height:40px;object-fit:cover;object-position:top;border-radius:50%;background:#DCF8C6}}.in{{background:#fff}}.out{{background:#25D366;margin-left:auto;width:max-content;font-weight:800}}
.reply{{display:flex;justify-content:space-between;background:#fff;border:3px solid #0E1A15;border-radius:30px;padding:12px 16px;margin-top:10px;color:#8696A0}}.reply b{{background:#25D366;color:#0E1A15;border-radius:50%;width:28px;text-align:center}}
.dock{{position:fixed;left:10px;right:10px;bottom:10px;background:#0E1A15;color:#fff;border-radius:16px;padding:13px 16px;font-size:15px;display:flex;justify-content:space-between;gap:8px;box-shadow:0 6px 0 #25D366}}.dock b{{color:#25D366;white-space:nowrap}}
.sheet{{background:#fff;border:3px solid #0E1A15;border-radius:24px 24px 0 0;padding:14px 18px 22px}}.grab{{width:50px;height:5px;background:#C9CDD3;border-radius:3px;margin:0 auto 12px}}
{o.get("css","")}</style></head><body>
<header class="top"><b>🟢 Negocios + IA</b><a>Escribinos</a></header>
<section class="w hero">{o["hero"]}</section>
<section class="w card vid"><h2>{o.get("vh","¿Venís de un video?")}</h2><p>{o.get("vp","Encontrá la guía gratis de la palabra que comentaste.")}</p>{mech}</section>
<section class="w card"><h2>Te lo dejamos armado</h2>{"".join(f'<div class="sv"><div><h3>{t}</h3><p>{d}</p></div><b class="tag">{p}</b></div>' for t,d,p in SERV)}<p class="pago">Pagás 50% al empezar y 50% cuando está listo.</p></section>
<section class="w card"><h2>Webs de ejemplo</h2><div class="ejs"><div class="ej"><span>💈</span>Barbería</div><div class="ej"><span>💅</span>Uñas</div><div class="ej"><span>🍔</span>Hamburguesería</div></div></section>
<section class="w fin"><h2>¿No sabés qué te sirve?</h2><p>Contanos qué vendés y te decimos qué conviene, sin compromiso.</p><a class="btn">Escribinos por Instagram</a></section>
{bar}<div style="height:70px;background:#075E54"></div></body></html>'''
HN=lambda say: f'<div class="nego"><img src="{NEGO}"><div class="say">{say}</div></div><div class="two"><a>📚 Guías gratis</a><a>🛠️ Que me lo armen</a></div>'
O=[dict(name='A · Botón desplegable',m='desplegable',hero='<h1>Tu negocio,<br>vendiendo<br><span>más.</span></h1><span class="stk">Rosario 📍</span>'+HN('¡Hola! Soy <b>Nego</b> 👋 ¿Buscás una guía gratis o que te armemos algo?')),
 dict(name='B · Buscador',m='buscador',vh='¿Qué palabra comentaste?',vp='Escribila y te abrimos su guía gratis.',hero='<span class="stk">Rosario 📍</span><h1>Vendé más por<br><span>WhatsApp</span> e<br>Instagram.</h1>'+HN('Soy <b>Nego</b> 👋 Elegí por dónde arrancar:')),
 dict(name='C · Por temas',m='temas',vh='Guías gratis por tema',vp='Elegí un tema y después la palabra del video.',hero='<h1>Tu negocio,<br>vendiendo<br><span>más.</span></h1><span class="stk">Rosario 📍</span>'+HN('¡Hola! Soy <b>Nego</b> 👋 ¿Qué necesitás hoy?')),
 dict(name='D · Charla con Nego',m='chat',vh='Preguntale a Nego',vp='Decile la palabra del video y te pasa la guía.',hero='<h1>Tu negocio,<br>vendiendo <span>más.</span></h1><span class="stk">Rosario 📍</span>'+HN('Te ayudo con <b>guías gratis</b> o te <b>armamos todo</b> nosotros.')),
 dict(name='E · Barra fija abajo',m='barra',hero='<span class="stk">Rosario 📍</span><h1>Webs, turnos<br>y reels para<br><span>tu negocio.</span></h1>'+HN('¡Hola! Soy <b>Nego</b> 👋 Abajo tenés las guías de los videos.'))]
for i,o in enumerate(O,1):
    open(f'op{i}.html','w').write(page(o,False)); open(f'op{i}b.html','w').write(page(o,True))
open('nombres.txt','w').write('\n'.join(o['name'] for o in O))
