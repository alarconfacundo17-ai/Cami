"""Genera bases musicales propias (sin derechos de autor) para los videos.
Estilo lo-fi / pop suave a 96 BPM: bombo, aplauso, hi-hat, bajo y acordes.
Uso: python3 generar.py  ->  beat-a.wav, beat-b.wav (60 s cada una)."""
import numpy as np, wave, os

SR = 44100
def note(n):  # número MIDI -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)

def env(n, a=0.005, r=0.3):
    t = np.arange(n) / SR
    e = np.minimum(1, t / a) * np.exp(-t / r)
    return e

def lowpass(x, cut):
    a = np.exp(-2 * np.pi * cut / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a) * x[i] + a * s; y[i] = s
    return y

def make(chords, bpm=96, secs=60, seed=1, name='beat.wav'):
    rng = np.random.default_rng(seed)
    beat = 60 / bpm; bar = 4 * beat
    N = int(secs * SR); L = np.zeros(N); R = np.zeros(N)
    def add(sig, t0, pan=0.0, g=1.0):
        i = int(t0 * SR); j = min(N, i + len(sig))
        if i >= N: return
        L[i:j] += sig[:j - i] * g * (1 - max(0, pan)); R[i:j] += sig[:j - i] * g * (1 + min(0, pan))
    # sonidos base
    kn = int(0.35 * SR); kt = np.arange(kn) / SR
    kick = np.sin(2 * np.pi * (50 * kt + 60 * (1 - np.exp(-kt * 30)) / 30 * 1.0)) * np.exp(-kt * 9)
    sn = int(0.25 * SR); clap = rng.uniform(-1, 1, sn) * env(sn, 0.002, 0.07); clap = clap - lowpass(clap, 900)
    hn = int(0.06 * SR); hat = rng.uniform(-1, 1, hn) * env(hn, 0.001, 0.015); hat = hat - lowpass(hat, 6000)
    t = 0.0; b = 0
    while t < secs:
        root, third, fifth = chords[b % len(chords)]
        # acordes (pad suave)
        dur = int(bar * SR); tt = np.arange(dur) / SR
        pad = sum(np.sin(2 * np.pi * note(n) * tt) + 0.3 * np.sin(2 * np.pi * note(n) * 2 * tt) for n in (root + 12, third + 12, fifth + 12))
        pad *= np.minimum(1, tt / 0.15) * np.minimum(1, (bar - tt) / 0.2) * 0.06
        add(lowpass(pad, 1800), t, 0.0)
        # bajo
        for k, off in enumerate((0, 1.5, 2.5)):
            bn = int(beat * 0.9 * SR); bt = np.arange(bn) / SR
            bass = np.sin(2 * np.pi * note(root - 12) * bt) * env(bn, 0.01, 0.35) * 0.32
            add(bass, t + off * beat)
        # batería
        for q in range(4):
            if q in (0, 2): add(kick, t + q * beat, 0, 0.55)
            if q in (1, 3): add(clap, t + q * beat, 0, 0.28)
            for h in (0, 0.5):
                add(hat, t + (q + h) * beat, 0.3 if h else -0.3, 0.12 + 0.05 * rng.random())
        t += bar; b += 1
    mix = np.stack([L, R], 1)
    fade = int(1.5 * SR); mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
    mix /= np.max(np.abs(mix)) * 1.12
    out = (mix * 32767).astype(np.int16)
    with wave.open(os.path.join(os.path.dirname(__file__), name), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
    print('listo', name)

# A: La menor – Fa – Do – Sol (positiva, un poco épica) · B: Do – Sol – La menor – Fa (alegre)
make([(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)], seed=1, name='beat-a.wav')
make([(48, 52, 55), (55, 59, 62), (57, 60, 64), (53, 57, 60)], bpm=100, seed=2, name='beat-b.wav')
