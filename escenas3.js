// Lote 2: animales y cosas que vuelan o flotan. Sin texto dentro de los dibujos.
const ala = (x, y, s = 1, c = "#e8eef8") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0 C-60 -22 -10 -30 40 -12 C62 -5 72 0 70 6 C40 14 -40 16 -70 0Z" fill="${c}" stroke="#6b7a99" stroke-width="3" stroke-linejoin="round"/></g>`;
const aguaOla = (y, c1 = "#46aef5", c2 = "#1b66bd") => `<defs><linearGradient id="f3ag${y}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect y="${y}" width="300" height="${218 - y}" fill="url(#f3ag${y})"/><path class="a-olas" d="M-20 ${y} q15 -9 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`;

/* 1. PÁJAROS */
ESC("pajaros", fondo("dia"),
  vv("0", A(150, 80, 60, "🐦", "float") + A(60, 50, 30, "🐦", "drift", 0) + A(240, 60, 28, "🐦", "driftl", .8)),
  vv("1", A(150, 100, 100, "🦅", "float") + A(72, 100, 26, "✨", "pulse") + A(228, 100, 26, "✨", "pulse", .5) + `<ellipse cx="150" cy="100" rx="100" ry="50" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6" class="a-flujo"/>`),
  vv("2", A(120, 100, 76, "🦴", "float") + `<ellipse cx="120" cy="100" rx="34" ry="8" fill="#fff" opacity=".85"/>` + A(215, 60, 50, "🎈", "float", .5) + A(215, 130, 56, "🐦", "float", .2) + A(60, 160, 26, "🪶", "drift")),
  vv("3", AA([[70, 90, 60, "🪶", "sway", 0], [140, 70, 70, "🪶", "sway", .4], [215, 92, 62, "🪶", "sway", .8], [110, 150, 54, "🪶", "sway", 1.2], [190, 160, 58, "🪶", "sway", .2]])),
  vv("4", `<g class="a-bounce">${A(150, 100, 80, "🐦", "quieto")}</g>` + flecha(100, 120, 100, 168, "#2f8bff", 5) + flecha(150, 128, 150, 176, "#2f8bff", 5) + flecha(200, 120, 200, 168, "#2f8bff", 5) + A(150, 28, 24, "⬆️", "bounce")),
  vv("5", `<g class="a-sway">${A(150, 100, 80, "🐦", "quieto")}</g>` + flujo("M30 70 Q150 40 270 70", "#fff", 4) + flujo("M30 150 Q150 180 270 150", "#fff", 4) + A(150, 36, 24, "⬆️", "bounce")),
  vv("6", A(70, 100, 74, "🐦", "wig") + A(214, 100, 66, "⛵", "float") + `<path d="M110 78 Q150 40 190 78" stroke="#ffb703" stroke-width="5" fill="none" class="a-flujo" stroke-dasharray="8 8"/><path d="M178 66 l16 12 l-18 6" stroke="#ffb703" stroke-width="5" fill="none"/>`),
  vv("7", `<rect y="150" width="300" height="68" fill="#ffb347" opacity=".22"/>` + [60, 120, 180, 240].map((x, i) => `<path class="a-rise" d="M${x} 190 q8 -10 0 -20 t0 -20" stroke="#ff9f1c" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:-${i * .7}s"/>`).join("") + `<g><text text-anchor="middle" font-size="46" y="16">🦅</text><animateMotion dur="7s" repeatCount="indefinite" path="M150 40 A60 36 0 0 1 150 112 A60 36 0 0 1 150 40"/></g>` + A(262, 40, 30, "☀️", "spin")),
  vv("8", aguaOla(120) + A(70, 100, 60, "🐧", "float") + `<g><text text-anchor="middle" font-size="54" y="19">🐧</text><animateMotion dur="5s" repeatCount="indefinite" path="M30 170 Q90 195 150 170 T270 170"/></g>` + sube([60, 120, 190, 240], 200, "#fff", 3)));

/* 2. AVIONES */
const alaCorte = `<path d="M60 124 C80 96 150 84 230 118 C150 134 90 136 60 124Z" fill="#e8eef8" stroke="#35405a" stroke-width="3.5" stroke-linejoin="round"/>`;
ESC("aviones", fondo("cielo") + nube(10, 150, .9, .9) + nube(220, 30, .8, .9),
  vv("0-1", `<g class="a-float">${A(150, 100, 110, "✈️", "quieto")}</g>` + flecha(150, 130, 150, 40, "#2fbf71", 6) + flecha(150, 150, 150, 200, "#ff6b6b", 6)),
  vv("2", `<g class="a-float">${A(190, 100, 90, "✈️", "quieto")}</g>` + [80, 100, 120].map((y, i) => flujo(`M10 ${y} L90 ${y}`, "#fff", 4, `style="animation-duration:${.4 + i * .1}s"`)).join("") + flecha(30, 150, 100, 150, "#ffb703", 6)),
  vv("3", alaCorte + [86, 102].map((y, i) => `<path class="a-flujo" d="M10 ${y} C60 ${y} 120 ${y - 24} 290 ${y - 6}" stroke="#fff" stroke-width="3.5" fill="none" stroke-dasharray="9 9" style="animation-duration:${.5 + i * .15}s"/>`).join("") + [150, 166].map((y, i) => `<path class="a-flujo" d="M10 ${y} C100 ${y} 160 ${y + 4} 290 ${y - 6}" stroke="#fff" stroke-width="3.5" fill="none" stroke-dasharray="9 9" style="animation-duration:${.6 + i * .15}s"/>`).join("")),
  vv("4-6", alaCorte),
  vv("4", `<path class="a-flujo" d="M10 100 C80 100 130 80 200 110 C240 126 270 150 290 176" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="9 9"/>` + `<path class="a-flujo" d="M10 150 C80 150 150 150 200 150 C240 156 270 170 290 190" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="9 9"/>`),
  vv("5", flecha(150, 70, 150, 20, "#2fbf71", 8) + [200, 240, 270].map(x => flecha(x, 130, x + 4, 196, "#4aa3ff", 5)).join("") + A(40, 40, 26, "⬆️", "bounce")),
  vv("6", A(140, 60, 50, "🧱", "bounce") + flecha(220, 120, 220, 30, "#2fbf71", 12) + flecha(140, 86, 140, 112, "#ff6b6b", 5)),
  vv("7", `<path d="M0 190 L300 190" stroke="#555" stroke-width="10"/><path d="M0 190 L300 190" stroke="#fff" stroke-width="2" stroke-dasharray="14 12" class="a-flujo"/>` + `<g><text text-anchor="middle" font-size="64" y="22">✈️</text><animateMotion dur="5s" repeatCount="indefinite" path="M30 176 L170 170 Q230 140 270 60"/></g>`),
  vv("8", A(150, 100, 100, "✈️", "quieto") + `<g class="a-sway">${caja(214, 94, 36, 9, "#ff6b6b", 3)}</g>` + `<g class="a-sway" style="animation-delay:-1s">${caja(78, 104, 28, 8, "#ffb703", 3)}</g>` + A(40, 40, 26, "🧑‍✈️", "bounce") + flecha(230, 76, 230, 54, "#ff6b6b", 3) + flecha(92, 124, 92, 146, "#ffb703", 3)));

/* 3. BARCOS */
const sup = fondo("superficie");
ESC("barcos", sup + `<rect width="300" height="218" fill="none"/>` + A(40, 36, 30, "☁️", "drift"),
  vv("0-1", A(150, 50, 40, "⚽", "fall") + `<path d="M0 109 H300" stroke="#fff" stroke-width="3" opacity=".6"/>` + [0, 1, 2].map(i => `<ellipse class="a-ola2" cx="150" cy="112" rx="40" ry="8" fill="none" stroke="#fff" stroke-width="3" style="animation-delay:${i * .5}s"/>`).join("") + flecha(120, 150, 80, 150, "#fff", 5) + flecha(180, 150, 220, 150, "#fff", 5)),
  vv("2", A(150, 130, 60, "🔶", "float") + flecha(110, 190, 110, 150, "#2fbf71", 7) + flecha(190, 190, 190, 150, "#2fbf71", 7) + flecha(150, 200, 150, 160, "#2fbf71", 7)),
  vv("3", A(90, 120, 40, "🟫", "float") + A(210, 110, 76, "🟫", "float", .4) + flecha(90, 190, 90, 150, "#2fbf71", 4) + flecha(190, 200, 190, 158, "#2fbf71", 12) + flecha(230, 200, 230, 158, "#2fbf71", 12)),
  vv("4", `<g class="a-float">${A(150, 90, 150, "🚢", "quieto")}</g>` + [0, 1, 2].map(i => `<ellipse class="a-ola2" cx="150" cy="128" rx="90" ry="14" fill="none" stroke="#fff" stroke-width="3" style="animation-delay:${i * .6}s"/>`).join("")),
  vv("5", `<g class="a-float">${A(150, 88, 130, "🚢", "quieto")}</g>` + `<rect x="64" y="128" width="172" height="34" rx="16" fill="#fff" opacity=".35"/>` + sube([90, 130, 170, 210], 150, "#fff", 5)),
  vv("6", `<g class="a-float">${A(150, 90, 120, "⛴️", "quieto")}</g>` + flecha(110, 190, 110, 140, "#2fbf71", 8) + flecha(190, 190, 190, 140, "#2fbf71", 8) + flecha(150, 40, 150, 76, "#ff6b6b", 8) + A(256, 60, 34, "⚖️", "sway")),
  vv("7", A(150, 80, 40, "🪨", "fall") + sube([130, 150, 170], 160, "#fff", 4) + A(150, 170, 46, "🪨", "quieto") + `<rect y="140" width="300" height="78" fill="#1b66bd" opacity=".45"/>`),
  vv("8", `<g class="a-float">${A(80, 100, 66, "🚢", "quieto")}</g>` + `<g transform="translate(220 100) rotate(25)"><g class="a-sway"><text text-anchor="middle" font-size="66" y="22">🚢</text></g></g>` + sube([210, 230, 250], 170, "#fff", 4) + A(150, 190, 22, "💧", "float")));

/* 4. PECES */
ESC("peces", fondo("mar"),
  vv("0-1", sube([40, 90, 140, 200, 250, 70, 180], 190, "#fff", 4, 4) + A(150, 100, 70, "🐠", "float") + A(60, 60, 28, "🫧", "rise", 0) + A(240, 70, 28, "🫧", "rise", .8)),
  vv("2", A(100, 110, 80, "🐟", "float") + [0, 1, 2].map(i => `<g class="a-flotaO" style="animation-delay:-${i}s"><circle cx="${190 + i * 20}" cy="${90 + i * 18}" r="9" fill="#bfe3ff" opacity=".85"/><circle cx="${186 + i * 20}" cy="${86 + i * 18}" r="3" fill="#fff"/></g>`).join("") + flecha(176, 112, 150, 108, "#fff", 4)),
  vv("3", A(140, 110, 120, "🐠", "float") + [60, 90, 120].map((y, i) => flecha(24, 90 + i * 20, 70, 100 + i * 4, "#bfe3ff", 4)).join("") + A(40, 40, 20, "🫧", "rise")),
  vv("4-6", `<circle cx="108" cy="110" r="38" fill="#ff4d6d" opacity=".22" class="a-pulse tb"/>`),
  vv("4", A(150, 110, 120, "🐟", "quieto") + flujo("M20 110 L90 110", "#bfe3ff", 5) + [0, 1, 2].map(i => `<path class="a-flujo" d="M104 ${96 + i * 14} q18 ${-6 + i * 6} 30 ${i * 4}" stroke="#ff4d6d" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="6 5"/>`).join("")),
  vv("5", A(150, 110, 120, "🐟", "quieto") + [0, 1, 2, 3, 4, 5].map(i => `<line x1="${96 + i * 5}" y1="86" x2="${100 + i * 5}" y2="136" stroke="#ff4d6d" stroke-width="3" stroke-linecap="round" class="a-blink" style="animation-delay:${i * .15}s"/>`).join("")),
  vv("6", `<g transform="translate(150 110)"><circle r="46" fill="#fff" opacity=".9"/>${[-28, -14, 0, 14, 28].map(y => `<path d="M-34 ${y} q17 -10 34 0 t34 0" stroke="#ff4d6d" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}</g>` + viaja("🫧", 20, "M110 70 L150 110 L190 70", 3) + viaja("🔴", 14, "M150 150 L150 110", 3, .8)),
  vv("7", A(130, 110, 120, "🐠", "float") + flecha(170, 110, 240, 100, "#bfe3ff", 5) + flecha(170, 128, 240, 150, "#bfe3ff", 5) + sube([200, 220, 240], 120, "#fff", 4)),
  vv("8", `<rect width="300" height="218" fill="#f8e5b5"/><path d="M0 170 Q80 156 160 170 T300 164 V218 H0Z" fill="#e3bf78"/>` + A(150, 130, 90, "🐟", "wig") + A(150, 60, 40, "😵", "pulse") + A(236, 50, 40, "❌", "pulse", .4)));

/* 5. MARIPOSAS */
const escamas = (x0, y0, cols, filas, tam, pal) => { let s = ""; for (let r = 0; r < filas; r++) for (let c = 0; c < cols; c++) s += `<rect class="a-pop" x="${x0 + c * tam + (r % 2) * tam / 2}" y="${y0 + r * tam * .7}" width="${tam}" height="${tam * .9}" rx="${tam * .4}" fill="${pal[(r + c * 2) % pal.length]}" stroke="#fff" stroke-width="1" style="animation-delay:${((r * cols + c) * .03).toFixed(2)}s"/>`; return s; };
ESC("mariposas", fondo("verde") + A(30, 190, 30, "🌷", "sway") + A(270, 190, 30, "🌼", "sway", .5),
  vv("0", A(150, 100, 120, "🦋", "float") + `<circle cx="214" cy="68" r="34" fill="#fff" opacity=".35" stroke="#fff" stroke-width="4" class="a-pulse tb"/>` + A(236, 40, 40, "🔍", "bounce")),
  vv("1", `<rect x="40" y="26" width="220" height="166" rx="20" fill="#fff" opacity=".7"/>` + escamas(56, 40, 12, 9, 17, ["#4aa3ff", "#2f7bff", "#7ac7ff"])),
  vv("2", `<rect x="40" y="26" width="220" height="166" rx="20" fill="#fff" opacity=".7"/>` + escamas(56, 40, 12, 9, 17, ["#ff4d4d", "#ff9f1c", "#ffe14d", "#4ecb71", "#2f9bff", "#a14bd6"])),
  vv("3", A(110, 100, 90, "🎨", "float") + [0, 1, 2, 3].map(i => `<circle class="a-caeb" cx="${190 + i * 16}" cy="70" r="7" fill="${["#ff4d4d", "#ffe14d", "#4ecb71", "#2f9bff"][i]}" style="animation-delay:-${i * .4}s"/>`).join("") + A(230, 160, 60, "🦋", "float")),
  vv("4", `<g class="a-float">${A(150, 110, 130, "🦋", "quieto")}</g>` + [0, 1, 2, 3].map(i => flujo(`M${20 + i * 10} ${40 + i * 30} L${120} ${100 + i * 5}`, "#fff7b0", 3)).join("") + AA([[70, 160, 24, "✨", "blink", 0], [232, 60, 28, "✨", "blink", .4], [230, 160, 22, "✨", "blink", .9]]) + `<path d="M190 100 q30 -10 60 4" stroke="#7ac7ff" stroke-width="5" fill="none" class="a-flujo" stroke-dasharray="6 6"/>`),
  vv("5", A(90, 110, 70, "🦋", "drift") + A(210, 110, 70, "🦋", "driftl", .5) + A(150, 60, 40, "💗", "pulse")),
  vv("6", A(90, 110, 50, "🍂", "float") + A(150, 110, 54, "🦋", "float", .5) + A(215, 70, 40, "🐦", "drift") + A(215, 150, 36, "🚫", "pulse") + A(40, 50, 30, "⚠️", "blink")),
  vv("7", A(110, 100, 80, "🦋", "quieto") + A(190, 70, 74, "☝️", "bounce") + [0, 1, 2, 3, 4].map(i => `<circle class="a-subeb" cx="${100 + i * 12}" cy="120" r="3" fill="#ffe14d" style="animation-delay:-${i * .5}s"/>`).join("") + A(240, 180, 34, "👀", "pulse")),
  vv("8", A(50, 150, 54, "🐛", "drift", 0) + flecha(78, 150, 108, 150, "#ffb703", 4) + `<g class="a-pop"><ellipse cx="150" cy="130" rx="14" ry="30" fill="#8b6b3d" stroke="#5b4425" stroke-width="3"/></g><path d="M150 50 V100" stroke="#6b8b3d" stroke-width="3"/>` + flecha(176, 150, 206, 150, "#ffb703", 4) + A(244, 130, 60, "🦋", "float", 0)));

/* 6. ABEJAS */
const hexa = (x, y, r, c, ex = "") => `<polygon points="${[0, 1, 2, 3, 4, 5].map(i => `${(x + r * Math.cos(i * 1.0472 + .5236)).toFixed(1)},${(y + r * Math.sin(i * 1.0472 + .5236)).toFixed(1)}`).join(" ")}" fill="${c}" stroke="#c98a00" stroke-width="2" ${ex}/>`;
ESC("abejas", fondo("dia"),
  vv("0-1", A(150, 110, 100, "🍯", "float") + A(60, 60, 44, "🐝", "drift") + A(240, 50, 40, "🐝", "driftl", .5) + A(40, 170, 30, "🌻", "sway") + A(262, 170, 30, "🌷", "sway", .4)),
  vv("2", A(70, 150, 60, "🌻", "sway") + A(230, 150, 60, "🌷", "sway", .4) + `<g><text text-anchor="middle" font-size="38" y="13">🐝</text><animateMotion dur="4s" repeatCount="indefinite" path="M60 60 Q150 40 230 100 Q150 110 70 110"/></g>` + A(150, 170, 26, "💧", "pulse")),
  vv("3", `<g class="a-float">${A(150, 100, 140, "🐝", "quieto")}</g>` + `<ellipse cx="150" cy="118" rx="26" ry="18" fill="#ffd23f" opacity=".55" class="a-pulse tb"/>` + A(250, 40, 32, "💧", "pulse")),
  vv("4", A(60, 110, 60, "🐝", "drift") + A(240, 110, 60, "🐝", "driftl") + A(150, 150, 70, "🏠", "quieto") + flecha(96, 100, 130, 120, "#ffb703", 4) + flecha(205, 100, 175, 120, "#ffb703", 4)),
  vv("5", A(80, 100, 52, "🐝", "wig") + A(150, 100, 52, "🐝", "wig", .2) + A(220, 100, 52, "🐝", "wig", .4) + A(150, 170, 48, "🍯", "pulse") + A(150, 40, 26, "✨", "blink")),
  vv("6", [0, 1, 2, 3, 4, 5].map(i => hexa(60 + (i % 3) * 50 + ((i / 3 | 0) % 2) * 25, 60 + (i / 3 | 0) * 44, 26, i % 2 ? "#ffd23f" : "#ffb703")).join("") + A(220, 110, 56, "🐝", "wig") + flujo("M200 150 q10 -10 0 -20", "#fff", 3) + A(250, 60, 26, "💨", "driftl")),
  vv("7", [0, 1, 2, 3, 4, 5].map(i => hexa(60 + (i % 3) * 50 + ((i / 3 | 0) % 2) * 25, 60 + (i / 3 | 0) * 44, 26, i < 3 ? "#ffcf44" : "#f0a500")).join("") + [70, 120, 170].map((x, i) => `<path class="a-subeb" d="M${x} 56 q6 -8 0 -16" stroke="#fff" stroke-width="3" fill="none" style="animation-delay:-${i * .6}s"/>`).join("") + A(236, 110, 40, "💧", "rise") + hexa(184, 104, 22, "#e8c27a", 'class="a-pop"')),
  vv("8", `<g class="a-float">${A(110, 90, 100, "🐝", "quieto")}</g>` + A(60, 170, 50, "🌸", "sway") + A(200, 170, 50, "🌺", "sway", .5) + [0, 1, 2, 3].map(i => `<circle class="a-subeb" cx="${96 + i * 10}" cy="120" r="3.5" fill="#ffd23f" style="animation-delay:-${i * .5}s"/>`).join("") + A(250, 60, 44, "🍎", "bounce") + A(260, 120, 36, "🌱", "grow")));

/* 7. GATOS */
ESC("gatos", fondo("casa"),
  vv("0-1", A(110, 140, 110, "🐱", "float") + [0, 1, 2].map(i => `<path class="a-ola3" d="M178 ${98 + i * 14} q10 -8 20 0 t20 0" stroke="#ff8fb1" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${i * .25}s"/>`).join("")),
  vv("2", A(100, 130, 110, "🐱", "quieto") + A(170, 70, 50, "🧠", "pulse") + flujo("M160 80 L130 120", "#ffb703", 4)),
  vv("3", `<g class="a-tiembla">${A(110, 130, 110, "🐱", "quieto")}</g>` + [0, 1, 2, 3].map(i => `<path class="a-ola3" d="M170 ${96 + i * 10} q8 -7 16 0 t16 0 t16 0" stroke="#ffb703" stroke-width="3.5" fill="none" stroke-linecap="round" style="animation-delay:${i * .15}s"/>`).join("")),
  vv("4", A(110, 130, 110, "😻", "float") + A(220, 90, 36, "💗", "rise") + A(250, 120, 30, "💗", "rise", 1) + A(236, 160, 28, "🛋️", "quieto")),
  vv("5", A(150, 160, 64, "🐱", "float") + A(80, 160, 34, "🐈", "float", .4) + A(226, 170, 40, "🐱", "float", .8) + A(150, 70, 36, "💗", "pulse") + A(150, 110, 30, "👶", "pulse")),
  vv("6", A(110, 130, 100, "🙀", "tiembla") + `<g class="a-tiembla"></g>` + [0, 1, 2].map(i => `<path class="a-ola3" d="M178 ${108 + i * 12} q8 -6 16 0 t16 0" stroke="#7ac7ff" stroke-width="3.5" fill="none" stroke-linecap="round" style="animation-delay:${i * .2}s"/>`).join("") + A(236, 60, 38, "🩹", "pulse")),
  vv("7", A(110, 120, 100, "😸", "float") + A(236, 100, 54, "🔬", "bounce") + [0, 1, 2].map(i => `<path class="a-ola3" d="M120 ${170 + i * 8} q8 -6 16 0 t16 0 t16 0 t16 0" stroke="#2fbf71" stroke-width="3.5" fill="none" stroke-linecap="round" style="animation-delay:${i * .2}s"/>`).join("")),
  vv("8", A(110, 130, 100, "🐈", "float") + A(236, 60, 50, "🔎", "bounce") + A(236, 140, 36, "❓", "pulse") + A(190, 120, 30, "😺", "float", .5) + A(40, 40, 30, "🙂", "blink")));
