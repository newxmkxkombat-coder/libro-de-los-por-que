# python tools/audio.py  -> genera los mp3 que falten (voz es-MX-DaliaNeural, igual que los anteriores)
import asyncio, json, subprocess, os, sys, edge_tts
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
js = "const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);vm.runInContext(fs.readFileSync('preguntas.js','utf8').replace('const PREGUNTAS','var PREGUNTAS'),c);console.log(JSON.stringify(c.PREGUNTAS))"
datos = json.loads(subprocess.check_output(["node", "-e", js], cwd=raiz, encoding="utf-8"))
trabajos = []
for p in datos:
    for i, t in enumerate([p["pregunta"]] + [s["t"] for s in p["pasos"]]):
        f = os.path.join(raiz, "audio", f"{p['id']}-{i}.mp3")
        if not os.path.exists(f): trabajos.append((f, t))
print(len(trabajos), "por generar")
sem = asyncio.Semaphore(6)
async def uno(f, t):
    async with sem:
        for intento in range(4):
            try:
                await edge_tts.Communicate(t, "es-MX-DaliaNeural", rate="-12%", pitch="+2Hz").save(f + ".tmp")
                os.replace(f + ".tmp", f); return
            except Exception as e:
                await asyncio.sleep(2 * (intento + 1))
        print("FALLÓ", f)
async def main(): await asyncio.gather(*(uno(f, t) for f, t in trabajos))
asyncio.run(main()); print("listo")
