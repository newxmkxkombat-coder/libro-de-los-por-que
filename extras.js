// Dibujos que aparecen frase por frase. Cada grupo lleva data-v="frases" (ver enRango en app.js):
//   "3" = solo la frase 3 · "2-4" = de la 2 a la 4 · "5-" = de la 5 en adelante · "1,7-8" = varias.
// La frase 0 es la pregunta. Los textos de cada frase están en preguntas.js.
const vv = (r, inner) => `<g class="vv" data-v="${r}">${inner}</g>`;
const chip = () => ""; // los letreros se quitaron: el texto ya se lee abajo
const fl = (x1, y1, x2, y2, c = "#4aa3ff", w = 4, cls = "") => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 9, p = k => `${(x2 - h * Math.cos(a + k)).toFixed(1)},${(y2 - h * Math.sin(a + k)).toFixed(1)}`;
  return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(.5)} ${p(-.5)}" fill="${c}"/>`;
};
const molec = (x, y, s = 1, delay = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="flota-m" style="animation-delay:-${delay}s"><circle cx="-4.5" cy="0" r="5" fill="#eef4ff" stroke="#8aa4d0" stroke-width="1.5"/><circle cx="5" cy="0" r="5" fill="#eef4ff" stroke="#8aa4d0" stroke-width="1.5"/></g></g>`;
const panel = (x, y, w, h, fondo = "#fff", op = ".94") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fondo}" opacity="${op}" stroke="#cfc3ff" stroke-width="3"/>`;
const EXTRA = {};

/* 1. CIELO */
EXTRA.cielo = () => {
  const col = ["#ff4d4d", "#ff9f1c", "#ffe14d", "#4ecb71", "#2f7bff", "#6a4bd6", "#a14bd6"];
  const haz = col.map((c, i) => { const a = (4 + i * 9) * Math.PI / 180; return `<line class="abanico2" x1="150" y1="98" x2="${(150 + 135 * Math.cos(a)).toFixed(1)}" y2="${(98 + 135 * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="${i === 4 ? 8 : 6}" stroke-linecap="round" opacity=".92" style="animation-delay:${i * .9}s"/>`; }).join("");
  const arco = col.map((c, i) => { const r = 122 - i * 7; return `<path class="arco" pathLength="100" d="M${150 - r} 196 A${r} ${r} 0 0 1 ${150 + r} 196" stroke="${c}" stroke-width="7" fill="none" style="animation-delay:${i * .25}s"/>`; }).join("");
  const onda = (wl, amp, y, c, cls) => `<path class="${cls}" d="M${40 - wl} ${y} q${wl / 4} ${-amp} ${wl / 2} 0${` t${wl / 2} 0`.repeat(Math.ceil((250 + wl) / (wl / 2)))}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const pos = [[40, 40], [95, 28], [160, 46], [235, 34], [60, 92], [130, 74], [210, 88], [268, 68], [96, 128], [200, 120], [250, 110], [28, 126]];
  const mol = (s) => pos.map(([x, y], i) => molec(x, y, s, i * .4)).join("");
  const burb = (n, c, r, ini = 0) => Array.from({ length: n }, (_, i) => { const x = 20 + ((i + ini) * 61) % 262, y = 14 + ((i + ini) * 43) % 150; return `<g transform="translate(${x} ${y})"><g class="rebota" style="animation-duration:${2 + (i % 5) * .5}s;animation-delay:-${(i % 7) * .5}s"><circle r="${r + i % 3}" fill="${c}" opacity=".9"/><circle cx="-1.5" cy="-1.5" r="1.6" fill="#fff" opacity=".8"/></g></g>`; }).join("");
  const conv = [[40, 30], [110, 18], [190, 22], [262, 40], [28, 92], [272, 104], [76, 66], [228, 72]].map(([x, y]) => fl(x, y, 150 + (x < 150 ? -6 : 6), 182, "#2f7bff", 3, "fluye")).join("");
  const ojo = `<ellipse cx="150" cy="198" rx="24" ry="13" fill="#fff" stroke="#33276f" stroke-width="2.5"/><circle cx="150" cy="198" r="9" fill="#2f7bff"/><circle cx="150" cy="198" r="4" fill="#0b1f4a"/><circle cx="153" cy="195" r="1.6" fill="#fff"/>`;
  return [
    vv("1-2", `<polygon points="124,122 150,72 176,122" fill="#e6f4ff" fill-opacity=".75" stroke="#9cc4f0" stroke-width="4" stroke-linejoin="round"/><path d="M137 110 L150 86" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <line x1="74" y1="62" x2="132" y2="94" stroke="#fff3b0" stroke-width="16" stroke-linecap="round" opacity=".5"/><line class="rayo" x1="74" y1="62" x2="132" y2="94" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`),
    vv("2", haz + chip(150, 206, "muchos colores en un solo rayo", "#33276f")),
    vv("3", arco + chip(150, 24, "el arcoíris tiene todos los colores", "#d6338a")),
    vv("4", panel(24, 30, 252, 150) + onda(64, 16, 84, "#ff4d4d", "ondaR") + onda(22, 10, 138, "#2f7bff", "ondaB") + chip(150, 50, "rojo: ondas largas", "#d83a3a") + chip(150, 106, "azul: ondas cortitas", "#2f6be0")),
    vv("5-9", mol(1.15)),
    vv("5", chip(150, 20, "moléculas de aire (muy pequeñitas)", "#33276f") + fl(150, 30, 134, 68, "#33276f", 3)),
    vv("6", `<line class="pasa-recto" x1="74" y1="60" x2="146" y2="108" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` +
      [0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => { const r = a * Math.PI / 180; return fl(150 + 16 * Math.cos(r), 112 + 16 * Math.sin(r), 150 + 42 * Math.cos(r), 112 + 42 * Math.sin(r), "#2f7bff", 3.5, "irradia").replace('class="irradia"', `class="irradia" style="animation-delay:${i * .12}s"`); }).join("") + chip(150, 24, "el azul rebota para todos lados", "#2f6be0")),
    vv("7", ["#ff4d4d", "#ff9f1c", "#ffe14d", "#4ecb71"].map((c, i) => `<line class="pasa-recto" x1="0" y1="${52 + i * 26}" x2="300" y2="${60 + i * 26}" stroke="${c}" stroke-width="5" stroke-linecap="round" style="animation-delay:-${i * .15}s"/>`).join("") + burb(4, "#2f7bff", 5) + chip(150, 24, "los demás colores siguen derecho", "#d83a3a")),
    vv("8-9", ojo + chip(150, 170, "tus ojos", "#2f6be0")),
    vv("8", conv + burb(14, "#2f7bff", 5) + chip(150, 26, "el azul llega desde todo el cielo", "#2f6be0")),
    vv("9", burb(10, "#2f7bff", 5) + burb(3, "#a14bd6", 3, 20) + chip(76, 26, "mucho azul", "#2f6be0") + chip(226, 26, "poquito violeta", "#a14bd6") + chip(150, 142, "los ojos ven menos violeta", "#7a3fb0"))
  ].join("");
};

/* 2. VIENTO */
EXTRA.viento = () => {
  const aire = [[30, 30], [70, 60], [110, 26], [140, 70], [20, 100], [95, 110], [170, 100], [210, 40], [250, 78], [280, 30], [60, 140], [130, 130], [190, 140], [270, 120]]
    .map(([x, y], i) => `<g transform="translate(${x} ${y})"><g class="flota-m" style="animation-delay:-${i * .35}s"><circle r="4.5" fill="#fff" opacity=".85" stroke="#9cc4f0" stroke-width="1.3"/></g></g>`).join("");
  const termo = (x, n, c) => `<rect x="${x - 6}" y="98" width="12" height="64" rx="6" fill="#fff" stroke="#6b6b7a" stroke-width="2"/><circle cx="${x}" cy="168" r="10" fill="${c}" stroke="#6b6b7a" stroke-width="2"/><rect class="nivel" style="--n:${n}" x="${x - 3.5}" y="102" width="7" height="60" rx="3.5" fill="${c}"/>`;
  const dotsCal = [[175, 150], [195, 138], [215, 152], [235, 140], [250, 156], [185, 120], [225, 124]].map(([x, y], i) => `<circle class="calienta-dot" cx="${x}" cy="${y}" r="4.5" stroke="#fff" stroke-width="1" style="animation-delay:${i * .25}s"/>`).join("");
  const fresco = [0, 1, 2, 3, 4].map(i => `<circle r="4.5" fill="#cfe8ff" stroke="#4aa3ff" stroke-width="1.4"><animateMotion dur="3s" begin="${i * .6}s" repeatCount="indefinite" path="M60 150 Q140 120 205 128"/></circle>`).join("");
  return [
    vv("1", [30, 78, 126].map((y, i) => `<g transform="translate(0 ${y}) scale(-1 1)"><g class="viento-der" style="animation-delay:${i * .8}s"><path d="M0 0 H-70 c-15 0 -17 -13 -5 -15 c10 -2 13 10 4 12" stroke="#4aa3ff" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>`).join("") + chip(150, 22, "el viento es aire que se mueve", "#2f6be0")),
    vv("2", `<ellipse cx="70" cy="140" rx="62" ry="38" fill="#4aa3ff" opacity=".18" stroke="#2f8bff" stroke-width="2" stroke-dasharray="6 5"/>${aire}${chip(70, 116, "aire fresco", "#2f6be0")}${chip(150, 20, "ya estaba ahí, cerquita", "#33276f")}`),
    vv("3-4", termo(225, 1, "#ff4d3d") + termo(70, .38, "#3b8dff")),
    vv("3", chip(222, 86, "arena: rápido", "#d83a3a") + chip(70, 86, "mar: despacio", "#2f6be0")),
    vv("4", [["🌊", 22], ["🌲", 52], ["⛱️", 82]].map(([e, x]) => emoji(x, 62, 24, e)).join("") + [["🏖️", 172], ["🟫", 202], ["🛣️", 232]].map(([e, x]) => emoji(x, 62, 24, e)).join("") + chip(55, 36, "se calientan despacio", "#2f6be0") + chip(205, 36, "se calientan rápido", "#d83a3a")),
    vv("5", dotsCal + chip(212, 104, "el aire se calienta", "#d83a3a")),
    vv("6", `<g class="globo-sube">${emoji(215, 172, 30, "🎈")}</g><g class="globo-sube" style="animation-delay:-2s">${emoji(180, 172, 22, "🎈")}</g>` + chip(205, 58, "caliente pesa menos: sube", "#d83a3a")),
    vv("7", `<ellipse class="pulso-borde" cx="212" cy="128" rx="56" ry="40" fill="#ff9a4d" fill-opacity=".12" stroke="#ff7a3d" stroke-width="3" stroke-dasharray="7 5"/>${chip(212, 128, "menos aire", "#d83a3a")}`),
    vv("8", `<ellipse cx="212" cy="128" rx="56" ry="40" fill="none" stroke="#ff7a3d" stroke-width="3" stroke-dasharray="7 5" opacity=".6"/>` + fresco + fl(100, 150, 158, 138, "#2f8bff", 5, "fluye") + chip(100, 100, "aire fresco: más pesado", "#2f6be0")),
    vv("9", fl(14, 122, 286, 112, "#4aa3ff", 9, "") .replace('stroke-width="9"', 'stroke-width="9" opacity=".55"') + chip(150, 88, "EL VIENTO", "#2f6be0")),
    vv("10", fl(20, 128, 280, 120, "#4aa3ff", 7, "") + chip(150, 96, "brisa: del mar a la arena", "#2f6be0") + emoji(262, 150, 22, "🏖️"))
  ].join("");
};

/* 3. LA LUNA */
EXTRA.luna = () => {
  const linea = `<line class="dash-luna" x1="154" y1="140" x2="228" y2="68" stroke="#ffe27a" stroke-width="3.5" stroke-dasharray="8 8" stroke-linecap="round"/><circle class="halo-luna tb" cx="236" cy="52" r="38" fill="#fff5c2" opacity=".35"/>`;
  return [
    vv("1,7-8", linea),
    vv("1", chip(150, 24, "¿la luna me sigue?", "#ffe27a").replace('fill="#fff"', 'fill="#0e1a45"').replace(/fill="#ffe27a"/, 'fill="#ffe27a"')),
    vv("2", [0, 1, 2, 3].map(i => `<line class="vel" x1="40" y1="${150 + i * 12}" x2="90" y2="${150 + i * 12}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7" style="animation-delay:-${i * .2}s"/>`).join("") + chip(150, 24, "cerca: pasan muy rápido", "#33276f")),
    vv("3", chip(150, 24, "lejos: pasan más despacio", "#33276f")),
    vv("4-6", panel(10, 10, 280, 196, "#0e1a45", ".94") +
      `<circle cx="52" cy="160" r="20" fill="url(#gTierra)"/><path d="M42 150 q10 -6 14 4 q-4 10 -12 6z M56 168 q8 0 6 8 q-8 2 -10 -4z" fill="#62c06a"/>` +
      `<circle cx="244" cy="58" r="11" fill="#fff5c2"/><circle cx="240" cy="54" r="2.5" fill="#efe0a0"/>` +
      `<line class="dash-luna" x1="70" y1="150" x2="232" y2="66" stroke="#ffe27a" stroke-width="3" stroke-dasharray="8 8" stroke-linecap="round"/>` +
      chip(150, 118, "384 mil kilómetros", "#ffe27a").replace('fill="#fff"', 'fill="#0e1a45"') + emoji(52, 196, 12, "") +
      `<text x="52" y="194" font-size="10" fill="#cfe0ff" text-anchor="middle" font-weight="800" font-family="Verdana,sans-serif">Tierra</text><text x="244" y="84" font-size="10" fill="#cfe0ff" text-anchor="middle" font-weight="800" font-family="Verdana,sans-serif">Luna</text>`),
    vv("5", `<g><text font-size="26" text-anchor="middle" y="8">🚗</text><animateMotion dur="9s" repeatCount="indefinite" path="M70 150 L232 66"/></g>` + chip(150, 40, "un carro: casi 5 meses", "#ffe27a").replace('fill="#fff"', 'fill="#0e1a45"')),
    vv("6", emoji(78, 178, 22, "🚶") + chip(150, 40, "unos pasos: casi nada", "#ffe27a").replace('fill="#fff"', 'fill="#0e1a45"') + `<circle cx="78" cy="160" r="12" fill="none" stroke="#ffe27a" stroke-width="2" stroke-dasharray="4 4" class="pulso-borde"/>`),
    vv("7", chip(150, 24, "casi no cambia de lugar", "#33276f")),
    vv("8", chip(150, 24, "parece que va contigo", "#33276f"))
  ].join("");
};

/* 4. EL MAR */
EXTRA.mar = () => {
  const azucar = [[-14, -16], [16, -18], [-18, 4], [20, 2], [0, -22], [-6, 12]].map(([dx, dy], i) => `<circle class="azucar" cx="150" cy="86" r="2.4" fill="#fff" stroke="#aac" stroke-width=".6" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${i * .3}s"/>`).join("");
  return [
    vv("1", chip(78, 28, "llueve en la montaña", "#2f6be0")),
    vv("2", panel(84, 12, 132, 106) + `<path d="M118 42 L124 108 H178 L184 42Z" fill="#bfe3ff" stroke="#6b8fb5" stroke-width="3" stroke-linejoin="round"/><rect class="cubo tb" x="143" y="74" width="14" height="14" rx="2" fill="#fff" stroke="#bbb" stroke-width="1"/>${azucar}` + chip(150, 28, "como el azúcar", "#33276f")),
    vv("3", chip(76, 28, "los ríos llevan la sal", "#2f6be0")),
    vv("4", panel(150, 122, 148, 92, "#0b3a73", ".9") + `<path d="M222 214 L230 176 H246 L254 214Z" fill="#5b4b40"/><ellipse class="brilla" cx="238" cy="170" rx="22" ry="14" fill="#ff7a3d" opacity=".6"/>` +
      [0, 1, 2, 3, 4].map(i => `<circle class="burbuja tb" cx="${232 + i * 4}" cy="168" r="3" fill="#ffd0a0" style="animation-delay:-${i * .8}s"/>`).join("") + chip(224, 134, "chimeneas calientes", "#d83a3a")),
    vv("5", `<line class="dash-sol" x1="258" y1="52" x2="236" y2="172" stroke="#ffb703" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>` + chip(80, 28, "el sol calienta el mar", "#d83a3a")),
    vv("6", `<circle class="pulso-borde" cx="235" cy="196" r="46" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>` + chip(235, 164, "la sal se queda", "#33276f")),
    vv("7", nube(88, 8, 1) + [0, 1, 2].map(i => gota(100 + i * 18, 62, .6, "gota-cae", `animation-delay:-${i * .4}s`)).join("") + chip(150, 28, "otra vez a llover", "#2f6be0")),
    vv("8", emoji(150, 100, 44, "⏳", "gira-flip tb") + chip(150, 28, "millones de años", "#33276f")),
    vv("9", panel(40, 20, 220, 188) + `<path d="M96 56 L104 176 H156 L164 56Z" fill="url(#gSea)" stroke="#6b8fb5" stroke-width="3" stroke-linejoin="round"/><path d="M100 70 H160" stroke="#bfe3ff" stroke-width="3"/>` +
      `<path d="M178 168 q16 -26 32 0Z" fill="#fff" stroke="#bbb" stroke-width="1.5"/><path d="M178 168 q16 -26 32 0" fill="none"/><path d="M214 140 q10 -16 20 0Z" fill="#fff" stroke="#bbb" stroke-width="1.5"/>` +
      emoji(194, 144, 24, "🥄") + chip(150, 38, "1 vaso = 1½ cucharaditas", "#33276f") + `<text x="196" y="190" font-size="10" text-anchor="middle" fill="#6b6b7a" font-weight="800" font-family="Verdana,sans-serif">de sal</text>`)
  ].join("");
};

/* 5. LAS NUBES */
EXTRA.nubes = () => {
  const gotitas = Array.from({ length: 16 }, (_, i) => `<circle class="flota-m" cx="${26 + (i % 4) * 14 + (i * 7) % 5}" cy="${38 + Math.floor(i / 4) * 14 + (i * 3) % 4}" r="2.8" fill="url(#gGota)" style="animation-delay:-${i * .3}s"/>`).join("");
  const une = [[-18, -14], [18, -14], [-18, 14], [18, 14], [0, -20], [0, 20]].map(([dx, dy], i) => `<circle class="une" cx="${50 - dx * 1.6}" cy="${60 - dy * 1.6}" r="4" fill="url(#gGota)" style="--dx:${dx * 1.6}px;--dy:${dy * 1.6}px;animation-delay:${i * .15}s"/>`).join("");
  const muchas = Array.from({ length: 24 }, (_, i) => `<circle cx="${20 + (i % 6) * 9}" cy="${34 + Math.floor(i / 6) * 9}" r="2.2" fill="url(#gGota)"/>`).join("");
  return [
    vv("1", `<circle cx="52" cy="60" r="40" fill="#fff" opacity=".95" stroke="#5a3fa8" stroke-width="3"/>${gotitas}<line x1="88" y1="72" x2="118" y2="82" stroke="#5a3fa8" stroke-width="3" stroke-dasharray="4 4"/>` + chip(60, 112, "gotitas diminutas", "#2f6be0")),
    vv("2", [[132, 50], [160, 40], [188, 52]].map(([x, y], i) => emoji(x, y, 22, "❄️", "titila", `style="animation-delay:-${i * .5}s"`)).join("") + chip(150, 20, "muy arriba: hielo", "#2f6be0")),
    vv("3", chip(150, 24, "la nube sigue ahí", "#33276f")),
    vv("4", `<circle cx="52" cy="60" r="40" fill="#fff" opacity=".95" stroke="#5a3fa8" stroke-width="3"/>${une}<circle class="gran tb" cx="50" cy="60" r="13" fill="url(#gGota)" stroke="#3b8fe0" stroke-width="1.5"/>` + chip(60, 112, "se juntan: gotas más grandes", "#2f6be0")),
    vv("5", panel(8, 18, 120, 74) + muchas + `<line x1="78" y1="55" x2="96" y2="55" stroke="#5a3fa8" stroke-width="3"/><polygon points="96,55 90,50 90,60" fill="#5a3fa8"/>` + gota(110, 55, 1.1) + chip(68, 108, "1 000 000 → 1", "#33276f")),
    vv("6", chip(70, 150, "pesada: ¡cae!".replace("¡", "").replace("!", ""), "#2f6be0")),
    vv("7", chip(150, 24, "la nube se va quedando sin agua", "#33276f")),
    vv("8", [60, 150, 240].map(x => fl(x, 136, x, 176, "#2f8bff", 4)).join("") + chip(150, 124, "tierra, ríos y mar", "#2f6be0")),
    vv("9", chip(150, 24, "el sol la convierte en vapor", "#d83a3a")),
    vv("10", `<path class="fluye" d="M34 176 C6 120 40 66 104 52" stroke="#4aa3ff" stroke-width="4" fill="none" stroke-linecap="round"/><polygon points="104,52 94,50 98,60" fill="#4aa3ff"/>` +
      `<path class="fluye" d="M198 56 C262 70 288 120 262 172" stroke="#4aa3ff" stroke-width="4" fill="none" stroke-linecap="round"/><polygon points="262,172 256,162 268,163" fill="#4aa3ff"/>` + chip(150, 20, "el ciclo del agua", "#33276f") + chip(30, 120, "sube", "#d83a3a") + chip(272, 120, "cae", "#2f6be0"))
  ].join("");
};

/* 6. OSCURECE */
EXTRA.noche = () => [
  vv("1", `<path d="M185 30 A76 76 0 0 0 110 96" stroke="#ffd23f" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="8 8" class="dash-sol"/><polygon points="108,100 104,88 117,90" fill="#ffd23f"/>` + chip(185, 204, "gira como un trompo", "#33276f")),
  vv("2", `<circle class="anillo" cx="185" cy="105" r="68" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linecap="round" transform="rotate(-90 185 105)"/>` + chip(185, 204, "una vuelta = 24 horas", "#33276f") + `<text x="185" y="26" font-size="20" font-weight="800" fill="#ffd23f" text-anchor="middle" font-family="Verdana,sans-serif">24 h</text>`),
  vv("3", `<path d="M185 45 A60 60 0 0 0 185 165 Z" fill="#ffe680" opacity=".25"/>` + emoji(20, 172, 30, "🔦") + chip(185, 204, "el sol ilumina la mitad", "#33276f")),
  vv("4", `<path d="M185 45 A60 60 0 0 0 185 165 Z" fill="#ffe680" opacity=".22"/>` + emoji(150, 100, 34, "☀️") + chip(150, 204, "esta mitad: día", "#d9902f")),
  vv("5", emoji(224, 100, 34, "🌙") + chip(222, 204, "esta mitad: noche", "#33276f")),
  vv("6", `<path class="dash-sol" d="M128 118 A58 58 0 0 0 190 164" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="6 6" stroke-linecap="round"/><polygon points="192,164 182,156 182,170" fill="#fff"/>` + chip(185, 204, "de la luz a la sombra", "#33276f")),
  vv("7", chip(185, 204, "de espaldas al sol", "#33276f") + `<line x1="78" y1="104" x2="124" y2="104" stroke="#ff6b6b" stroke-width="4" stroke-dasharray="6 6" class="dash-sol"/>`),
  vv("8", chip(185, 204, "al otro lado del mundo: día", "#d9902f")),
  vv("9", `<circle class="brilla" cx="44" cy="104" r="40" fill="#ffd23f" opacity=".5"/>` + chip(185, 204, "amanece", "#d9902f") + emoji(150, 100, 30, "🌅")),
  vv("10", chip(185, 204, "se mueve la Tierra, no el sol", "#33276f"))
].join("");

/* 7. EL OMBLIGO */
EXTRA.ombligo = () => [
  vv("2", chip(60, 28, "no puedes comer", "#d83a3a") + chip(236, 28, "ni respirar", "#d83a3a") + emoji(34, 60, 26, "🍽️") + emoji(266, 60, 26, "💨") + `<line x1="20" y1="48" x2="48" y2="72" stroke="#d83a3a" stroke-width="5" stroke-linecap="round"/><line x1="252" y1="48" x2="280" y2="72" stroke="#d83a3a" stroke-width="5" stroke-linecap="round"/>`),
  vv("3", `<path class="pulso-borde" d="M141 120 Q192 126 178 154 Q168 178 214 172" stroke="#ffe066" stroke-width="16" fill="none" stroke-linecap="round" opacity=".6"/>` + chip(60, 28, "el cordón umbilical", "#5a3fa8")),
  vv("4", `<circle class="pulso-borde" cx="138" cy="119" r="12" fill="none" stroke="#5a3fa8" stroke-width="3"/><circle class="pulso-borde" cx="214" cy="172" r="22" fill="none" stroke="#5a3fa8" stroke-width="3"/>` + chip(80, 168, "tu barriguita", "#5a3fa8") + fl(100, 160, 128, 128, "#5a3fa8", 3)),
  vv("5", chip(262, 108, "comida", "#d83a3a") + emoji(224, 114, 20, "🍎") + chip(262, 144, "oxígeno", "#2f6be0") + emoji(224, 150, 20, "💨")),
  vv("6", emoji(48, 56, 30, "🍼") + emoji(256, 64, 30, "💨") + chip(150, 26, "ya respiras y tomas leche", "#33276f")),
  vv("7", emoji(236, 76, 34, "🧑‍⚕️") + chip(236, 30, "no duele", "#2fa36b") + emoji(60, 60, 26, "😊")),
  vv("8", `<rect class="munon tb" x="109.5" y="111" width="5" height="10" rx="2" fill="#8a2a3f"/>` + chip(212, 170, "se seca y se cae", "#8a2a3f")),
  vv("9", chip(222, 170, "cicatriz = ombligo", "#d6338a") + emoji(176, 70, 22, "✨", "titila")),
  vv("10", panel(10, 10, 280, 198, "#fff", ".96") + chip(150, 36, "casi todos tenemos ombligo", "#5a3fa8") + [["👶", 44], ["🧒", 97], ["👩", 150], ["👨", 203], ["🧓", 256]].map(([e, x]) => emoji(x, 130, 38, e)).join("") + [44, 97, 150, 203, 256].map(x => `<circle class="pulso-borde" cx="${x}" cy="158" r="5" fill="none" stroke="#ff4f8b" stroke-width="2.5"/>`).join(""))
].join("");

/* 9. LOS SUEÑOS */
EXTRA.suenos = () => {
  const recuerdo = (e, de, dur = 3) => `<g><text font-size="22" text-anchor="middle" y="8">${e}</text><animateMotion dur="${dur}s" repeatCount="indefinite" path="M${de} L150 70"/></g>`;
  const toy = (e, de) => `<g><text font-size="22" text-anchor="middle" y="8">${e}</text><animateMotion dur="3s" repeatCount="indefinite" path="M${de} L250 118"/></g>`;
  return [
    vv("1", chip(190, 120, "el cuerpo descansa", "#e8e8ff")),
    vv("2", [[116, 36], [184, 36], [150, 18]].map(([x, y], i) => emoji(x, y, 20, "⚡", "titila", `style="animation-delay:-${i * .4}s"`)).join("") + chip(150, 128, "el cerebro sigue trabajando", "#33276f")),
    vv("3", chip(150, 128, "guarda lo que viviste", "#33276f")),
    vv("4", `<g><text font-size="22" text-anchor="middle" y="8">⭐</text><animateMotion dur="2.6s" repeatCount="indefinite" path="M60 50 L150 70"/></g>` +
      [0, 1, 2].map(i => `<g><text font-size="22" text-anchor="middle" y="8" opacity=".6">💨</text><animateMotion dur="3s" begin="${i}s" repeatCount="indefinite" path="M170 60 L290 ${30 + i * 40}"/></g>`).join("") +
      chip(70, 128, "lo importante se guarda", "#2fa36b") + chip(236, 128, "lo demás se va", "#6b6b7a")),
    vv("5", emoji(252, 120, 40, "📦") + toy("🧸", "190 36") + toy("🚗", "215 70") + toy("🧩", "180 95") + chip(150, 128, "como ordenar juguetes", "#33276f")),
    vv("6", `<g class="gira-lento2" style="transform-origin:176px 52px">${[["😊", 176, 4], ["😢", 226, 56], ["🍎", 176, 108], ["💭", 126, 56]].map(([e, x, y]) => emoji(x, y + 8, 22, e)).join("")}</g>` + chip(176, 120, "mezcla recuerdos e ideas", "#33276f")),
    vv("7", panel(104, 6, 148, 90, "#fff", ".97") + `<g class="elefante">${emoji(178, 70, 40, "🐘")}<ellipse cx="160" cy="46" rx="10" ry="6" fill="#fff" stroke="#9aa" /><ellipse cx="196" cy="46" rx="10" ry="6" fill="#fff" stroke="#9aa"/></g>` + chip(178, 120, "a veces, una locura", "#33276f")),
    vv("8", panel(104, 6, 148, 90, "#fff", ".97") + `<path d="M126 56 Q178 20 230 56 Q178 82 126 56Z" fill="#fff" stroke="#33276f" stroke-width="3"/><circle class="ojo-mueve" cx="178" cy="54" r="12" fill="#6a4bd6"/><circle class="ojo-mueve" cx="178" cy="54" r="5" fill="#0b1f4a"/><path d="M126 56 Q178 -2 230 56" fill="none" stroke="#33276f" stroke-width="3"/>` + chip(178, 120, "ojos que se mueven rápido", "#33276f")),
    vv("9", panel(104, 6, 148, 90, "#fff", ".97") + emoji(150, 66, 40, "🔬") + [[196, 40], [216, 66], [200, 84]].map(([x, y], i) => emoji(x, y, 22, "❓", "titila", `style="animation-delay:-${i * .5}s"`)).join("") + chip(178, 120, "todavía no se sabe seguro", "#33276f")),
    vv("10", panel(10, 10, 280, 100, "#1b2150", ".94") + [60, 120, 180, 240].map((x, i) => `<g class="burb-n" style="animation-delay:${i * 1.2}s">${emoji(x, 68, 34, "💭")}</g>`).join("") + emoji(30, 30, 22, "🌙") + chip(150, 28, "varias veces cada noche", "#33276f") + chip(150, 96, "casi siempre se olvidan", "#6b6b7a"))
  ].join("");
};

// Inserta cada grupo de dibujos justo antes de la capa de grano de la escena.
const MARCA = '<rect width="300" height="218" filter="url(#fGrano)"';
for (const id in EXTRA) {
  const base = ANIMACIONES[id];
  ANIMACIONES[id] = () => base().replace(MARCA, EXTRA[id]() + MARCA);
}
