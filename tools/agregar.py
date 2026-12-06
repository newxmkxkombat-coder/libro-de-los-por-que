# python tools/agregar.py archivo.txt -> inserta las preguntas del archivo al final de preguntas.js
import sys
nuevo = open(sys.argv[1], encoding="utf-8").read().strip().rstrip(",")
p = "preguntas.js"
s = open(p, encoding="utf-8").read().rstrip()
assert s.endswith("];")
s = s[:-2].rstrip() + ",\n" + nuevo + "\n];\n"
open(p, "w", encoding="utf-8").write(s)
