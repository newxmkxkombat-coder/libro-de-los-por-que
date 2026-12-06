# python tools/verificar_audio.py -> transcribe cada mp3 y marca los que no coinciden con el texto
import json, subprocess, os, re, unicodedata, difflib, sys
from faster_whisper import WhisperModel
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
js = "const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);vm.runInContext(fs.readFileSync('preguntas.js','utf8').replace('const PREGUNTAS','var PREGUNTAS'),c);console.log(JSON.stringify(c.PREGUNTAS))"
datos = json.loads(subprocess.check_output(["node", "-e", js], cwd=raiz, encoding="utf-8"))
def norm(s):
    s = unicodedata.normalize("NFD", s.lower()); s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9 ]", " ", s).split()
m = WhisperModel("small", device="cpu", compute_type="int8")
malos = []
for p in datos:
    for i, t in enumerate([p["pregunta"]] + [s["t"] for s in p["pasos"]]):
        f = os.path.join(raiz, "audio", f"{p['id']}-{i}.mp3")
        segs, _ = m.transcribe(f, language="es", beam_size=3)
        h = " ".join(s.text for s in segs)
        a, b = norm(t), norm(h)
        r = difflib.SequenceMatcher(None, a, b).ratio()
        inicio = a[:2] == b[:2]
        if r < 0.9 or not inicio:
            malos.append((p["id"], i, round(r, 2), t, h)); print("MAL", p["id"], i, round(r, 2), "|", t, "|", h, flush=True)
json.dump(malos, open(os.path.join(raiz, "tools", "audio_malos.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("TERMINADO", len(malos))
