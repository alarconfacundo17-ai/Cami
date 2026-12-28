"""Bases más llamativas, en estilos que suenan en videos virales (composición propia, sin derechos de autor).
phonk.wav: 130 BPM, cencerro melódico, bajo 808 con deslizamientos, hi-hats rápidos.
pop.wav:   122 BPM, bombo en cada tiempo, aplausos, hi-hat abierto a contratiempo y arpegio."""
import numpy as np, wave, os
SR = 44100
rng = np.random.default_rng(7)
def hz(n): return 440.0 * 2 ** ((n - 69) / 12)
def lp(x, cut):
    a = np.exp(-2 * np.pi * cut / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y
def save(mix, name):
    fade = int(1.5 * SR); mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
    mix /= np.max(np.abs(mix)) * 1.1
    with wave.open(os.path.join(os.path.dirname(__file__), name), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
    print('listo', name)
def track(secs):
    N = int(secs * SR); return N, np.zeros(N), np.zeros(N)

def phonk(secs=60, bpm=130):
    N, L, R = track(secs); b = 60 / bpm
    def add(sig, t0, g=1.0, pan=0.0):
        i = int(t0 * SR); j = min(N, i + len(sig))
        if i < N: L[i:j] += sig[:j-i] * g * (1 - max(0, pan)); R[i:j] += sig[:j-i] * g * (1 + min(0, pan))
    kt = np.arange(int(.4 * SR)) / SR
    kick = np.sin(2*np.pi*(45*kt + 3.0*(1-np.exp(-kt*25)))) * np.exp(-kt*7)
    sn = int(.3*SR); snare = rng.uniform(-1,1,sn)*np.exp(-np.arange(sn)/SR*14); snare = snare - lp(snare, 1500)
    hn = int(.04*SR); hat = rng.uniform(-1,1,hn)*np.exp(-np.arange(hn)/SR*90); hat = hat - lp(hat, 7000)
    def cow(n, d=0.22):
        t = np.arange(int(d*SR))/SR; f1, f2 = hz(n), hz(n)*1.48
        s = np.sign(np.sin(2*np.pi*f1*t))*0.5 + np.sign(np.sin(2*np.pi*f2*t))*0.5
        return lp(s, 3500) * np.exp(-t*11)
    def b808(n, d, slide_to=None):
        t = np.arange(int(d*SR))/SR; f = hz(n) if slide_to is None else hz(n) + (hz(slide_to)-hz(n))*np.minimum(1, t/0.08)
        ph = 2*np.pi*np.cumsum(f)/SR; s = np.tanh(2.2*np.sin(ph)) * np.minimum(1, (d - t)/0.05)
        return s
    melody = [(73,0),(73,.5),(76,1),(73,1.5),(71,2),(69,2.75),(71,3.25)]  # en negras dentro del compás
    bass = [(37,0,1.5,None),(37,1.5,.5,None),(40,2,1,None),(35,3,1,37)]
    t = 0.0; bar = 0
    while t < secs:
        for q in range(4):
            if q in (0,): add(kick, t+q*b, .9)
            if q == 2: add(snare, t+q*b, .55)
            for s16 in range(4):
                add(hat, t+(q+s16/4)*b, .16 if s16 % 2 else .22, .35 if s16 % 2 else -.35)
        add(kick, t+2.75*b, .7)
        for n, pos in melody:
            nn = n - (5 if bar % 4 == 3 else 0)
            add(cow(nn), t+pos*b, .30, .2)
        for n, pos, d, sl in bass: add(b808(n, d*b, sl), t+pos*b, .55)
        t += 4*b; bar += 1
    return np.stack([L, R], 1)

def pop(secs=60, bpm=122):
    N, L, R = track(secs); b = 60 / bpm
    def add(sig, t0, g=1.0, pan=0.0):
        i = int(t0 * SR); j = min(N, i + len(sig))
        if i < N: L[i:j] += sig[:j-i] * g * (1 - max(0, pan)); R[i:j] += sig[:j-i] * g * (1 + min(0, pan))
    kt = np.arange(int(.3*SR))/SR
    kick = np.sin(2*np.pi*(52*kt + 2.4*(1-np.exp(-kt*30)))) * np.exp(-kt*10)
    cn = int(.25*SR); clap = rng.uniform(-1,1,cn)*np.exp(-np.arange(cn)/SR*22); clap = clap - lp(clap, 1200)
    on = int(.18*SR); ohat = rng.uniform(-1,1,on)*np.exp(-np.arange(on)/SR*18); ohat = ohat - lp(ohat, 7500)
    def pluck(n, d=0.18):
        t = np.arange(int(d*SR))/SR
        s = (np.sin(2*np.pi*hz(n)*t) + 0.5*np.sign(np.sin(2*np.pi*hz(n)*t))) * np.exp(-t*16)
        return lp(s, 4000)
    def bass(n, d):
        t = np.arange(int(d*SR))/SR; return np.tanh(1.6*np.sin(2*np.pi*hz(n)*t)) * np.exp(-t*3) * np.minimum(1,(d-t)/0.03)
    prog = [(57,[69,72,76]),(53,[65,69,72]),(48,[67,72,76]),(55,[67,71,74])]
    t = 0.0; bar = 0
    while t < secs:
        root, ch = prog[bar % 4]
        for q in range(4):
            add(kick, t+q*b, .85)
            if q in (1,3): add(clap, t+q*b, .45)
            add(ohat, t+(q+.5)*b, .16, .3)
            add(bass(root-12, b*.45), t+(q+.5)*b, .42)
        for k in range(8):  # arpegio en corcheas
            add(pluck(ch[k % 3] + (12 if k in (3,7) else 0)), t+k*b/2, .22, -.25 if k % 2 else .25)
        t += 4*b; bar += 1
    return np.stack([L, R], 1)

save(phonk(), 'phonk.wav')
save(pop(), 'pop.wav')
