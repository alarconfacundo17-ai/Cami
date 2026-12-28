import base64
NEGO='data:image/png;base64,'+base64.b64encode(open('../../marca/mascota/senala.png','rb').read()).decode()
KW=['COLOR','CUOTAS','ONLINE','GANANCIA','CLIENTES','CAMBIOS','DETALLES','PRECIO','COMBO','ENVÍO','RESEÑAS','FOTO','HELADO','RESPUESTAS','ESCALERA','PERFIL','CARRERA','REGALO','VALOR','NAVIDAD']
SERV=[('Web con turnos por WhatsApp','Tu página con catálogo, horarios y botón para reservar.','US$120'),
 ('Sistema de turnos','Tus clientes reservan solos, sin llamarte.','US$100'),
 ('8 reels por mes','Videos para tu Instagram y TikTok, listos para subir.','US$80/mes'),
 ('WhatsApp Business + Google','Perfil completo, catálogo y ficha en Google Maps.','US$40'),
 ('Mantenimiento','Cambios, precios nuevos y soporte.','US$15/mes')]
EJ=[('Barbería','💈'),('Uñas','💅'),('Hamburguesería','🍔')]
def page(o):
    chips=''.join(f'<a class="chip{" on" if k=="COLOR" else ""}">{k}</a>' for k in KW)
    serv=''.join(f'<div class="sv"><div><h3>{t}</h3><p>{d}</p></div><b class="pr">{"desde " if i==0 else ""}{p}</b></div>' for i,(t,d,p) in enumerate(SERV))
    ej=''.join(f'<div class="ej"><span>{e}</span>{n}</div>' for n,e in EJ)
    hero=o['hero'].replace('NEGO',NEGO)
    return f'''<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family={o["font"]}&display=swap" rel="stylesheet">
<style>*{{box-sizing:border-box;margin:0}}body{{font:16px/1.5 {o["ff"]};-webkit-font-smoothing:antialiased;overflow-x:clip}}a{{color:inherit;text-decoration:none}}
.w{{padding:28px 20px}}h2{{font-size:28px;line-height:1.1;letter-spacing:-.02em;margin-bottom:14px}}h3{{font-size:17px;line-height:1.2}}
.chips{{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}}.chip{{padding:8px 13px;font-weight:800;font-size:14px}}
.guia ol{{padding-left:20px;margin:10px 0}}.guia li{{margin:4px 0}}.up{{margin-top:14px;padding:12px 14px;font-weight:700;font-size:15px}}
.sv{{display:flex;gap:12px;justify-content:space-between;align-items:center;padding:14px 0}}.sv p{{font-size:14px;opacity:.75}}.pr{{white-space:nowrap;font-size:18px}}
.ejs{{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}}.ej{{text-align:center;font-weight:700;font-size:14px;padding:16px 6px}}.ej span{{display:block;font-size:38px}}
.btn{{display:block;text-align:center;font-weight:800;font-size:18px;padding:16px;margin-top:16px}}
.pago{{font-size:14px;margin-top:10px;opacity:.8}}
{o["css"]}</style></head><body>
<header class="top">{o.get("top","<b>Negocios + IA</b><a>Escribinos</a>")}</header>
{hero}
<section class="w videos"><h2>{o.get("vh","¿Venís de un video?")}</h2><p>Tocá la palabra que comentaste y te abrimos la guía.</p>
<div class="search">🔍 Buscar palabra…</div><div class="chips">{chips}</div>
<div class="guia"><h3>🎨 COLOR · Qué colores usar en tu negocio</h3><ol><li>Comida: rojo y amarillo dan hambre.</li><li>Belleza y salud: verde agua, rosa o blanco.</li><li>Ropa y tecnología: negro con un color fuerte.</li></ol>
<div class="up">¿Querés que te armemos el perfil con estos colores? <u>Desde US$40 →</u></div></div></section>
<section class="w serv"><h2>Te lo dejamos armado</h2>{serv}<p class="pago">Pagás 50% al empezar y 50% cuando está listo.</p></section>
<section class="w ejem"><h2>Webs de ejemplo</h2><div class="ejs">{ej}</div></section>
<section class="w fin"><h2>¿No sabés qué te sirve?</h2><p>Contanos qué vendés y te decimos qué conviene, sin compromiso.</p><a class="btn">Escribinos por Instagram</a></section>
</body></html>'''
O=[]
# 1 Chat de WhatsApp
O.append(dict(name='1 · Chat de WhatsApp',font='Archivo:wght@400;700;800;900',ff="'Archivo',sans-serif",
 top='<b>🟢 Negocios + IA</b><a>en línea</a>',
 hero='<section class="w hero"><div class="b in">¡Hola! 👋 Tengo un negocio en Rosario</div><div class="b out">¡Buenísimo! Te ayudamos a vender más por <b>WhatsApp e Instagram</b> 🙌</div><div class="b out">Mirá las guías gratis o pedinos que te lo armemos 👇</div><img src="NEGO"></section>',
 css='''body{background:#EFEAE2;color:#0E1A15}.top{background:#075E54;color:#fff;display:flex;justify-content:space-between;padding:14px 20px;font-size:17px}.top a{font-size:13px;opacity:.8}
.hero{position:relative;min-height:330px}.b{max-width:76%;padding:10px 14px;border-radius:14px;margin:8px 0;font-size:17px;box-shadow:0 1px 1px #0002}.in{background:#fff}.out{background:#DCF8C6;margin-left:auto}
.hero img{position:absolute;left:4px;bottom:0;width:120px}.videos,.serv,.ejem{background:#fff;margin:12px;border-radius:18px}.search{background:#F0F2F5;border-radius:24px;padding:12px 16px;color:#667;margin-top:12px}
.chip{background:#E7F8EE;color:#0E8A43;border-radius:20px}.chip.on{background:#25D366;color:#fff}.guia{background:#DCF8C6;border-radius:14px;padding:14px}.up{background:#fff;border-radius:10px}
.sv{border-bottom:1px solid #E2DDD4}.pr{color:#0E8A43}.ej{background:#F0F2F5;border-radius:14px}.btn{background:#25D366;color:#fff;border-radius:30px}'''))
# 2 Buscador estilo videos
O.append(dict(name='2 · Estilo de los videos',font='Inter:wght@400;700;900',ff="'Inter',sans-serif",
 hero='<section class="w hero"><h1>¿Qué palabra<br><span>comentaste?</span></h1><img src="NEGO"></section>',vh='Elegí tu palabra 👇',
 css='''body{background:#141A22;color:#fff}.top{display:flex;justify-content:space-between;padding:14px 20px;border-bottom:2px solid #2FB866}.top a{color:#FFD23F;font-weight:800}
.hero{display:flex;align-items:end;justify-content:space-between}.hero h1{font-size:40px;line-height:1;letter-spacing:-.03em;font-weight:900}.hero span{color:#FFD23F}.hero img{width:130px}
.search{background:#fff;color:#555;border-radius:14px;padding:14px;font-weight:700;margin-top:12px;border:4px solid #FFD23F}
.chip{background:#222B36;border:2px solid #3A4553;border-radius:10px}.chip.on{background:#FFD23F;color:#141A22;border-color:#FFD23F}
.guia{background:#fff;color:#141A22;border-radius:20px;padding:18px;border:5px solid #141A22;box-shadow:0 0 0 3px #FFD23F}.up{background:#2FB866;color:#fff;border-radius:12px}
.serv{background:#1C2430}.sv{border-bottom:1px solid #2E3846}.pr{color:#2FB866}.ej{background:#222B36;border-radius:16px}.btn{background:#FFD23F;color:#141A22;border-radius:16px}'''))
# 3 Pizarra de menú
O.append(dict(name='3 · Pizarra de menú',font='Caveat+Brush&family=Nunito:wght@400;700;800',ff="'Nunito',sans-serif",
 hero='<section class="w hero"><h1>Negocios + IA</h1><p>El menú para que tu negocio de Rosario venda más</p><img src="NEGO"></section>',
 css='''body{background:#1F3A2E;color:#F4F1E8}h1,h2{font-family:'Caveat Brush',cursive;font-weight:400}h2{font-size:38px}.top{display:flex;justify-content:space-between;padding:14px 20px;background:#16291F}
.hero{text-align:center;border-bottom:2px dashed #F4F1E866}.hero h1{font-size:62px}.hero img{width:130px;margin-top:6px}
.search{border:2px solid #F4F1E8;border-radius:8px;padding:12px;margin-top:10px;opacity:.85}.chip{border:2px solid #F4F1E899;border-radius:6px}.chip.on{background:#F2C94C;color:#1F3A2E;border-color:#F2C94C}
.guia{background:#F4F1E8;color:#1F3A2E;padding:16px;border-radius:6px;transform:rotate(-.6deg)}.up{background:#F2C94C;border-radius:6px}
.sv{border-bottom:2px dotted #F4F1E855}.pr{font-family:'Caveat Brush';font-size:30px;font-weight:400;color:#F2C94C}.ej{border:2px solid #F4F1E866;border-radius:8px}.btn{background:#F2C94C;color:#1F3A2E;border-radius:8px}'''))
# 4 Nego te guía
O.append(dict(name='4 · Nego te guía',font='Fredoka:wght@400;600;700',ff="'Fredoka',sans-serif",
 hero='<section class="w hero"><img src="NEGO"><div class="say">¡Hola! Soy <b>Nego</b> 👋<br>Te ayudo a que tu negocio venda más.<br>¿Por dónde empezamos?</div><div class="two"><a>📚 Guías gratis</a><a>🛠️ Que me lo armen</a></div></section>',
 css='''body{background:#FFF4E6;color:#2B2140}.top{display:flex;justify-content:space-between;padding:14px 20px;font-weight:700}.top a{background:#7048E8;color:#fff;padding:4px 12px;border-radius:20px}
.hero{display:grid;grid-template-columns:120px 1fr;gap:10px;align-items:center}.hero img{width:120px}.say{background:#fff;border-radius:22px;padding:14px;font-size:17px;box-shadow:0 4px 0 #2B214022}
.two{grid-column:1/3;display:grid;grid-template-columns:1fr 1fr;gap:10px}.two a{background:#7048E8;color:#fff;text-align:center;padding:14px 6px;border-radius:18px;font-weight:700}.two a+a{background:#FF8A1F}
.videos{background:#fff;border-radius:30px 30px 0 0}.search{background:#FFF4E6;border-radius:20px;padding:12px 16px;margin-top:10px}.chip{background:#EFEAFE;color:#5B36D6;border-radius:20px}.chip.on{background:#7048E8;color:#fff}
.guia{background:#EFEAFE;border-radius:22px;padding:16px}.up{background:#FF8A1F;color:#fff;border-radius:14px}.serv{background:#fff}.sv{border-bottom:2px solid #FFF4E6}.pr{color:#FF8A1F}.ej{background:#fff;border-radius:20px}.btn{background:#7048E8;color:#fff;border-radius:22px}'''))
# 5 Profesional limpia
O.append(dict(name='5 · Profesional',font='Inter:wght@400;600;800',ff="'Inter',sans-serif",
 top='<b>Negocios + IA</b><a>Servicios · Guías</a>',
 hero='<section class="w hero"><h1>Webs, turnos y reels para negocios de Rosario.</h1><p>Guías gratis de los videos y servicios con precio fijo.</p><a class="btn">Ver precios</a></section>',
 css='''body{background:#fff;color:#111}.top{display:flex;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #E5E7EB;font-size:15px}.top a{color:#1D4ED8}
.hero h1{font-size:36px;line-height:1.08;letter-spacing:-.03em;margin-bottom:10px}.hero p{color:#555}.btn{background:#1D4ED8;color:#fff;border-radius:10px}
.videos{background:#F5F7FA}.search{background:#fff;border:1px solid #D1D5DB;border-radius:10px;padding:12px;margin-top:10px;color:#777}.chip{background:#fff;border:1px solid #D1D5DB;border-radius:8px;font-weight:600}.chip.on{background:#1D4ED8;color:#fff;border-color:#1D4ED8}
.guia{background:#fff;border:1px solid #D1D5DB;border-radius:12px;padding:16px}.up{background:#EEF2FF;color:#1D4ED8;border-radius:8px}.sv{border-bottom:1px solid #E5E7EB}.pr{color:#1D4ED8}.ej{border:1px solid #E5E7EB;border-radius:12px}'''))
# 6 Etiquetas de precio
O.append(dict(name='6 · Etiquetas y stickers',font='Archivo+Black&family=Archivo:wght@400;700',ff="'Archivo',sans-serif",
 hero='<section class="w hero"><h1>Tu negocio,<br>vendiendo<br>más.</h1><span class="stk">Rosario 📍</span><img src="NEGO"></section>',
 css='''body{background:#FF6B2C;color:#1A1A1A}h1,h2,.pr{font-family:'Archivo Black'}.top{display:flex;justify-content:space-between;padding:14px 20px;font-weight:700}.top a{background:#1A1A1A;color:#fff;padding:4px 12px;border-radius:6px}
.hero{position:relative;min-height:300px}.hero h1{font-size:54px;line-height:.95;letter-spacing:-.03em;color:#fff;-webkit-text-stroke:0}.stk{position:absolute;left:24px;top:220px;background:#FFE14D;border:3px solid #1A1A1A;padding:6px 12px;font-weight:700;transform:rotate(-4deg)}
.hero img{position:absolute;right:6px;bottom:0;width:140px}.videos,.serv,.ejem,.fin{background:#FFF8F0;border-top:4px solid #1A1A1A}
.search{border:3px solid #1A1A1A;padding:12px;margin-top:10px;background:#fff}.chip{background:#fff;border:3px solid #1A1A1A;transform:rotate(-1.5deg)}.chip:nth-child(2n){transform:rotate(1.5deg)}.chip.on{background:#FFE14D}
.guia{background:#fff;border:3px solid #1A1A1A;padding:16px;box-shadow:6px 6px 0 #1A1A1A}.up{background:#FF6B2C;color:#fff;border:3px solid #1A1A1A}
.sv{border-bottom:3px solid #1A1A1A}.pr{background:#FFE14D;border:3px solid #1A1A1A;padding:4px 10px;font-size:16px;transform:rotate(3deg)}.ej{background:#fff;border:3px solid #1A1A1A}.btn{background:#1A1A1A;color:#fff}'''))
for i,o in enumerate(O,1): open(f'op{i}.html','w').write(page(o))
open('nombres.txt','w').write('\n'.join(o['name'] for o in O))
