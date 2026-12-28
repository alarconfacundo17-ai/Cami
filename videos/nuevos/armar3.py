"""Tanda 7 · Cerebro partes 7-9: une a/ + 3 s de silencio + b/ y escribe data.js con los índices de palabra."""
import json, subprocess, sys, os, re
os.chdir(os.path.join(os.path.dirname(__file__), '../edu'))
V = {
 7: dict(q='¿Cuál parece más barato? 🎄', A='Pan dulce: <b>$8.000</b>', B='Pan dulce: <s style="color:#888">$12.000</s><br><b>$8.000</b> <span style="color:#FF5A3C">AHORA</span>',
         rows=[('👀','Comparas con el primer número que ves','compara'),('💸','$8.000 al lado de $12.000 parece ganga','ocho'),('✅','En tu negocio: precio de antes… solo si es real','muestra')],
         keys=['cerebro','barato','caíste','mismo','compara','ganga','real','suscríbete'], tema='ancla'),
 8: dict(q='Buscas un regalo. ¿Cuál compras? 🎁', A='Perfume <b>$20.000</b><br>Crema <b>$8.000</b>', B='🎁 <b>Kit regalo</b><br>perfume + crema <b>$28.000</b>',
         rows=[('➕','Sumar dos precios duele','sumar'),('🎯','Un solo precio duele menos','un'),('✅','En tu negocio: arma un kit con un solo precio','arma')],
         keys=['cerebro','regalo','caíste','mismo','duele','kit','precio','suscríbete'], tema='paquete'),
 9: dict(q='¿Cuál es más fácil de pagar? 🧺', A='Canasta navideña<br><b>$36.000</b>', B='Canasta navideña<br><b>3 cuotas de $12.000</b>',
         rows=[('🔍','Tu cerebro se queda con el número más chico','queda'),('🙂','$12.000 se siente posible','posible'),('✅','En tu negocio: cuotas o precio en partes','ofrece')],
         keys=['cerebro','pagar','caíste','mismo','chico','cuotas','partes','suscríbete'], tema='cuotas'),
}
clean = lambda s: s.strip('.,:;!?¿¡"“”…').lower()
for p, v in V.items():
    c = f't7-cerebro{p}'
    da = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',c+'/a/voz.mp3']))
    subprocess.run(['ffmpeg','-v','error','-y','-i',c+'/a/voz.mp3','-f','lavfi','-t','3','-i','anullsrc=r=44100:cl=mono','-i',c+'/b/voz.mp3','-filter_complex','[0:a]aresample=44100,aformat=channel_layouts=mono[a];[2:a]aresample=44100,aformat=channel_layouts=mono[b];[a][1:a][b]concat=n=3:v=0:a=1','-b:a','128k',c+'/voz.mp3'], check=True)
    tag = lambda L: [w for w in L if not re.fullmatch(r'\[[^\]]*\]', w[0])]  # las marcas de tono no se dicen ni se muestran
    wa = tag(json.load(open(c+'/a/words.json'))); wb = tag(json.load(open(c+'/b/words.json')))
    W = wa + [[w, t+da+3] + r for w, t, *r in wb]
    json.dump(W, open(c+'/words.json','w'), ensure_ascii=False)
    nA = len(wa); idx = lambda word, start=nA: next(i for i in range(start, len(W)) if clean(W[i][0]) == word)
    rv = idx('caíste'); ex = rv + 1
    rows = [[ic, tx, idx(k, ex)] for ic, tx, k in v['rows']]
    cta = idx('suscríbete'); ask = idx('caíste', cta)
    spec = dict(fmt='reto', last=len(W)-1, q=f'<span style="color:#3DDC84">PARTE {p}</span> · {v["q"]}', qSize=76, yA=400,
                A=dict(k='A', html=v['A'], size=64, at=-1), B=dict(k='B', html=v['B'], size=64, at=-1), timer=nA-1, win='B',
                reveal=['CAÍSTE', rv], explain=dict(at=ex, rows=rows),
                cta=dict(type='sub', at=cta, text=f'Se viene 👉 <span style="color:#3DDC84">parte {p+1} 🧠</span>'),
                ask=dict(at=ask, q='¿Caíste?', opts=['A · Sí 😅','B · No']), keys=v['keys'])
    open(c+'/data.js','w').write(f"// Tanda 7 · Reto · Cerebro parte {p} ({v['tema']})\nwindow.SPEC = {json.dumps(spec, ensure_ascii=False)};\nwindow.SCENE = FMT.run;\n")
    print(c, 'palabras', len(W), 'dur', round(W[-1][1],1), 'reveal', rv, 'rows', [r[2] for r in rows], 'cta', cta, 'ask', ask)
