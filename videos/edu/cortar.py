"""Versión corta para TikTok de un video de la serie "La respuesta del día".
Uso: python3 cortar.py r01-envios   (lee el original para los tiempos y corta <rNN>c/<rNN>c.mp4)
Deja: el mensaje del cliente y el error, salta la intro y el "suscríbete" del medio,
sigue con la respuesta que vende y el resultado, termina cuando el cliente dice que sí y va 10% más rápido.
Escribe <rNN>c/<rNN>-corto.mp4."""
import json, re, subprocess, sys

orig = sys.argv[1]
short = orig.split('-')[0] + 'c'
w = json.load(open(f'{orig}/words.json'))
spec = open(f'{orig}/data.js', encoding='utf-8').read()
sub = int(re.search(r'subAt:(\d+)', spec).group(1))
cta = int(re.search(r"cta:\{ type:'\w+', at:(\d+)", spec).group(1))
t = [x[1] for x in w]
# 1) desde "Te escriben…" (palabra 5) hasta justo antes de "Suscríbete"
s1, e1 = max(0, t[5] - 0.25), t[sub] - 0.12
# 2) desde la primera palabra después de "…cada día." / "…todos los días." hasta antes del cierre
k = next(i for i in range(sub + 1, len(w)) if re.search(r'd[ií]as?\.$', w[i - 1][0]))
# termina apenas el cliente dice que sí (fin de la cita después de "dice:"), sin la frase de cierre
d = next((i for i in range(k, cta) if w[i][0] in ('dice:', 'rato:')), None)
e = cta if d is None else next((j for j in range(d + 2, cta) if re.search(r'["”]\.?$', w[j - 1][0])), cta)
s2, e2 = t[k] - 0.15, (t[e] + 0.6 if e < cta else t[cta] - 0.15)
SP = 1.1  # 10% más rápido
src = f'{short}/{short}.mp4'
out = f'{short}/{orig.split("-")[0]}-corto.mp4'
fc = (f"[0:v]trim={s1}:{e1},setpts=PTS-STARTPTS[v1];[0:a]atrim={s1}:{e1},asetpts=PTS-STARTPTS,afade=t=out:st={e1-s1-0.08}:d=0.08[a1];"
      f"[0:v]trim={s2}:{e2},setpts=PTS-STARTPTS[v2];[0:a]atrim={s2}:{e2},asetpts=PTS-STARTPTS,afade=t=in:d=0.08,afade=t=out:st={e2-s2-0.4}:d=0.4[a2];"
      f"[v1][a1][v2][a2]concat=n=2:v=1:a=1[vc][ac];[vc]setpts=PTS/{SP}[v];[ac]atempo={SP}[a]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex', fc, '-map', '[v]', '-map', '[a]',
                '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
                '-movflags', '+faststart', out], check=True)
print(f'{out}: {(e1-s1+e2-s2)/SP:.1f} s  (tramos {s1:.1f}-{e1:.1f} y {s2:.1f}-{e2:.1f})')
