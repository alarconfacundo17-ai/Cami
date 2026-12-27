"""Voces de un diálogo (ElevenLabs): una voz por personaje, una línea por renglón.
Uso: ELEVEN_KEY_FILE=<clave> python3 tts-dialogo.py <carpeta>   (lee <carpeta>/dialogo.txt: "D: texto" o "N: texto")
Escribe voz.mp3 (todas las líneas pegadas) y words.json: [palabra, tiempo, personaje, número de línea]."""
import base64, json, os, sys, subprocess, urllib.request
VOCES = {"N": "vgekQLm3GYiKMHUnPVvY",   # Agus (argentino, joven, rápido): Nego
         "D": "5da4nOCHLuswM3TyAUSo"}   # Diego (argentino, adulto): el dueño
GAP = float(os.environ.get("GAP", "0.12"))
d = os.path.abspath(sys.argv[1]); key = open(os.environ["ELEVEN_KEY_FILE"]).read().strip()
lines = [l.split(":", 1) for l in open(os.path.join(d, "dialogo.txt"), encoding="utf-8").read().splitlines() if l.strip() and not l.startswith("#")]
words, parts, t0 = [], [], 0.0
for i, (who, text) in enumerate(lines):
    who, text = who.strip(), text.strip()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOCES[who]}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps({"text": text, "model_id": "eleven_multilingual_v2",
                         "voice_settings": {"stability": 0.38, "similarity_boost": 0.8, "style": 0.45, "speed": 1.08}}).encode(),
        headers={"xi-api-key": key, "Content-Type": "application/json"})
    r = json.load(urllib.request.urlopen(req, timeout=120))
    f = os.path.join(d, f"_l{i:02d}.mp3"); open(f, "wb").write(base64.b64decode(r["audio_base64"]))
    al = r["alignment"]; cur, st = "", None
    for ch, t in zip(al["characters"], al["character_start_times_seconds"]):
        if ch.isspace():
            if cur: words.append([cur, round(t0 + st, 3), who, i]); cur = ""
            continue
        if not cur: st = t
        cur += ch
    if cur: words.append([cur, round(t0 + st, 3), who, i])
    # recortar silencio final y medir duración
    w = os.path.join(d, f"_l{i:02d}.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-af", "areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse", "-ar", "44100", "-ac", "1", w], check=True)
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", w]))
    parts.append((w, dur)); t0 += dur + GAP
lst = os.path.join(d, "_lst.txt"); sil = os.path.join(d, "_gap.wav")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r=44100:cl=mono", "-t", str(GAP), sil], check=True)
open(lst, "w").write("".join(f"file '{os.path.basename(w)}'\nfile '_gap.wav'\n" for w, _ in parts))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c:a", "libmp3lame", "-b:a", "160k", os.path.join(d, "voz.mp3")], check=True, cwd=d)
for f in os.listdir(d):
    if f.startswith("_"): os.remove(os.path.join(d, f))
json.dump(words, open(os.path.join(d, "words.json"), "w"), ensure_ascii=False)
print(len(lines), "líneas,", round(t0, 1), "s")
