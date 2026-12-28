"""Re-graba con David las partes 1-8 de "Tu cerebro cae" (mismo texto sin marcas de tono) y rearma voz.mp3 + words.json."""
import json, re, subprocess, os, sys
E = '/home/user/Cami/videos/edu'; C = '/home/user/Cami/videos/cerebro'
KEY = '/tmp/claude-0/s/836115068349/scratchpad/.elkey'
tag = re.compile(r'\[[^\]]*\]\s*')
def strip(f):
    s = open(f).read(); n = tag.sub('', s); open(f, 'w').write(n)
def tts(d):
    subprocess.run(['python3', E + '/tts.py', d], check=True, env=dict(os.environ, ELEVEN_KEY_FILE=KEY), cwd=E)
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
def concat(files_gaps, out):
    # files_gaps: [(mp3, silencio_después)]
    ins, fl = [], []
    for k, (f, g) in enumerate(files_gaps):
        ins += ['-i', f]; fl.append(f'[{len(ins)//2-1}:a]aresample=44100,aformat=channel_layouts=mono,apad=pad_dur={g}[s{k}]')
    fl.append(''.join(f'[s{k}]' for k in range(len(files_gaps))) + f'concat=n={len(files_gaps)}:v=0:a=1')
    subprocess.run(['ffmpeg','-v','error','-y'] + ins + ['-filter_complex', ';'.join(fl), '-b:a','128k', out], check=True)
only = sys.argv[1:]
# partes 2-8: a/ + 3 s + b/
for d in ['t5-cerebro2','t5-cerebro3','t6-cerebro4','t6-cerebro5','t6-cerebro6','t7-cerebro7','t7-cerebro8']:
    if only and d not in only: continue
    p = f'{E}/{d}'; old = [w[0] for w in json.load(open(p + '/words.json'))]
    for s in 'ab': strip(f'{p}/{s}/texto.txt'); tts(f'{p}/{s}')
    da = dur(p + '/a/voz.mp3')
    concat([(p + '/a/voz.mp3', 3), (p + '/b/voz.mp3', 0)], p + '/voz.mp3')
    wa = json.load(open(p + '/a/words.json')); wb = json.load(open(p + '/b/words.json'))
    W = wa + [[w, t + da + 3] + r for w, t, *r in wb]
    json.dump(W, open(p + '/words.json', 'w'), ensure_ascii=False)
    new = [w[0] for w in W]
    print(d, 'OK' if new == old else f'DISTINTO {len(old)}->{len(new)}', round(W[-1][1], 1), 's')
# parte 1: 10 tramos; 3 s después de cada pregunta (2,4,6,8), 0,5 s en el resto
if not only or 'cerebro' in only:
    old = [w[0] for w in json.load(open(C + '/words.json'))]
    W, secs, t, parts = [], [], 0.3, []
    for i in range(1, 11):
        d = f'{C}/p{i:02d}'; strip(d + '/texto.txt'); tts(d)
        secs.append(round(t, 3)); W += [[w, tt + t, i] for w, tt, *r in json.load(open(d + '/words.json'))]
        g = 3.0 if i in (2, 4, 6, 8) else 0.5; parts.append((d + '/voz.mp3', g)); t += dur(d + '/voz.mp3') + g
    sil = '/tmp/claude-0/s/836115068349/scratchpad/sil03.mp3'
    subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-t','0.3','-i','anullsrc=r=44100:cl=mono','-b:a','128k',sil], check=True)
    concat([(sil, 0)] + parts, C + '/voz.mp3')
    json.dump(W, open(C + '/words.json', 'w'), ensure_ascii=False)
    open(C + '/secs.js', 'w').write('window.SECS=' + json.dumps(secs) + ';')
    new = [w[0] for w in W]
    print('cerebro', 'OK' if new == old else f'DISTINTO {len(old)}->{len(new)}', round(W[-1][1], 1), 's', secs)
