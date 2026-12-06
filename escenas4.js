// Lote 3: naturaleza. Sin texto dentro de los dibujos.
const cielo2 = `<defs><linearGradient id="f4cie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc3ff"/><stop offset="1" stop-color="#e8f8ff"/></linearGradient><linearGradient id="f4tie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a3a"/><stop offset="1" stop-color="#4a2f1f"/></linearGradient><linearGradient id="f4hoja" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9be36a"/><stop offset="1" stop-color="#3ea34a"/></linearGradient></defs><rect width="300" height="218" fill="url(#f4cie)"/>`;
const hoja = (x, y, s = 1, r = 0, c = "url(#f4hoja)") => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -60 C50 -40 60 20 0 60 C-60 20 -50 -40 0 -60Z" fill="${c}" stroke="#2f7a3a" stroke-width="3"/><path d="M0 -56 V60 M0 -20 L22 -38 M0 10 L26 -10 M0 -20 L-22 -38 M0 10 L-26 -10" stroke="#2f7a3a" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
const defHoja = `<defs><linearGradient id="f4hoja" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9be36a"/><stop offset="1" stop-color="#3ea34a"/></linearGradient></defs>`;
const ondas = (y, amp, wl, c = "#fff", w = 3, cls = "a-ola-mov") => `<path class="${cls}" d="M-60 ${y} ${`q${wl / 4} ${-amp} ${wl / 2} 0 t${wl / 2} 0 `.repeat(Math.ceil(420 / (wl / 2)))}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;

/* 1. CÓMO CRECE UNA PLANTA */
const suelo4 = `<rect y="120" width="300" height="98" fill="url(#f4tie)"/><path d="M0 120 Q40 112 80 120 T160 120 T240 120 T300 118" stroke="#6b4a2a" stroke-width="5" fill="#7a5230"/>`;
const raices = `<g class="a-raiz" stroke="#e8d3a8" stroke-width="5" fill="none" stroke-linecap="round"><path d="M150 138 C146 160 156 176 150 204"/><path d="M150 156 C128 164 112 176 96 196"/><path d="M150 164 C174 170 190 180 206 198"/><path d="M148 182 C136 190 128 200 120 210"/></g>`;
ESC("plantas", cielo2 + suelo4,
  vv("0-1", A(150, 150, 54, "🌰", "pulse") + A(150, 70, 30, "🔍", "bounce") + A(214, 88, 22, "✨", "blink")),
  vv("2", A(150, 150, 54, "🌰", "pulse") + cae([120, 150, 180, 135, 165], 28, "#4aa3ff", 4, 1.4) + A(60, 50, 40, "🚿", "float")),
  vv("3", `<path d="M150 124 l-8 -14 M150 124 l8 -14" stroke="#9be36a" stroke-width="4" stroke-linecap="round"/>` + A(150, 128, 40, "🌰", "quieto") + `<g class="a-raiz" stroke="#e8d3a8" stroke-width="6" fill="none" stroke-linecap="round"><path d="M150 140 C146 160 156 176 150 204"/></g>`),
  vv("4-8", raices),
  vv("4", AA([[96, 186, 22, "💧", "rise", 0], [206, 190, 22, "💧", "rise", .6], [120, 200, 20, "💧", "rise", 1.2]]) + flecha(150, 196, 150, 142, "#4aa3ff", 5)),
  vv("5-8", `<g class="a-crece"><rect x="146" y="46" width="8" height="78" rx="4" fill="#3ea34a"/></g>`),
  vv("5", A(240, 40, 44, "☀️", "spin") + flecha(222, 54, 160, 60, "#ffb703", 4) + A(150, 40, 30, "🌱", "pop")),
  vv("6-8", `<g class="a-pop">${hoja(120, 78, .32, -60)}</g><g class="a-pop" style="animation-delay:.3s">${hoja(180, 66, .32, 60)}</g><g class="a-pop" style="animation-delay:.6s">${hoja(122, 104, .26, -70)}</g>`),
  vv("6", A(240, 40, 44, "☀️", "spin") + flecha(222, 52, 190, 64, "#ffb703", 4) + flecha(222, 60, 196, 80, "#ffb703", 4)),
  vv("7", A(150, 38, 56, "🌻", "sway") + A(224, 96, 34, "🍅", "pop") + A(78, 96, 30, "🌸", "pop", .4) + A(250, 30, 34, "☀️", "spin")),
  vv("8", `<rect x="40" y="20" width="220" height="90" rx="20" fill="#fff" opacity=".7"/>` + A(150, 74, 70, "🍎", "float") + A(120, 80, 14, "⚫", "pulse") + A(150, 88, 14, "⚫", "pulse", .3) + A(180, 80, 14, "⚫", "pulse", .6) + flecha(196, 100, 196, 126, "#8a5a3a", 5) + A(250, 150, 34, "🌱", "grow")));

/* 2. HOJAS VERDES */
const fotosint = `<g class="a-pulse">${hoja(150, 110, 1.4)}</g>`;
ESC("hojasverdes", `<defs><linearGradient id="f4ver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6ffd9"/><stop offset="1" stop-color="#bff0c4"/></linearGradient></defs><rect width="300" height="218" fill="url(#f4ver)"/>` + defHoja,
  vv("0-1", hoja(150, 110, 1.6) + A(80, 40, 22, "✨", "blink") + A(230, 170, 22, "✨", "blink", .5)),
  vv("1", [[120, 80], [180, 80], [130, 120], [175, 125], [150, 155], [140, 60], [165, 100]].map(([x, y], i) => `<ellipse class="a-pop" cx="${x}" cy="${y}" rx="9" ry="6" fill="#1f7a34" stroke="#bff0c4" stroke-width="1.5" style="animation-delay:${i * .15}s"/>`).join("")),
  vv("2-8", hoja(150, 110, 1.4)),
  vv("2", A(250, 30, 48, "☀️", "spin") + [[236, 52, 190, 80], [248, 62, 200, 100], [224, 44, 176, 66]].map(([a, b, c, d]) => flecha(a, b, c, d, "#ffb703", 5)).join("") + A(40, 170, 40, "🔋", "pulse")),
  vv("3", A(150, 110, 44, "🍬", "pulse") + [0, 1, 2].map(i => `<circle class="a-subeb" cx="${130 + i * 20}" cy="120" r="5" fill="#ffd23f" style="animation-delay:-${i * .8}s"/>`).join("") + A(236, 60, 40, "☀️", "spin") + A(250, 160, 30, "✨", "blink")),
  vv("4", flecha(150, 200, 150, 160, "#4aa3ff", 6) + A(150, 205, 24, "💧", "pulse") + [0, 1, 2].map(i => `<g class="a-flujo-x" style="animation-delay:-${i * .7}s"><circle cx="30" cy="${70 + i * 40}" r="8" fill="#6b7280"/><circle cx="46" cy="${70 + i * 40}" r="8" fill="#6b7280"/></g>`).join("") + flecha(14, 150, 70, 130, "#6b7280", 4)),
  vv("5", sube([130, 150, 170, 140, 160], 110, "#bfe3ff", 6, 3) + A(240, 60, 36, "😊", "bounce") + A(60, 60, 30, "💨", "driftl")),
  vv("6", `<g stroke-width="5" stroke-linecap="round">${flecha(20, 70, 116, 100, "#ff4d4d", 5)}${flecha(20, 110, 116, 112, "#2f7bff", 5)}</g>` + flecha(140, 60, 240, 20, "#4ecb71", 5) + A(250, 40, 20, "⬆️", "pulse", 0, "opacity:0") + A(250, 160, 30, "☀️", "spin")),
  vv("7", flecha(176, 100, 232, 90, "#4ecb71", 6) + flecha(176, 120, 232, 120, "#4ecb71", 6) + A(256, 106, 42, "👁️", "pulse") + A(60, 160, 30, "☀️", "spin")),
  vv("8", `<rect width="300" height="218" fill="url(#f4ver)"/>` + A(110, 140, 120, "🌳", "sway") + A(220, 150, 60, "🧒", "bounce") + sube([200, 230, 250], 130, "#bfe3ff", 6, 3) + A(240, 70, 40, "😊", "pulse")));

/* 3. OTOÑO */
const ramaDesnuda = `<g stroke="#6b4a2a" stroke-width="8" stroke-linecap="round" fill="none"><path d="M150 200 V120"/><path d="M150 140 L100 90 M150 128 L202 80 M100 90 L70 66 M100 90 L108 52 M202 80 L232 56 M202 80 L196 44 M150 120 L150 64"/></g>`;
ESC("otono", fondo("otono"),
  vv("0-2", arbol(150, 196, 2.5, "#4fae57") + A(250, 40, 42, "☀️", "spin")),
  vv("1", A(60, 50, 34, "🌙", "float") + A(250, 150, 30, "☀️", "pulse")),
  vv("2", A(150, 40, 30, "🍃", "blink")),
  vv("3", arbol(150, 196, 2.5, "#f2b134") + AA([[60, 110, 26, "🍂", "float"], [240, 130, 26, "🍂", "float", .5]]) + A(250, 40, 24, "☀️", "pulse")),
  vv("4", arbol(150, 196, 2.5, "#d9482b") + AA([[70, 90, 26, "🍁", "float"], [230, 100, 26, "🍁", "float", .5]]) + A(250, 40, 24, "☀️", "pulse")),
  vv("5-6", `<rect x="14" y="14" width="272" height="190" rx="20" fill="#fff" opacity=".8"/><path d="M20 190 L150 120" stroke="#6b4a2a" stroke-width="14" stroke-linecap="round"/>` + hoja(210, 80, .9, 40, "#e5b13a")),
  vv("5", `<ellipse class="a-pulse tb" cx="160" cy="116" rx="12" ry="22" fill="#8b5a3a" stroke="#5b3a22" stroke-width="3"/>` + A(150, 40, 30, "🔒", "bounce")),
  vv("6", flecha(40, 170, 120, 134, "#4aa3ff", 5) + A(150, 120, 54, "❌", "pulse") + A(60, 160, 24, "💧", "float") + A(236, 160, 24, "🍬", "float")),
  vv("7", arbol(150, 196, 2.3, "#d9482b") + [0, 1, 2, 3, 4, 5].map(i => A(50 + i * 40, 60, 28, ["🍂", "🍁"][i % 2], "fall", i * .5)).join("") + A(250, 100, 44, "💨", "driftl")),
  vv("8", ramaDesnuda + A(240, 60, 40, "☃️", "float") + A(150, 40, 36, "💤", "float")),
  vv("8", `<g class="a-pop" style="animation-delay:2.5s">${AA([[100, 90, 24, "🌱", "sway"], [202, 80, 24, "🌱", "sway", .4], [150, 64, 24, "🌱", "sway", .8]])}</g>`));

/* 4. FLORES */
ESC("flores", fondo("verde") + A(40, 190, 34, "🌿", "sway") + A(260, 190, 34, "🌿", "sway", .5),
  vv("0-1", A(150, 120, 120, "🌺", "sway") + [0, 1, 2].map(i => `<path class="a-ola3" d="M214 ${90 + i * 14} q8 -8 16 0 t16 0" stroke="#ff8fb1" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${i * .25}s"/>`).join("") + A(60, 50, 24, "✨", "blink")),
  vv("2", A(150, 150, 90, "🌸", "sway") + A(70, 70, 54, "🐝", "drift") + A(220, 60, 54, "🦋", "driftl") + A(150, 40, 50, "🐦", "float", .5)),
  vv("3", A(150, 120, 120, "🌷", "sway") + A(150, 98, 40, "💧", "pulse") + A(236, 60, 30, "🍯", "bounce") + A(60, 60, 28, "🍯", "bounce", .5)),
  vv("4", A(80, 140, 90, "🌺", "sway") + [0, 1, 2].map(i => `<path class="a-ola3" d="M120 ${110 + i * 12} q8 -8 16 0 t16 0 t16 0 t16 0" stroke="#ff8fb1" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${i * .25}s"/>`).join("") + A(236, 100, 56, "🐝", "float") + A(236, 160, 28, "👃", "pulse")),
  vv("5", [[60, 60, "🌿"], [120, 40, "🌿"], [200, 50, "🌿"], [250, 100, "🌿"], [40, 150, "🌿"], [250, 160, "🌿"], [90, 110, "🌿"]].map(([x, y, e]) => A(x, y, 44, e, "sway")).join("") + A(160, 120, 80, "🌺", "pulse") + A(236, 50, 34, "👀", "bounce")),
  vv("6", A(130, 130, 100, "🌼", "quieto") + `<g class="a-float">${A(150, 74, 74, "🐝", "quieto")}</g>` + [0, 1, 2, 3, 4].map(i => `<circle class="a-pop" cx="${134 + i * 8}" cy="${94 + (i % 2) * 6}" r="3.5" fill="#ffd23f" style="animation-delay:${i * .25}s"/>`).join("")),
  vv("7", A(70, 140, 80, "🌼", "sway") + A(230, 140, 80, "🌸", "sway", .4) + `<g><text text-anchor="middle" font-size="54" y="19">🐝</text><animateMotion dur="4s" repeatCount="indefinite" path="M80 80 Q150 30 220 80"/></g>` + [0, 1, 2].map(i => `<circle class="a-caeb" cx="${216 + i * 8}" cy="${100}" r="3.5" fill="#ffd23f" style="animation-delay:-${i * .5}s"/>`).join("")),
  vv("8", A(80, 150, 60, "🌸", "quieto") + flecha(110, 150, 150, 150, "#ffb703", 5) + A(190, 140, 60, "🍎", "pop") + flecha(216, 156, 244, 176, "#8a5a3a", 4) + A(256, 180, 40, "🌱", "grow")));

/* 5. VOLCANES */
const corte = `<defs><linearGradient id="f4mag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8f3d"/><stop offset="1" stop-color="#d6261a"/></linearGradient></defs><rect width="300" height="218" fill="url(#f4cie)"/><rect y="104" width="300" height="114" fill="url(#f4tie)"/><path d="M0 104 H300" stroke="#4a8a3a" stroke-width="6"/><path d="M0 150 H300 M0 186 H300" stroke="#5a3a24" stroke-width="2" opacity=".5"/>`;
const montana = `<path d="M50 106 L128 36 H172 L250 106Z" fill="#6b5446" stroke="#4a382d" stroke-width="3" stroke-linejoin="round"/><path d="M128 36 Q150 46 172 36" stroke="#3a2a22" stroke-width="3" fill="none"/>`;
const hoyoMagma = `<ellipse cx="150" cy="190" rx="70" ry="24" fill="url(#f4mag)" stroke="#ffd27a" stroke-width="3" class="a-pulse"/>`;
const bolas = (x, y, dx = 30) => [0, 1, 2, 3, 4, 5].map(i => `<circle class="a-lava" cx="${x + (i - 2.5) * 6}" cy="${y}" r="${4 + i % 3}" fill="${i % 2 ? "#ff8f3d" : "#ffd23f"}" style="--dx:${(i - 2.5) * dx / 2.5}px;animation-delay:-${i * .25}s"/>`).join("");
ESC("volcanes", cielo2 + corte,
  vv("0", A(150, 170, 70, "🔥", "pulse") + A(70, 60, 30, "🌍", "spin")),
  vv("1", A(150, 170, 60, "🔥", "pulse") + [80, 120, 180, 220].map((x, i) => A(x, 172 + (i % 2) * 12, 36, "🪨", "wig", i * .2)).join("")),
  vv("2-3", hoyoMagma),
  vv("2", A(150, 130, 24, "🔴", "pulse")),
  vv("3", [0, 1, 2].map(i => `<g><circle r="${7 - i}" fill="#ff8f3d" stroke="#ffd27a" stroke-width="2"/><animateMotion dur="5s" begin="${i * 1.3}s" repeatCount="indefinite" path="M150 170 Q146 140 150 108"/></g>`).join("") + flecha(190, 160, 190, 116, "#ffb703", 5)),
  vv("4-8", montana),
  vv("4", `<g>${bolas(150, 40, 36)}</g>` + A(150, 22, 30, "💥", "pulse") + A(190, 40, 22, "⬇️", "pulse", 0, "opacity:0")),
  vv("5", bolas(150, 40, 28) + `<path class="a-flujo" d="M130 40 L90 100 M170 40 L210 100" stroke="#ff8f3d" stroke-width="8" stroke-linecap="round" stroke-dasharray="10 8"/>`),
  vv("6", `<path d="M130 40 L90 104 M170 40 L210 104" stroke="#3a2f2a" stroke-width="9" stroke-linecap="round"/>` + A(60, 60, 34, "❄️", "float") + A(250, 60, 34, "❄️", "float", .6) + A(150, 30, 28, "🌫️", "float")),
  vv("7", `<path d="M62 94 L138 30 M70 84 L150 100" stroke="none"/><g class="a-abre">${[0, 1, 2, 3].map(i => `<path d="M${74 + i * 10} ${100 - i * 18} H${226 - i * 10}" stroke="${["#3a2f2a", "#6b5446", "#3a2f2a", "#6b5446"][i]}" stroke-width="8" stroke-linecap="round"/>`).join("")}</g>`),
  vv("8", A(70, 170, 50, "🧑‍🔬", "bounce") + A(240, 150, 40, "📡", "pulse") + A(150, 20, 28, "⚠️", "blink") + A(60, 60, 36, "💤", "float") + A(250, 60, 30, "🌋", "pulse")));

/* 6. OLAS */
const mar6 = `<defs><linearGradient id="f4mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46aef5"/><stop offset="1" stop-color="#14529a"/></linearGradient></defs>`;
const agua6 = (y = 120) => mar6 + `<rect y="${y}" width="300" height="${218 - y}" fill="url(#f4mar)"/>`;
ESC("olas", cielo2,
  vv("0-1", agua6(120) + ondas(120, 3, 50, "#fff", 3) + [30, 60, 90].map((y, i) => `<g class="a-viento-x" style="animation-delay:-${i * .8}s">${flecha(20, y, 90, y - 4, "#ffffff", 6)}</g>`).join("") + A(236, 50, 60, "🌬️", "float")),
  vv("2", agua6(120) + ondas(120, 5, 40, "#fff", 3) + flecha(20, 60, 110, 62, "#fff", 6) + ondas(130, 4, 36, "#bfe3ff", 2)),
  vv("3", agua6(130) + ondas(128, 12, 80, "#fff", 4) + ondas(150, 10, 70, "#bfe3ff", 3) + flecha(10, 50, 140, 54, "#fff", 10) + flecha(10, 84, 140, 88, "#fff", 10) + A(236, 50, 70, "🌬️", "float") + A(250, 120, 30, "⏳", "spinr")),
  vv("4", agua6(120) + ondas(120, 12, 80, "#fff", 4) + [0, 1, 2, 3].map(i => `<g><circle r="7" fill="#ffd23f" stroke="#fff" stroke-width="2"/><animateMotion dur="3s" begin="${-i * .4}s" repeatCount="indefinite" path="M${60 + i * 50} 130 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0"/></g>`).join("") + flecha(30, 190, 270, 190, "#fff", 4)),
  vv("5", agua6(120) + ondas(120, 12, 80, "#fff", 4) + A(150, 116, 54, "🦆", "ola-ancla") + A(250, 60, 30, "⬆️", "bounce", 0, "opacity:0")),
  vv("6", agua6(120) + `<path d="M130 218 Q220 190 300 136 V218Z" fill="#f8d98a" stroke="#e3bf78" stroke-width="3"/>` + ondas(126, 10, 70, "#fff", 4) + flecha(30, 100, 120, 100, "#fff", 4) + flecha(180, 94, 210, 94, "#fff", 4) + A(250, 50, 30, "🐢", "float")),
  vv("7", agua6(120) + `<path d="M170 218 Q230 186 300 150 V218Z" fill="#f8d98a" stroke="#e3bf78" stroke-width="3"/><path class="a-pop" d="M110 140 Q130 60 190 70 Q170 80 176 110 Q180 128 190 140Z" fill="#5cc4ff" stroke="#fff" stroke-width="3"/>` + [0, 1, 2, 3, 4].map(i => A(176 + i * 8, 76 + (i % 2) * 8, 14, "⚪", "bounce", i * .15)).join("")),
  vv("8", agua6(120) + `<path d="M110 218 Q190 190 300 150 V218Z" fill="#f8d98a" stroke="#e3bf78" stroke-width="3"/>` + `<g><text text-anchor="middle" font-size="34" y="12">🫧</text><animateMotion dur="3s" repeatCount="indefinite" path="M130 170 L220 160 L130 170"/></g><g><text text-anchor="middle" font-size="28" y="10">🫧</text><animateMotion dur="3s" begin="1.5s" repeatCount="indefinite" path="M110 186 L230 170 L110 186"/></g>` + A(250, 140, 28, "🐚", "float") + ondas(120, 6, 60, "#fff", 3)));

/* 7. MAREAS */
const playa6 = cls => `${cielo2}<defs><linearGradient id="f4pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aaef0"/><stop offset="1" stop-color="#17579f"/></linearGradient></defs><g class="${cls}"><rect y="120" width="300" height="240" fill="url(#f4pl)" opacity=".92"/>${ondas(120, 4, 44, "#fff", 3)}</g><path d="M130 218 Q220 186 300 120 V218Z" fill="#f8d98a" stroke="#e3bf78" stroke-width="3"/>${A(262, 104, 34, "🌴", "sway")}`;
const espacioM = `<defs><radialGradient id="f4esp" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#2b2260"/><stop offset="1" stop-color="#070a1c"/></radialGradient></defs><rect width="300" height="218" fill="url(#f4esp)"/>${estrellas([[20, 22], [64, 190], [110, 30], [160, 200], [210, 24], [262, 190], [280, 120]])}`;
const tierraAbulto = `<ellipse cx="116" cy="109" rx="62" ry="50" fill="#4aa3ff" opacity=".7" class="a-pulse"/><circle cx="116" cy="109" r="44" fill="url(#gTierra)"/><path d="M100 90 q14 -10 22 2 q-4 12 -16 10z M108 118 q12 -2 10 12 q-12 4 -14 -6z" fill="#62c06a"/>`;
ESC("mareas", playa6("a-sube-mar"),
  vv("0-1", A(40, 40, 36, "☁️", "drift") + A(70, 150, 34, "⬆️", "bounce") + A(110, 150, 34, "⬇️", "bounce", .5)),
  vv("2-3,5,7", espacioM + tierraAbulto),
  vv("2-3,7", A(250, 109, 38, "🌕", "float")),
  vv("2-3", flecha(224, 109, 176, 109, "#ffe680", 6) + flecha(222, 80, 180, 92, "#ffe680", 4) + flecha(222, 138, 180, 126, "#ffe680", 4)),
  vv("4", playa6("a-marea-alta") + A(60, 60, 34, "⬆️", "bounce")),
  vv("5", A(250, 109, 38, "🌕", "float") + `<g><text text-anchor="middle" font-size="22" y="8">📍</text><animateMotion dur="8s" repeatCount="indefinite" path="M116 59 A50 50 0 0 1 116 159 A50 50 0 0 1 116 59"/></g>` + A(250, 180, 26, "🔄", "spinr")),
  vv("6", `<rect width="300" height="218" fill="#e8f6ff"/>` + [0, 1, 2, 3].map(i => A(48 + i * 68, 70, 46, "🌊", "bounce", i * .4) + A(48 + i * 68, 124, 34, i % 2 ? "⬇️" : "⬆️", "pulse", i * .4)).join("") + A(150, 184, 40, "⏰", "wig")),
  vv("7", A(40, 109, 56, "☀️", "spin") + flecha(76, 109, 100, 109, "#ffe680", 2) + flecha(222, 109, 176, 109, "#ffe680", 8)),
  vv("8", playa6("a-marea-baja") + A(230, 168, 26, "🐚", "quieto") + A(190, 184, 28, "🦀", "drift") + A(262, 178, 28, "🪨", "quieto")));
