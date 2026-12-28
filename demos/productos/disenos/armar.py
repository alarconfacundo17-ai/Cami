# Genera los diseños de ejemplo (El Filo Barbería) en img/*.jpg. Uso: python3 armar.py && node (ver abajo)
import segno,io,subprocess,os,glob
qr=segno.make('https://g.page/r/ejemplo-elfilo/review',error='m')
b=io.BytesIO();qr.save(b,kind='svg',scale=10,border=1,dark='#121110',light='#f2efe9',xmldecl=False,omitsize=True);QR=b.getvalue().decode()
POLE='<div class="pole"></div>'
CSS='''*{box-sizing:border-box;margin:0}body{width:WWpx;height:HHpx;overflow:hidden;background:#121110;color:#f2efe9;font-family:Inter,sans-serif;position:relative}
.b{font-family:'Bebas Neue',Impact,sans-serif;letter-spacing:.02em;line-height:.9}.g{color:#d4a24c}.m{color:#aaa39a}
.pole{position:absolute;width:70px;top:0;bottom:0;right:70px;background:repeating-linear-gradient(135deg,#d4a24c 0 40px,#121110 40px 80px,#f2efe9 80px 120px,#121110 120px 160px);opacity:.9}
.logo{display:flex;align-items:center;gap:24px;font-size:66px}.logo i{width:120px;height:120px;border-radius:50%;background:#d4a24c;color:#121110;display:grid;place-items:center;font-style:normal;font-size:62px}
.foot{position:absolute;left:90px;right:200px;bottom:110px;display:flex;flex-direction:column;align-items:flex-start;gap:24px;font-size:38px;font-weight:600}
.btn{background:#25d366;color:#0b1a10;border-radius:60px;padding:28px 50px;font-weight:800;font-size:46px}
.qr svg{width:100%;height:100%;display:block}'''
LOGO='<div class="logo b"><i>EF</i>El Filo Barbería</div>'
rows=''.join(f'<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #2d2a26;padding:24px 0"><div><div style="font-size:44px;font-weight:800">{n}</div><div class="m" style="font-size:28px">{d}</div></div><div class="b g" style="font-size:80px">{p}</div></div>' for n,d,p in [("Corte clásico","Tijera y máquina, lavado incluido","$12.000"),("Corte + barba","Perfilado con navaja","$18.000"),("Afeitado clásico","Toalla caliente y navaja","$10.000"),("Corte infantil","Hasta 12 años","$9.000")])
slots=''.join(f'<div style="border:4px solid #d4a24c;border-radius:24px;padding:22px 34px;font-size:54px;font-weight:800;display:flex;justify-content:space-between"><span>{h}</span><span class="g">Libre</span></div>' for h in ["11:00","15:30","17:00"])
D={
'historia-promo':(1080,1920,f'''{POLE}<div style="position:absolute;left:90px;top:150px">{LOGO}</div>
<div style="position:absolute;left:90px;top:460px;right:200px"><div class="b g" style="font-size:100px">Martes y miércoles</div><div class="b" style="font-size:250px;margin-top:20px">Corte<br>+ barba</div>
<div class="b m" style="font-size:110px;text-decoration:line-through;margin-top:50px">$18.000</div><div class="b g" style="font-size:230px">$16.000</div></div>
<div class="foot"><span class="m">Av. Siempre Viva 742</span><span class="btn">Reservá por WhatsApp</span></div>'''),
'historia-nuevo':(1080,1920,f'''<div style="position:absolute;inset:0;background:radial-gradient(80% 50% at 50% 40%,#3a2c18,#121110 70%)"></div>
<div style="position:absolute;left:0;right:0;top:150px;display:flex;justify-content:center">{LOGO}</div><div style="position:absolute;left:90px;right:90px;top:480px;text-align:center">
<div style="display:inline-block;background:#d4a24c;color:#121110;font-weight:800;font-size:48px;padding:12px 38px;border-radius:50px">NUEVO</div>
<div class="b" style="font-size:240px;margin-top:50px">Afeitado<br><span class="g">clásico</span></div><p class="m" style="font-size:56px;margin-top:40px;line-height:1.3">Toalla caliente, navaja<br>y bálsamo de cierre</p>
<div class="b" style="font-size:200px;margin-top:60px">$10.000</div></div><div class="foot" style="left:0;right:0;align-items:center"><span class="btn">Sacá tu turno</span></div>'''),
'historia-turnos':(1080,1920,f'''{POLE}<div style="position:absolute;left:90px;top:150px">{LOGO}</div>
<div style="position:absolute;left:90px;right:200px;top:440px"><div class="b" style="font-size:140px">Este sábado</div><div class="b g" style="font-size:250px;line-height:.85">Quedan<br>3 turnos</div>
<div style="margin-top:60px;display:grid;gap:24px">{slots}</div></div>
<div class="foot"><span class="m">Escribinos y te lo guardamos</span><span class="btn">Reservá por WhatsApp</span></div>'''),
'post-precios':(1080,1080,f'''<div style="position:absolute;left:80px;top:70px">{LOGO}</div><div class="b" style="position:absolute;left:80px;top:240px;font-size:120px">Servicios <span class="g">&amp;</span> precios</div>
<div style="position:absolute;left:80px;right:80px;top:400px">{rows}</div>'''),
'cartel-resenas':(1240,1748,f'''<div style="position:absolute;inset:40px;border:6px solid #d4a24c;border-radius:30px"></div><div style="position:absolute;left:0;right:0;top:130px;text-align:center">
<div style="display:flex;justify-content:center">{LOGO}</div><div class="b" style="font-size:180px;margin-top:60px">¿Te gustó<br>el <span class="g">corte?</span></div>
<p style="font-size:56px;margin-top:30px;font-weight:600">Dejanos tu reseña en Google</p><p class="m" style="font-size:42px;margin-top:8px">Escaneá con la cámara del celular</p>
<div class="qr" style="width:580px;height:580px;margin:56px auto 0;background:#f2efe9;border-radius:30px;padding:30px">{QR}</div>
<div class="g" style="font-size:90px;margin-top:36px;letter-spacing:20px">★★★★★</div></div>'''),
}
os.makedirs('img',exist_ok=True)
for n,(w,h,body) in D.items():
    open(f'img/{n}.html','w').write(f'<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600;800&display=swap" rel="stylesheet"><style>{CSS.replace("WW",str(w)).replace("HH",str(h))}</style></head><body>{body}</body></html>')
js='''const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const S=%s;
for(const [n,[w,h]] of Object.entries(S)){const p=await b.newPage({viewport:{width:w,height:h}});await p.goto('file://'+process.cwd()+'/img/'+n+'.html');await p.waitForTimeout(900);await p.screenshot({path:'img/'+n+'.png'});await p.close();}await b.close()})()'''%({n:[w,h] for n,(w,h,_) in D.items()})
subprocess.run(['node','-e',js.replace("'",'"').replace('"file://"','"file://"')],check=True)
from PIL import Image
for n in D:
    Image.open(f'img/{n}.png').convert('RGB').save(f'img/{n}.jpg',quality=86);os.remove(f'img/{n}.png');os.remove(f'img/{n}.html')
print('ok',list(D))
