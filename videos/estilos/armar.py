# Opciones de estilo para las historias curiosas: misma escena (preso enojado en la celda rosa), 4 estéticas.
import subprocess,json
INK='#1B1530'
def guy(x,y,s,mood,shirt,skin='#F2C9A0',hair='#3B2A20',outline=INK,ow=8,shade=True,num=None):
    eyes={'enojado':f'<path d="M-46 -34 L-14 -20 M46 -34 L14 -20" stroke="{outline}" stroke-width="10" stroke-linecap="round"/><ellipse cx="-28" cy="-6" rx="9" ry="12" fill="{outline}"/><ellipse cx="28" cy="-6" rx="9" ry="12" fill="{outline}"/>',
          'calma':f'<path d="M-42 -6 Q-28 6 -14 -6 M14 -6 Q28 6 42 -6" stroke="{outline}" stroke-width="8" fill="none" stroke-linecap="round"/>'}[mood]
    mouth={'enojado':f'<path d="M-30 46 Q0 24 30 46" stroke="{outline}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-24 42 L24 42" stroke="#fff" stroke-width="6"/>',
           'calma':f'<path d="M-24 34 Q0 52 24 34" stroke="{outline}" stroke-width="8" fill="none" stroke-linecap="round"/>'}[mood]
    blush='<ellipse cx="-48" cy="22" rx="14" ry="8" fill="#FF7E9A" opacity=".55"/><ellipse cx="48" cy="22" rx="14" ry="8" fill="#FF7E9A" opacity=".55"/>' if mood=='calma' else '<path d="M-70 -70 l-14 -16 M70 -70 l14 -16 M0 -116 v-22" stroke="#FF3B3B" stroke-width="9" stroke-linecap="round"/>'
    sh=f'<path d="M-70 210 Q0 250 70 210 L70 330 L-70 330Z" fill="#000" opacity=".12"/>' if shade else ''
    arms = (f'<path d="M-78 170 Q-140 150 -150 90" stroke="{shirt}" stroke-width="44" stroke-linecap="round" fill="none"/><path d="M-78 170 Q-140 150 -150 90" stroke="{outline}" stroke-width="{44+2*ow}" stroke-linecap="round" fill="none" style="mix-blend-mode:normal" opacity="0"/><circle cx="-150" cy="80" r="30" fill="{skin}" stroke="{outline}" stroke-width="{ow}"/>'
             f'<path d="M78 170 Q140 150 150 90" stroke="{shirt}" stroke-width="44" stroke-linecap="round" fill="none"/><circle cx="150" cy="80" r="30" fill="{skin}" stroke="{outline}" stroke-width="{ow}"/>') if mood=='enojado' else \
           (f'<path d="M-76 170 Q-96 250 -60 300" stroke="{shirt}" stroke-width="44" stroke-linecap="round" fill="none"/><circle cx="-56" cy="306" r="28" fill="{skin}" stroke="{outline}" stroke-width="{ow}"/>'
            f'<path d="M76 170 Q96 250 60 300" stroke="{shirt}" stroke-width="44" stroke-linecap="round" fill="none"/><circle cx="56" cy="306" r="28" fill="{skin}" stroke="{outline}" stroke-width="{ow}"/>')
    n=f'<rect x="-34" y="190" width="68" height="40" rx="6" fill="#fff" stroke="{outline}" stroke-width="5"/><text x="0" y="222" font-size="30" font-weight="900" text-anchor="middle" fill="{outline}" font-family="Inter">{num}</text>' if num else ''
    return f'''<g transform="translate({x} {y}) scale({s})">
<ellipse cx="0" cy="470" rx="130" ry="24" fill="#000" opacity=".18"/>
<rect x="-62" y="320" width="50" height="140" rx="22" fill="{shirt}" stroke="{outline}" stroke-width="{ow}"/><rect x="12" y="320" width="50" height="140" rx="22" fill="{shirt}" stroke="{outline}" stroke-width="{ow}"/>
<ellipse cx="-40" cy="462" rx="44" ry="22" fill="{outline}"/><ellipse cx="40" cy="462" rx="44" ry="22" fill="{outline}"/>
{arms}
<path d="M-84 150 Q-92 340 -70 350 L70 350 Q92 340 84 150 Q0 110 -84 150Z" fill="{shirt}" stroke="{outline}" stroke-width="{ow}"/>{sh}{n}
<g transform="translate(0 30)"><circle cx="0" cy="0" r="98" fill="{skin}" stroke="{outline}" stroke-width="{ow}"/>
<path d="M-98 -10 Q-96 -100 0 -100 Q96 -100 98 -10 Q60 -60 0 -56 Q-60 -60 -98 -10Z" fill="{hair}" stroke="{outline}" stroke-width="{ow}"/>{eyes}{mouth}{blush}</g></g>'''

cell_flat=lambda P1,P2,P3,ink,ow: f'''<rect width="1080" height="1920" fill="{P2}"/>
<path d="M0 0 H1080 L860 420 H220Z" fill="{P1}" opacity=".9"/><rect x="220" y="420" width="640" height="820" fill="{P1}" stroke="{ink}" stroke-width="{ow}"/>
<path d="M220 1240 H860 L1080 1920 H0Z" fill="{P3}" stroke="{ink}" stroke-width="{ow}"/><path d="M0 0 L220 420 V1240 L0 1920 M1080 0 L860 420 V1240 L1080 1920" fill="none" stroke="{ink}" stroke-width="{ow}"/>
<rect x="440" y="500" width="200" height="150" rx="12" fill="#2A3352" stroke="{ink}" stroke-width="{ow}"/><path d="M480 500V650M520 500V650M560 500V650M600 500V650" stroke="{ink}" stroke-width="12"/>'''

O={}
# A · Cartoon con volumen: escena a pantalla completa, luz y sombra, cuerpos de verdad, subtítulo sobre la escena
O['A']=f'''<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>
<linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFA6CF"/><stop offset="1" stop-color="#FF6FB0"/></linearGradient>
<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9559A"/><stop offset="1" stop-color="#B8336F"/></linearGradient>
<radialGradient id="l" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect width="1080" height="1920" fill="#E0559A"/><path d="M0 0 H1080 L860 420 H220Z" fill="#FFB8D8"/><rect x="220" y="420" width="640" height="820" fill="url(#w)" stroke="{INK}" stroke-width="10"/>
<path d="M220 1240 H860 L1080 1920 H0Z" fill="url(#f)" stroke="{INK}" stroke-width="10"/><path d="M0 0 L220 420 V1240 L0 1920 M1080 0 L860 420 V1240 L1080 1920" fill="none" stroke="{INK}" stroke-width="10"/>
<path d="M440 500 L640 500 L760 1240 L300 1240Z" fill="#fff" opacity=".18"/>
<rect x="440" y="500" width="200" height="150" rx="12" fill="#2A3352" stroke="{INK}" stroke-width="10"/><path d="M480 500V650M520 500V650M560 500V650M600 500V650" stroke="{INK}" stroke-width="12"/>
<rect x="250" y="1060" width="330" height="56" rx="12" fill="#C9407F" stroke="{INK}" stroke-width="10"/><path d="M280 1116V1200M550 1116V1200" stroke="{INK}" stroke-width="14"/>
<rect width="1080" height="1920" fill="url(#l)"/>
{guy(560,860,1.25,'enojado','#FF8A2B',num='4721')}
<g transform="translate(800 520) rotate(8)"><circle r="120" fill="#fff" stroke="{INK}" stroke-width="12"/><path d="M0 0 V-80 M0 0 L56 30" stroke="{INK}" stroke-width="14" stroke-linecap="round"/><circle r="12" fill="{INK}"/></g>
<path d="M300 760 q-40 -30 -80 0 M290 820 q-60 -20 -100 20" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>
</svg>
<div class="tt" style="top:150px">El preso <span style="color:#FFE14D">MÁS VIOLENTO</span></div>
<div class="cap" style="top:1520px">a los <span class="act">15 minutos</span></div>'''

# B · Papel recortado / stickers
O['B']=f'''<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs><filter id="pap"><feTurbulence baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .07 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="st"><feMorphology in="SourceAlpha" operator="dilate" radius="14" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="o"/><feOffset in="d" dx="0" dy="14" result="s"/><feFlood flood-color="#000" flood-opacity=".25"/><feComposite in2="s" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<rect width="1080" height="1920" fill="#FFD9E8"/><rect width="1080" height="1920" filter="url(#pap)" fill="#000"/>
<g transform="rotate(-2 540 900)" filter="url(#st)">{cell_flat('#FF8CC0','#F7609F','#D9478A','none',0).replace('<rect width="1080" height="1920"','<rect x="90" y="330" width="900" height="1180" rx="40"',1).replace('M0 0 H1080 L860 420 H220Z','M90 330 H990 L860 480 H220Z').replace('M220 1240 H860 L1080 1920 H0Z','M220 1240 H860 L990 1510 H90Z').replace('M0 0 L220 420 V1240 L0 1920 M1080 0 L860 420 V1240 L1080 1920','M90 330 L220 420 V1240 L90 1510 M990 330 L860 420 V1240 L990 1510').replace('y="420" width="640" height="820"','y="480" width="640" height="760"')}</g>
<g filter="url(#st)">{guy(560,880,1.05,'enojado','#FF8A2B',outline='#3B2340',ow=6,shade=False,num='4721')}</g>
<g filter="url(#st)" transform="translate(820 470) rotate(10)"><circle r="96" fill="#FFE14D"/><path d="M0 0 V-62 M0 0 L46 26" stroke="#3B2340" stroke-width="14" stroke-linecap="round"/></g>
</svg>
<div class="sk" style="top:120px;left:70px;transform:rotate(-3deg)">El preso más violento 😡</div>
<div class="cap2" style="top:1600px">a los <b>15 minutos</b>…</div>'''

# C · Cómic: viñeta, trama de puntos, onomatopeya
O['C']=f'''<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs><pattern id="ht" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="11" cy="11" r="5" fill="#B8336F"/></pattern></defs>
<rect width="1080" height="1920" fill="#FFE14D"/>
<g><clipPath id="p1"><path d="M40 260 H1040 V1380 L40 1440Z"/></clipPath><g clip-path="url(#p1)">{cell_flat('#FF8CC0','#F7609F','#D9478A',INK,10)}<rect width="1080" height="1920" fill="url(#ht)" opacity=".35"/>
<g opacity=".9">{''.join(f'<path d="M540 900 L{540+1400*__import__("math").cos(a/20*6.283):.0f} {900+1400*__import__("math").sin(a/20*6.283):.0f}" stroke="#fff" stroke-width="{18 if a%2 else 6}" opacity=".5"/>' for a in range(20))}</g>
{guy(540,800,1.3,'enojado','#FF8A2B',num='4721')}</g><path d="M40 260 H1040 V1380 L40 1440Z" fill="none" stroke="{INK}" stroke-width="16"/></g>
<g transform="translate(250 560) rotate(-12)"><path d="M-170 -40 L-120 -110 L-40 -70 L20 -140 L60 -60 L160 -100 L130 -10 L200 40 L110 70 L130 150 L40 100 L-30 170 L-60 90 L-170 110 L-120 30Z" fill="#fff" stroke="{INK}" stroke-width="12"/><text x="0" y="40" font-family="Bangers,Impact,sans-serif" font-size="120" text-anchor="middle" fill="#E8262F" stroke="{INK}" stroke-width="5">¡GRRR!</text></g>
</svg>
<div class="box" style="top:70px">El preso más violento…</div>
<div class="box b2" style="top:1520px">…a los <span>15 minutos</span></div>'''

# D · Suave 3D (arcilla): pastel, sombras suaves, sin contorno
O['D']=f'''<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>
<radialGradient id="bg" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#FFC4DF"/><stop offset="1" stop-color="#F06AA8"/></radialGradient>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="26" stdDeviation="22" flood-color="#7A1846" flood-opacity=".35"/></filter>
<linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<rect width="1080" height="1920" fill="url(#bg)"/>
<rect x="150" y="420" width="780" height="1000" rx="90" fill="#FF9CCB" filter="url(#soft)"/><rect x="150" y="420" width="780" height="1000" rx="90" fill="url(#g1)"/>
<rect x="400" y="500" width="280" height="190" rx="40" fill="#5B3B6E"/><path d="M460 500V690M520 500V690M580 500V690M630 500V690" stroke="#FFB8D8" stroke-width="16" stroke-linecap="round"/>
<ellipse cx="540" cy="1400" rx="420" ry="70" fill="#C2407F" opacity=".5"/>
<g filter="url(#soft)">{guy(540,850,1.2,'enojado','#FF9A4D',skin='#F6CDA8',hair='#5A3A2A',outline='#5A3A4A',ow=0,shade=False,num='4721')}</g>
<g filter="url(#soft)" transform="translate(810 560)"><circle r="100" fill="#fff"/><path d="M0 0 V-62 M0 0 L46 26" stroke="#5B3B6E" stroke-width="16" stroke-linecap="round"/></g>
</svg>
<div class="ds" style="top:150px">El preso<br>más violento</div>
<div class="cap3" style="top:1560px">a los <span>15 minutos</span></div>'''

CSS='''*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:Inter,sans-serif}svg{position:absolute;inset:0}
.wm{position:absolute;left:50px;top:52px;font:700 32px 'JetBrains Mono',monospace;color:#fff;letter-spacing:2px;opacity:.9;z-index:3;text-shadow:0 2px 6px #0006}
.tt{position:absolute;left:40px;right:40px;text-align:center;font:900 104px/1 Inter;color:#fff;letter-spacing:-3px;-webkit-text-stroke:18px #1B1530;paint-order:stroke fill}
.cap{position:absolute;left:40px;right:40px;text-align:center;font:900 96px/1.1 Inter;color:#fff;-webkit-text-stroke:18px #1B1530;paint-order:stroke fill}.act{color:#FFE14D}
.sk{position:absolute;background:#fff;color:#3B2340;font:900 78px/1.05 'Baloo 2',Inter;padding:22px 38px;border-radius:30px;box-shadow:0 12px 0 #0002}
.cap2{position:absolute;left:0;right:0;text-align:center;font:800 88px 'Baloo 2',Inter;color:#3B2340}.cap2 b{background:#FFE14D;padding:0 18px;border-radius:20px}
.box{position:absolute;left:60px;background:#fff;border:12px solid #1B1530;font:400 92px Bangers,Impact,sans-serif;letter-spacing:2px;padding:14px 34px;color:#1B1530;box-shadow:12px 12px 0 #1B1530;transform:rotate(-2deg)}.b2{left:auto;right:60px;transform:rotate(2deg)}.box span{color:#E8262F}
.ds{position:absolute;left:0;right:0;text-align:center;font:800 110px/1 'Fredoka',Inter;color:#fff;text-shadow:0 14px 30px #7A184680}
.cap3{position:absolute;left:0;right:0;text-align:center;font:700 86px 'Fredoka',Inter;color:#fff;text-shadow:0 8px 24px #7A184690}.cap3 span{color:#5B3B6E;background:#fff;padding:0 24px;border-radius:50px;text-shadow:none}'''
F='<link href="https://fonts.googleapis.com/css2?family=Inter:wght@800;900&family=JetBrains+Mono:wght@700&family=Baloo+2:wght@800&family=Bangers&family=Fredoka:wght@700;800&display=swap" rel="stylesheet">'
for k,b in O.items():
    open(f'{k}.html','w').write(f'<!doctype html><html><head><meta charset="utf-8">{F}<style>{CSS}</style></head><body>{b}<div class="wm">@negociosmasia</div></body></html>')
js="const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();for(const k of %s){const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+process.cwd()+'/'+k+'.html');await p.waitForTimeout(1500);await p.screenshot({path:k+'.png'});await p.close()}await b.close()})()"%json.dumps(list(O))
subprocess.run(['node','-e',js],check=True)
from PIL import Image,ImageDraw,ImageFont
ims=[Image.open(f'{k}.png').convert('RGB').resize((432,768)) for k in O]
o=Image.new('RGB',(4*452+20,768+110),'white');d=ImageDraw.Draw(o)
try: f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',40)
except: f=None
for i,(k,m) in enumerate(zip(O,ims)): o.paste(m,(20+i*452,90)); d.text((20+i*452,22),k,fill='#111',font=f)
o.save('opciones-estilo.jpg',quality=88)
