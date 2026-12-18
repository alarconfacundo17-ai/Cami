"""Voz por secciones (David) y unión: voz.mp3, words.json [palabra, tiempo, sección] y secs.js.
Uso: python3 armar.py voz s01 s02 ...   (genera la voz de esas secciones)
     python3 armar.py unir                (une todas las sN que tengan voz)"""
import json, os, subprocess, sys, glob
D = os.path.dirname(os.path.abspath(__file__)); E = os.path.join(D, '..', 'edu')
KEY = os.environ.get('ELEVEN_KEY_FILE', '/tmp/claude-0/s/836115068349/scratchpad/.elkey')
GAP0, GAP = 0.4, 0.7
dur = lambda f: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
if sys.argv[1] == 'voz':
    for s in sys.argv[2:]:
        subprocess.run(['python3', os.path.join(E, 'tts.py'), os.path.join(D, s)], check=True, env=dict(os.environ, ELEVEN_KEY_FILE=KEY))
else:
    secs = sorted(x for x in glob.glob(os.path.join(D, 's[0-9][0-9]')) if os.path.exists(x + '/voz.mp3'))
    words, starts, parts, t = [], [], [], GAP0
    sil = lambda d: ['-f', 'lavfi', '-t', str(d), '-i', 'anullsrc=r=44100:cl=mono']
    inputs = sil(GAP0)
    for i, s in enumerate(secs):
        starts.append(round(t, 3))
        words += [[w, round(t + tt, 3), i + 1] for w, tt in json.load(open(s + '/words.json'))]
        inputs += ['-i', s + '/voz.mp3'] + sil(GAP); t += dur(s + '/voz.mp3') + GAP
    n = len(inputs) // 2 if False else inputs.count('-i')
    fc = ''.join(f'[{k}:a]aresample=44100,aformat=channel_layouts=mono[a{k}];' for k in range(n)) + ''.join(f'[a{k}]' for k in range(n)) + f'concat=n={n}:v=0:a=1[o]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', fc, '-map', '[o]', '-b:a', '192k', os.path.join(D, 'voz.mp3')], check=True)
    json.dump(words, open(os.path.join(D, 'words.json'), 'w'), ensure_ascii=False)
    open(os.path.join(D, 'secs.js'), 'w').write('window.SECS=' + json.dumps(starts) + ';')
    print(len(secs), 'secciones,', len(words), 'palabras,', round(t, 1), 's', starts)
