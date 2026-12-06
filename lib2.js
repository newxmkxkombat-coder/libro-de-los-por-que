// Biblioteca para las escenas nuevas (escenas2.js, escenas3.js...).
// Regla del libro: NADA de texto dentro de los dibujos; el texto se lee abajo.
// Cada escena se arma frase por frase con vv("rango", dibujos). La frase 0 es la pregunta.
// vv, emoji, fl, nube, sol, arbol, campo, flor, gota, estrellas, svg vienen de animaciones.js y extras.js.

// Emoji animado. a = float bounce spin sway pulse fall rise wig blink drift pop slide grow quieto
const A = (x, y, s, e, a = "float", d = 0, extra = "") =>
  `<g transform="translate(${x} ${y})"><g class="a-${a} tb" style="animation-delay:${d}s;${extra}"><text text-anchor="middle" font-size="${s}" y="${(s * .35).toFixed(1)}">${e}</text></g></g>`;
// Varios emoji repartidos: lista de [x,y,tamaño,emoji,anim,retraso]
const AA = l => l.map(p => A(...p)).join("");
// Línea con rayas que avanzan (flujo). c color, w grosor
const flujo = (d, c = "#fff", w = 4, v = "") => `<path class="a-flujo" d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="9 9" ${v}/>`;
// Flecha fija con punta
const flecha = (x1, y1, x2, y2, c = "#ff6b6b", w = 5) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 8 + w * 1.3, k = .6, q = t => `${(x2 - h * Math.cos(a + t)).toFixed(1)},${(y2 - h * Math.sin(a + t)).toFixed(1)}`;
  const bx = x2 - h * .8 * Math.cos(a), by = y2 - h * .8 * Math.sin(a);
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${q(k)} ${q(-k)}" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`;
};
// Algo que viaja por un camino con SMIL (se detiene con la pausa)
const viaja = (e, s, path, dur = 3, ini = 0) => `<g><text text-anchor="middle" font-size="${s}" y="${(s * .35).toFixed(1)}">${e}</text><animateMotion dur="${dur}s" begin="${ini}s" repeatCount="indefinite" path="${path}"/></g>`;
// Círculo de color suave (halo)
const halo = (x, y, r, c = "#fff7b0", o = .5) => `<g transform="translate(${x} ${y})"><circle class="a-pulse tb" r="${r}" fill="url(#gSunGlow)"/></g>`;
// Rectángulo redondeado decorativo
const caja = (x, y, w, h, c, r = 10, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${extra}/>`;
// Puntos pequeños que suben (burbujas, vapor, chispas)
const sube = (xs, y, c = "#fff", r = 3, dur = 3) => xs.map((x, i) => `<circle class="a-subeb" cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".8" style="animation-duration:${dur + (i % 3) * .5}s;animation-delay:-${i * .7}s"/>`).join("");
// Gotas/partículas que caen
const cae = (xs, y, c = "#4aa3ff", r = 3, dur = 1.2) => xs.map((x, i) => `<ellipse class="a-caeb" cx="${x}" cy="${y}" rx="${r * .7}" ry="${r * 1.3}" fill="${c}" style="animation-duration:${dur + (i % 3) * .2}s;animation-delay:-${i * .35}s"/>`).join("");

const FONDOS = {
  dia: `<defs><linearGradient id="f2dia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc3ff"/><stop offset="1" stop-color="#e8f8ff"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2dia)"/>${nube(20, 20, .8, .9)}${nube(205, 34, .6, .8)}${campo()}`,
  cielo: `<defs><linearGradient id="f2cie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8f5"/><stop offset="1" stop-color="#dff4ff"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2cie)"/>`,
  atardecer: `<defs><linearGradient id="f2ata" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4bd6"/><stop offset=".55" stop-color="#ff8f6b"/><stop offset="1" stop-color="#ffd27a"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2ata)"/><path d="M0 170 Q70 150 140 168 T300 160 V218 H0Z" fill="#3a2a5e"/>`,
  noche: `<rect width="300" height="218" fill="url(#gNight)"/>${estrellas([[24, 20], [70, 44], [120, 16], [180, 34], [240, 18], [278, 56], [40, 90], [262, 100], [150, 60]])}<path d="M0 176 Q80 156 160 172 T300 164 V218 H0Z" fill="#1b2a55"/>`,
  mar: `<defs><linearGradient id="f2mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc4ff"/><stop offset="1" stop-color="#0f4fa8"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2mar)"/><g opacity=".18" fill="#fff"><path d="M60 0 L100 0 L70 218 L20 218Z"/><path d="M170 0 L200 0 L190 218 L140 218Z"/></g><path d="M0 196 Q60 184 130 196 T300 190 V218 H0Z" fill="url(#gSand)"/>`,
  superficie: `<defs><linearGradient id="f2sup" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9edbff"/><stop offset=".5" stop-color="#e8f8ff"/><stop offset=".5" stop-color="#46aef5"/><stop offset="1" stop-color="#1b66bd"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2sup)"/>`,
  casa: `<defs><linearGradient id="f2cas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9d6"/><stop offset="1" stop-color="#ffd2b0"/></linearGradient><linearGradient id="f2pis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a066"/><stop offset="1" stop-color="#a8703a"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2cas)"/><rect y="164" width="300" height="54" fill="url(#f2pis)"/><path d="M0 164 H300" stroke="#8a5a2a" stroke-width="3"/><rect x="214" y="26" width="64" height="70" rx="6" fill="#bfe6ff" stroke="#fff" stroke-width="6"/><path d="M246 26 V96 M214 61 H278" stroke="#fff" stroke-width="4"/>`,
  cuerpo: `<defs><radialGradient id="f2cue" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#fff1f3"/><stop offset="1" stop-color="#ffc2cd"/></radialGradient></defs><rect width="300" height="218" fill="url(#f2cue)"/>`,
  pastel: `<defs><linearGradient id="f2pas" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#ffd9e8"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2pas)"/>`,
  verde: `<defs><linearGradient id="f2ver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6ffd9"/><stop offset="1" stop-color="#b9ecc0"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2ver)"/>`,
  espacio: `<defs><radialGradient id="f2esp" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#2b2260"/><stop offset="1" stop-color="#070a1c"/></radialGradient></defs><rect width="300" height="218" fill="url(#f2esp)"/>${estrellas([[20, 22], [64, 150], [110, 40], [160, 190], [210, 24], [262, 70], [280, 190], [36, 96], [240, 130], [140, 100]])}`,
  nieve: `<defs><linearGradient id="f2nie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb8e8"/><stop offset="1" stop-color="#e8f1ff"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2nie)"/><path d="M0 168 Q80 148 160 166 T300 156 V218 H0Z" fill="#fff"/><path d="M0 190 Q90 176 180 190 T300 184 V218 H0Z" fill="#e3eefc"/>`,
  otono: `<defs><linearGradient id="f2oto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset="1" stop-color="#fff3dc"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2oto)"/><path d="M0 168 Q70 148 140 166 T300 154 V218 H0Z" fill="#d49a4a"/><path d="M0 190 Q80 174 170 190 T300 182 V218 H0Z" fill="#b97a34"/>`
};
const fondo = t => FONDOS[t];

// Registrar una escena: ESC("id", fondo, ...grupos)
const ESC = (id, bg, ...grupos) => { ANIMACIONES[id] = () => svg(bg + grupos.join("")); };
