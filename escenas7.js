// Lote 6: física, materia y animales. Sin texto dentro de los dibujos.
const planetaT = (cy = 290, r = 150) => `<circle cx="150" cy="${cy}" r="${r}" fill="url(#gTierra)" stroke="#1f5fb8" stroke-width="4"/><path d="M60 ${cy - r + 50} q40 -30 80 0 t90 0" fill="#62c06a" opacity=".85"/>`;
const rejilla = (x0, y0, cols, filas, sp, cls = "a-tiembla", c = "#cfeeff") => { let s = ""; for (let r = 0; r < filas; r++) for (let k = 0; k < cols; k++) s += `<g class="${cls}" style="animation-delay:-${((r + k) % 5) * .05}s"><circle cx="${x0 + k * sp}" cy="${y0 + r * sp}" r="${sp * .36}" fill="${c}" stroke="#6bb6e8" stroke-width="2"/></g>`; return s; };
const iman = (x, y, w, h, izq = "#e5484d", der = "#2f7bff", ex = "") => `<g transform="translate(${x} ${y})" ${ex}><rect x="${-w / 2}" y="${-h / 2}" width="${w / 2}" height="${h}" rx="7" fill="${izq}" stroke="#fff" stroke-width="3"/><rect x="0" y="${-h / 2}" width="${w / 2}" height="${h}" rx="7" fill="${der}" stroke="#fff" stroke-width="3"/><rect x="${-w / 2 + 6}" y="${-h / 2 + 5}" width="${w - 12}" height="6" rx="3" fill="#fff" opacity=".35"/></g>`;
const olla = (x, y, w, h) => `<path d="M${x - w / 2} ${y - h / 2} H${x + w / 2} L${x + w / 2 - 12} ${y + h / 2} H${x - w / 2 + 12}Z" fill="#cfd6e4" stroke="#6b7a99" stroke-width="5" stroke-linejoin="round"/><path d="M${x - w / 2 + 8} ${y - h / 2 + 16} H${x + w / 2 - 8} L${x + w / 2 - 14} ${y + h / 2 - 6} H${x - w / 2 + 14}Z" fill="url(#gSea)" opacity=".9"/><rect x="${x - w / 2 - 22}" y="${y - h / 2 + 8}" width="22" height="9" rx="4" fill="#6b7a99"/><rect x="${x + w / 2}" y="${y - h / 2 + 8}" width="22" height="9" rx="4" fill="#6b7a99"/>`;
const burbujaSVG = (x, y, r, cls = "") => `<g class="${cls}"><circle cx="${x}" cy="${y}" r="${r}" fill="#dff4ff" fill-opacity=".25" stroke="#8fd0ff" stroke-width="4"/><path d="M${x - r * .7} ${y - r * .2} A${r * .75} ${r * .75} 0 0 1 ${x} ${y - r * .75}" stroke="#ff8fd8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x + r * .2} ${y + r * .7} A${r * .75} ${r * .75} 0 0 0 ${x + r * .7} ${y + r * .1}" stroke="#ffe14d" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="${x - r * .35}" cy="${y - r * .4}" rx="${r * .16}" ry="${r * .08}" fill="#fff" transform="rotate(-35 ${x - r * .35} ${y - r * .4})"/></g>`;

/* 1. GRAVEDAD */
ESC("gravedad", fondo("cielo") + planetaT(),
  vv("0-1", AA([[60, 50, 40, "🍎", "float", 0], [150, 30, 40, "⚽", "float", .4], [240, 50, 40, "🧸", "float", .8]]) + flecha(60, 76, 70, 130, "#ffb703", 5) + flecha(150, 56, 150, 110, "#ffb703", 5) + flecha(240, 76, 230, 130, "#ffb703", 5)),
  vv("2", A(60, 90, 30, "⚽", "float") + flecha(60, 110, 60, 130, "#ffb703", 3) + A(200, 80, 80, "🪨", "float") + flecha(200, 120, 200, 160, "#ffb703", 11)),
  vv("3", [[40, 40], [110, 20], [190, 20], [260, 40], [20, 100], [280, 100]].map(([x, y]) => flecha(x, y, 150 + (x - 150) * .45, 150 + (y - 150) * .1, "#ffb703", 5)).join("") + A(150, 80, 40, "💪", "pulse")),
  vv("4", A(80, 140, 90, "🌳", "sway") + A(80, 56, 36, "🍎", "fall") + flecha(160, 50, 160, 100, "#ffb703", 6) + A(220, 56, 36, "⚽", "fall", .7)),
  vv("5", A(150, 130, 80, "🧒", "bounce") + flecha(150, 40, 150, 80, "#ffb703", 5) + flecha(70, 60, 70, 100, "#ffb703", 5) + flecha(230, 60, 230, 100, "#ffb703", 5)),
  vv("6", `<rect x="110" y="10" width="80" height="150" rx="10" fill="#fff" fill-opacity=".4" stroke="#6b8fb5" stroke-width="4"/>` + A(132, 50, 36, "🪶", "fall") + A(170, 50, 36, "🔨", "fall") + A(250, 60, 30, "⏱️", "spinr")),
  vv("7", `<rect width="300" height="218" fill="url(#gNight)"/>` + estrellas([[30, 30], [250, 24], [200, 80], [60, 90]]) + `<path d="M0 176 Q80 160 160 176 T300 170 V218 H0Z" fill="#9a9aa8"/>` + A(236, 50, 44, "🌍", "float") + A(110, 150, 70, "🧑‍🚀", "bounce2") + [0, 1].map(i => `<ellipse cx="${60 + i * 160}" cy="198" rx="16" ry="4" fill="#6b6b7a"/>`).join("")),
  vv("8", `<rect width="300" height="218" fill="url(#gNight)"/>` + estrellas([[30, 30], [250, 24], [40, 190], [260, 190]]) + sol(150, 109, 24) + `<g><text text-anchor="middle" font-size="26" y="9">🌍</text><animateMotion dur="6s" repeatCount="indefinite" path="M150 49 A60 60 0 1 1 149.9 49"/></g>` + `<g><text text-anchor="middle" font-size="28" y="10">🪐</text><animateMotion dur="11s" repeatCount="indefinite" path="M150 19 A90 90 0 1 1 149.9 19"/></g>`));

/* 2. IMANES */
ESC("imanes", fondo("pastel"),
  vv("0-1", A(150, 110, 110, "🧲", "float") + A(60, 50, 30, "✨", "blink") + A(240, 170, 30, "✨", "blink", .5)),
  vv("2", A(150, 110, 90, "🧲", "quieto") + [1, 2, 3].map(i => `<ellipse cx="150" cy="110" rx="${40 + i * 30}" ry="${30 + i * 18}" fill="none" stroke="#ff8fb1" stroke-width="3" stroke-dasharray="8 8" class="a-flujo" opacity="${1 - i * .2}"/>`).join("")),
  vv("3", iman(150, 110, 200, 56) + A(66, 110, 34, "🔴", "pulse", 0, "opacity:.0") + `<circle cx="100" cy="150" r="12" fill="#e5484d" class="a-pulse"/><circle cx="200" cy="150" r="12" fill="#2f7bff" class="a-pulse" style="animation-delay:.4s"/>` + A(100, 40, 30, "⬆️", "bounce", 0, "opacity:0")),
  vv("4", iman(80, 110, 100, 44) + iman(220, 110, 100, 44, "#e5484d", "#2f7bff", "") + flecha(130, 110, 142, 110, "#2fbf71", 6) + flecha(170, 110, 158, 110, "#2fbf71", 6) + A(150, 56, 30, "🤝", "pulse")),
  vv("5", `<g class="a-empuja2">${iman(70, 110, 100, 44, "#2f7bff", "#e5484d")}</g>` + `<g class="a-empuja3">${iman(230, 110, 100, 44, "#e5484d", "#2f7bff")}</g>` + flecha(126, 110, 100, 110, "#e5484d", 6) + flecha(174, 110, 200, 110, "#e5484d", 6) + A(150, 56, 30, "↔️", "pulse")),
  vv("6", A(70, 110, 90, "🧲", "float") + [["📎", 190, 60], ["🔩", 230, 120], ["📎", 200, 170]].map(([e, x, y], i) => `<g><text text-anchor="middle" font-size="30" y="10">${e}</text><animateMotion dur="2.5s" begin="${i * .7}s" repeatCount="indefinite" path="M${x} ${y} L100 110"/></g>`).join("")),
  vv("7", A(60, 110, 70, "🧲", "float") + A(150, 60, 56, "🪵", "quieto") + A(150, 150, 56, "🧸", "quieto") + A(230, 100, 56, "📄", "quieto") + A(150, 110, 44, "❌", "pulse")),
  vv("8", `<rect width="300" height="218" fill="url(#gNight)"/>` + A(110, 109, 110, "🌍", "spin") + [1, 2].map(i => `<ellipse cx="110" cy="109" rx="${60 + i * 24}" ry="${44 + i * 18}" fill="none" stroke="#9cc9ff" stroke-width="2.5" stroke-dasharray="6 8" class="a-flujo"/>`).join("") + A(236, 110, 70, "🧭", "sway") + A(236, 36, 30, "⬆️", "pulse")));

/* 3. HIELO */
ESC("hielo", fondo("pastel"),
  vv("0-1", `<rect x="76" y="40" width="148" height="140" rx="16" fill="#cfeeff" fill-opacity=".8" stroke="#7ac7ff" stroke-width="5"/>` + rejilla(100, 66, 5, 4, 24, "a-quieto") + A(250, 50, 30, "🥶", "bounce")),
  vv("2", A(90, 110, 90, "🧊", "float") + A(220, 100, 80, "☀️", "spin") + flecha(176, 100, 130, 106, "#ff6b3d", 7) + A(220, 170, 40, "🔥", "pulse")),
  vv("3", `<rect x="76" y="40" width="148" height="140" rx="16" fill="#cfeeff" fill-opacity=".6" stroke="#7ac7ff" stroke-width="5"/>` + rejilla(100, 66, 5, 4, 24, "a-tiembla") + A(250, 50, 30, "🔥", "pulse")),
  vv("4", `<rect x="40" y="80" width="220" height="110" rx="24" fill="#7ac7ff" fill-opacity=".7" stroke="#4aa3ff" stroke-width="5"/>` + [[80, 110], [130, 150], [180, 120], [220, 160], [100, 168], [160, 100]].map(([x, y], i) => `<g class="a-flotaO" style="animation-delay:-${i * .6}s"><circle cx="${x}" cy="${y}" r="9" fill="#cfeeff" stroke="#6bb6e8" stroke-width="2"/></g>`).join("") + A(150, 40, 40, "💧", "bounce")),
  vv("5", A(80, 110, 90, "🧊", "pulse") + flecha(124, 110, 176, 110, "#ffb703", 7) + A(220, 110, 90, "💧", "pop")),
  vv("6", A(80, 110, 120, "🌡️", "pulse") + A(190, 70, 60, "🧊", "float") + A(240, 140, 60, "💧", "float", .5) + `<line x1="40" y1="136" x2="120" y2="136" stroke="#2f7bff" stroke-width="4" stroke-dasharray="6 6"/>`),
  vv("7", A(80, 110, 80, "💧", "float") + flecha(120, 110, 176, 110, "#4aa3ff", 6) + A(220, 100, 80, "🧊", "pop") + A(150, 40, 36, "🥶", "bounce") + A(60, 40, 30, "❄️", "float")),
  vv("8", `<rect x="14" y="14" width="132" height="190" rx="18" fill="#ffe9a8" opacity=".7"/><rect x="154" y="14" width="132" height="190" rx="18" fill="#bfe3ff" opacity=".7"/>` + A(80, 60, 40, "☀️", "spin") + A(80, 140, 56, "🧊", "wig") + A(80, 186, 26, "💧", "bounce") + A(220, 60, 40, "❄️", "float") + A(220, 140, 56, "🧊", "quieto") + A(250, 188, 26, "🕰️", "spinr")));

/* 4. HIERVE */
const gotasVapor = (xs, y) => xs.map((x, i) => `<circle class="a-subeb" cx="${x}" cy="${y}" r="${5 + i % 3}" fill="#fff" stroke="#bfe3ff" stroke-width="2" opacity=".85" style="animation-delay:-${i * .6}s;animation-duration:${2.4 + (i % 3) * .4}s"/>`).join("");
ESC("hierve", fondo("casa"),
  vv("0-1", olla(150, 130, 160, 100) + [[110, 120], [150, 130], [190, 118], [130, 150], [170, 152]].map(([x, y], i) => `<g class="a-flotaO" style="animation-duration:3s;animation-delay:-${i * .5}s"><circle cx="${x}" cy="${y}" r="7" fill="#e8f6ff" stroke="#6bb6e8" stroke-width="2"/></g>`).join("")),
  vv("2", olla(150, 110, 160, 100) + [[110, 100], [150, 110], [190, 98], [130, 130], [170, 132]].map(([x, y], i) => `<g class="a-wig" style="animation-duration:.25s;animation-delay:-${i * .05}s"><circle cx="${x}" cy="${y}" r="7" fill="#ffd9d0" stroke="#ff6b3d" stroke-width="2"/></g>`).join("") + A(150, 190, 70, "🔥", "pulse")),
  vv("3", olla(150, 110, 160, 100) + `<ellipse cx="150" cy="154" rx="68" ry="12" fill="#ff6b3d" opacity=".6" class="a-pulse"/>` + A(150, 190, 70, "🔥", "pulse") + flecha(150, 146, 150, 100, "#ff8f3d", 6)),
  vv("4", olla(150, 110, 160, 100) + A(250, 60, 70, "🌡️", "pulse") + [0, 1, 2, 3].map(i => `<circle class="a-subeb" cx="${116 + i * 22}" cy="148" r="6" fill="#fff" stroke="#bfe3ff" stroke-width="2" style="animation-delay:-${i * .5}s"/>`).join("") + A(150, 190, 70, "🔥", "pulse")),
  vv("5", olla(150, 110, 160, 100) + gotasVapor([100, 124, 150, 176, 200, 130, 170], 150) + A(150, 190, 70, "🔥", "pulse")),
  vv("6", olla(150, 110, 160, 100) + gotasVapor([100, 130, 170, 200], 140) + [0, 1, 2].map(i => A(110 + i * 40, 50, 40, "💨", "rise", i * .6)).join("") + [0, 1, 2].map(i => `<circle class="a-ola2" cx="${116 + i * 34}" cy="78" r="10" fill="none" stroke="#fff" stroke-width="3" style="animation-delay:${i * .5}s"/>`).join("")),
  vv("7", olla(150, 110, 160, 100) + gotasVapor([100, 130, 160, 190], 148) + [0, 1, 2].map(i => A(120 + i * 30, 40, 44, "♨️", "rise", i * .7)).join("") + A(150, 190, 70, "🔥", "pulse")),
  vv("8", A(80, 130, 80, "🧑‍🍳", "float") + A(80, 50, 30, "✅", "pulse") + A(220, 130, 80, "🧒", "float") + A(220, 50, 40, "🚫", "pulse") + A(150, 190, 40, "♨️", "rise")));

/* 5. BURBUJAS */
ESC("burbujas", fondo("pastel"),
  vv("0-1", A(150, 110, 110, "💧", "pulse") + [[100, 70], [200, 70], [90, 130], [210, 130]].map(([x, y]) => flecha(x, y, 150 + (x - 150) * .55, 110 + (y - 110) * .55, "#4aa3ff", 5)).join("")),
  vv("2", A(90, 110, 90, "🧼", "float") + `<circle cx="200" cy="110" r="52" fill="none" stroke="#b88a5a" stroke-width="7"/><circle cx="200" cy="110" r="48" fill="#bfe9ff" fill-opacity=".45" class="a-pulse"/><circle cx="200" cy="110" r="48" fill="none" stroke="#ff8fd8" stroke-width="3" stroke-dasharray="10 12" class="a-flujo"/>`),
  vv("3", `<rect x="40" y="30" width="220" height="150" rx="18" fill="#fff" opacity=".75"/><rect x="60" y="60" width="180" height="22" rx="8" fill="#ffd23f"/><rect x="60" y="86" width="180" height="26" rx="8" fill="#7ac7ff" class="a-pulse"/><rect x="60" y="116" width="180" height="22" rx="8" fill="#ffd23f"/>` + A(250, 170, 30, "🔍", "bounce")),
  vv("4", A(70, 130, 90, "😗", "float") + [0, 1, 2].map(i => `<g class="a-pop" style="animation-delay:${i * .5}s">${burbujaSVG(150 + i * 50, 100 - i * 8, 14 + i * 12)}</g>`).join("") + [0, 1, 2].map(i => `<path class="a-ola3" d="M110 ${126 + i * 8} q8 -6 16 0 t16 0" stroke="#bfe3ff" stroke-width="3" fill="none" style="animation-delay:${i * .3}s"/>`).join("")),
  vv("5", `<path d="M80 70 L220 70 L200 160 L100 160Z" fill="none" stroke="#9a9aa8" stroke-width="4" stroke-dasharray="6 6"/>` + burbujaSVG(150, 110, 62, "a-float") + A(250, 170, 40, "✅", "pulse")),
  vv("6", burbujaSVG(150, 110, 62, "a-float") + A(250, 50, 50, "☀️", "spin") + flecha(230, 68, 196, 90, "#ffb703", 5) + flecha(196, 120, 236, 160, "#ff8fd8", 5)),
  vv("7", burbujaSVG(150, 110, 62, "a-hue") + flecha(150, 30, 150, 60, "#4aa3ff", 5) + A(236, 160, 34, "🔁", "spin")),
  vv("8", `<g class="a-chispa" style="animation-duration:1.4s">${A(150, 110, 90, "💥", "pulse")}</g>` + [0, 1, 2, 3, 4, 5].map(i => `<circle class="a-lava" cx="${150 + (i - 2.5) * 10}" cy="130" r="4" fill="#bfe9ff" style="--dx:${(i - 2.5) * 16}px;animation-delay:-${i * .25}s"/>`).join("") + burbujaSVG(60, 60, 16, "a-float") + burbujaSVG(246, 160, 22, "a-float")));

/* 6. OSOS */
const cueva = `<path d="M10 200 Q40 40 150 36 Q260 40 290 200Z" fill="#8a8f9c" stroke="#5b6070" stroke-width="5"/><path d="M60 200 Q70 96 150 92 Q230 96 240 200Z" fill="#2a2433"/>`;
ESC("osos", fondo("nieve"),
  vv("0-1", [40, 100, 160, 220, 270].map((x, i) => copoAnim(x, 30, 1.2, i, 4)).join("") + A(150, 130, 100, "🐻", "float") + A(236, 60, 34, "🥶", "bounce") + A(64, 70, 30, "❌", "pulse", 0, "opacity:0")),
  vv("2", `<rect width="300" height="218" fill="#fff3dc" opacity=".6"/>` + A(150, 120, 110, "🐻", "pulse") + A(60, 70, 44, "🐟", "bounce") + A(240, 70, 44, "🍯", "bounce", .3) + A(60, 150, 40, "🫐", "bounce", .6) + A(240, 160, 40, "🍇", "bounce", .9)),
  vv("3", A(110, 120, 130, "🐻", "pulse") + bateria(236, 90, 1) + A(236, 50, 30, "⚡", "pulse")),
  vv("4", cueva + A(60, 190, 56, "🐻", "drift") + A(250, 80, 40, "🌨️", "float")),
  vv("5", cueva + A(150, 168, 70, "🐻", "float") + A(150, 120, 30, "💤", "rise") + A(190, 130, 26, "💤", "rise", .8)),
  vv("6", cueva + A(150, 168, 56, "🐻", "float") + `<g class="a-latido-s">${A(100, 130, 40, "❤️", "quieto")}</g>` + A(210, 130, 40, "⏱️", "spinr")),
  vv("7", cueva + A(150, 168, 56, "🐻", "float") + A(100, 120, 40, "🍯", "pulse") + A(100, 120, 60, "🚫", "pulse") + A(200, 120, 40, "💧", "pulse") + A(200, 120, 60, "🚫", "pulse") + A(250, 50, 36, "⏳", "spinr")),
  vv("8", fondo("dia") + A(60, 160, 40, "🌷", "sway") + A(250, 160, 40, "🌼", "sway", .4) + A(250, 40, 50, "☀️", "spin") + A(150, 140, 100, "🐻", "bounce") + A(60, 60, 40, "🥱", "float") + A(230, 100, 44, "🐟", "bounce", .6)));

/* 7. JIRAFAS */
const huesoCuello = (x, y, n, w, h, sp, ret = 0) => Array.from({ length: n }, (_, i) => `<rect class="a-pop" x="${x - w / 2}" y="${y + i * sp}" width="${w}" height="${h}" rx="${h / 3}" fill="#fff" stroke="#7a859e" stroke-width="3" style="animation-delay:${(i * .25 + ret).toFixed(2)}s"/>`).join("");
ESC("jirafas", fondo("dia"),
  vv("0-1", A(90, 120, 150, "🦒", "float") + A(236, 100, 130, "🌳", "sway") + A(190, 40, 30, "🍃", "float", .4)),
  vv("2", A(90, 100, 160, "🦒", "bounce") + A(220, 40, 50, "🍃", "float") + A(230, 150, 50, "🐑", "float") + A(230, 150, 60, "❌", "pulse") + flecha(150, 46, 206, 40, "#2fbf71", 4)),
  vv("3", A(90, 140, 90, "🦒", "float") + A(200, 130, 110, "🦒", "float", .4) + A(150, 36, 44, "⏳", "spinr")),
  vv("4", A(80, 130, 90, "🦒", "float") + A(80, 60, 30, "😞", "pulse") + A(70, 38, 24, "🍃", "pulse", 0, "opacity:0") + A(220, 90, 150, "🦒", "float") + A(250, 24, 30, "😋", "pulse") + AA([[198, 22, 26, "🍃", "bounce", 0], [226, 12, 26, "🍃", "bounce", .3]])),
  vv("5", A(90, 120, 130, "🦒", "float") + A(190, 150, 70, "🦒", "float", .5) + A(150, 60, 40, "💗", "pulse") + flecha(130, 130, 164, 144, "#ff8fb1", 5)),
  vv("6", A(60, 150, 56, "🦒", "pop", 0) + A(130, 130, 90, "🦒", "pop", 1) + A(220, 100, 140, "🦒", "pop", 2) + A(150, 36, 40, "⏳", "spinr") + flecha(100, 190, 190, 190, "#ffb703", 5)),
  vv("7", huesoCuello(90, 20, 7, 40, 18, 26) + huesoCuello(220, 120, 7, 14, 8, 10, .6) + A(220, 70, 60, "🧒", "float")),
  vv("8", A(90, 100, 150, "🦒", "float") + A(40, 36, 36, "👀", "pulse") + A(250, 150, 60, "🦁", "drift") + A(250, 100, 36, "⚠️", "blink")));
