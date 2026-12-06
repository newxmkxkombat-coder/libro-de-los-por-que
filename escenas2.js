// Lote 1: cielo y clima. Sin texto dentro de los dibujos.
const COL7 = ["#ff4d4d", "#ff9f1c", "#ffe14d", "#4ecb71", "#2f9bff", "#4b5bd6", "#a14bd6"];
const arcoSVG = (cx, cy, r0, grosor = 6, delay = .25, cls = "a-dibuja") => COL7.map((c, i) => { const r = r0 - i * grosor; return `<path class="${cls}" pathLength="300" d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}" stroke="${c}" stroke-width="${grosor + .6}" fill="none" style="animation-delay:${(i * delay).toFixed(2)}s"/>`; }).join("");
const abanico = (x, y, dx, dy, c = COL7, sep = 9, w = 3.2) => c.map((col, i) => `<line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + dy - 30 + i * sep}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`).join("");
const rayoZigzag = (x, y, c = "#fff36b") => `<path d="M${x} ${y} l-10 30 l14 -4 l-12 34 l22 -42 l-14 4 l10 -22Z" fill="${c}" stroke="#ffb703" stroke-width="2" stroke-linejoin="round"/>`;
const copo = (x, y, s = 1, c = "#fff") => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="2.2" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<g transform="rotate(${a})"><line x1="-11" y1="0" x2="11" y2="0"/><path d="M-6 0 l-3 -3 M-6 0 l-3 3 M6 0 l3 -3 M6 0 l3 3"/></g>`).join("")}</g>`;
const copoAnim = (x, y, s, d, dur = 5) => `<g class="a-nieve" style="animation-duration:${dur}s;animation-delay:-${d}s">${copo(x, y, s)}</g>`;

/* 1. ARCOÍRIS */
ESC("arcoiris", fondo("dia"),
  vv("0-1,7", sol(36, 38, 16)),
  vv("0-1", nube(150, 8, 1.25) + cae([170, 190, 210, 230, 250, 275, 160], 62, "#4aa3ff", 3.2)),
  vv("2", sol(36, 38, 16) + `<line x1="52" y1="50" x2="146" y2="110" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".95"/><circle cx="146" cy="110" r="22" fill="#fff" opacity=".35"/>` + abanico(150, 110, 120, 10) + A(150, 160, 28, "🌈", "pulse")),
  vv("3", AA([[70, 70, 46, "💧", "float", 0], [150, 100, 54, "💧", "float", .5], [228, 66, 44, "💧", "float", 1]]) + AA([[70, 130, 18, "✨", "blink", 0], [150, 150, 18, "✨", "blink", .4], [228, 124, 18, "✨", "blink", .8]])),
  vv("4-5", `<g transform="translate(150 110) scale(4.2)"><path d="M0 -9 C5 -2 8 2 8 6 a8 8 0 0 1 -16 0 C-8 2 -5 -2 0 -9Z" fill="#d4eeff" fill-opacity=".85" stroke="#3b8fe0" stroke-width=".5"/></g>` + `<line x1="20" y1="70" x2="128" y2="112" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`),
  vv("4", abanico(150, 112, 120, 14, COL7, 8) + A(40, 40, 30, "☀️", "spin")),
  vv("5", `<path d="M128 112 L162 138 L176 112" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round" class="a-flujo" stroke-dasharray="6 6"/>` + abanico(176, 112, 100, 6, COL7, 7) + A(272, 120, 34, "👁️", "pulse")),
  vv("6-8", arcoSVG(150, 176, 130, 8, .3) + AA([[34, 186, 24, "🌷", "sway"], [262, 186, 24, "🌼", "sway", .6]])),
  vv("6", AA([[40, 40, 22, "💧", "blink", 0], [260, 40, 22, "💧", "blink", .6], [150, 14, 22, "💧", "blink", 1.1]])),
  vv("7", A(60, 168, 38, "🧒", "bounce") + flecha(50, 58, 60, 140, "#ffb703", 4) + flecha(78, 150, 118, 112, "#fff", 4) + nube(190, 4, 1.0) + cae([208, 228, 248, 218], 54, "#4aa3ff", 3.2)),
  vv("8", `<path d="M20 176 A130 130 0 0 1 280 176" stroke="#fff" stroke-width="3" fill="none" class="a-blink"/>` + A(150, 36, 26, "🔴", "pulse") + A(150, 168, 26, "🟣", "pulse", .5) + flecha(150, 52, 150, 70, "#ff4d4d", 4)));

/* 2. ESTRELLAS */
ESC("estrellas", fondo("cielo") + nube(30, 150, .9, .9) + nube(220, 160, .8, .9),
  vv("3-4", sol(150, 50, 18) + [[40, 90], [90, 120], [200, 100], [250, 70], [120, 70], [270, 130], [30, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff" opacity=".45"/>`).join("")),
  vv("0-2,6-8", `<rect width="300" height="218" fill="url(#gNight)"/>` + estrellas([[24, 20], [70, 44], [120, 16], [180, 34], [240, 18], [278, 56], [40, 100], [262, 100], [150, 150], [90, 170], [220, 180]])),
  vv("5", `<defs><linearGradient id="f2sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4bd6"/><stop offset=".6" stop-color="#ff8f6b"/><stop offset="1" stop-color="#ffd27a"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2sun)"/>` + sol(150, 160, 26) + `<path d="M0 176 Q70 156 140 172 T300 164 V218 H0Z" fill="#3a2a5e"/>` + estrellas([[30, 20], [80, 50], [230, 24], [270, 70]])),
  vv("0-1", A(150, 90, 80, "🌟", "pulse") + halo(150, 90, 70, "#ffe680", .35) + AA([[48, 50, 26, "⭐", "blink", 0], [250, 56, 28, "⭐", "blink", .5], [60, 150, 22, "⭐", "blink", 1], [248, 150, 24, "⭐", "blink", 1.4]])),
  vv("2", flujo("M60 90 C120 40 190 150 250 100", "#ffe680", 4) + A(262, 100, 34, "🌍", "float") + A(40, 90, 28, "⭐", "pulse") + A(150, 176, 30, "⏳", "spinr")),
  vv("6", AA([[80, 70, 36, "⭐", "blink", 0], [220, 80, 36, "🌟", "blink", .6], [150, 40, 30, "✨", "blink", 1], [60, 160, 30, "✨", "blink", .3], [240, 160, 30, "⭐", "blink", .9]])),
  vv("7", `<g class="a-wig tb" style="transform-origin:80px 70px">${A(80, 70, 44, "⭐", "blink")}</g>` + AA([[220, 60, 40, "🌟", "wig", .2], [150, 120, 36, "✨", "wig", .1], [40, 150, 34, "✨", "wig", .4]]) + `<path d="M0 120 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-width="2" fill="none" opacity=".3" class="a-flujo" stroke-dasharray="8 8"/>`),
  vv("8", `<defs></defs>` + A(80, 110, 78, "☀️", "pulse") + AA([[210, 50, 18, "⭐", "blink", 0], [250, 100, 14, "⭐", "blink", .4], [220, 150, 16, "⭐", "blink", .8], [270, 40, 12, "⭐", "blink", 1.1], [270, 170, 12, "⭐", "blink", .2]]) + flecha(150, 110, 192, 110, "#ffe680", 4)));

/* 3. EL SOL ES CALIENTE */
ESC("solcaliente", fondo("espacio"),
  vv("0-1,4", sol(70, 109, 50)),
  vv("0", A(246, 120, 22, "🌍", "float") + A(246, 60, 14, "🌑", "float", .5)),
  vv("1", A(246, 120, 22, "🌍", "float") + flecha(246, 62, 246, 96, "#fff", 3)),
  vv("2", `<defs><radialGradient id="f2nuc" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7b0"/><stop offset=".5" stop-color="#ffb300"/><stop offset="1" stop-color="#e8590c"/></radialGradient></defs><circle cx="150" cy="109" r="96" fill="url(#f2nuc)"/><circle class="a-pulse tb" cx="150" cy="109" r="34" fill="#fff" opacity=".8"/>` +
    viaja("🔵", 14, "M70 60 L150 109", 2) + viaja("🔵", 14, "M230 160 L150 109", 2, .5) + viaja("🔵", 14, "M80 170 L150 109", 2, 1) + viaja("🔵", 14, "M225 55 L150 109", 2, 1.5) + A(150, 109, 40, "✨", "pulse")),
  vv("3", sol(70, 109, 40) + [0, 1, 2, 3, 4, 5].map(i => { const a = i * 60 * Math.PI / 180; return flujo(`M${70 + 55 * Math.cos(a)} ${109 + 55 * Math.sin(a)} L${70 + 105 * Math.cos(a)} ${109 + 105 * Math.sin(a)}`, "#ffd23f", 4); }).join("") + A(240, 60, 36, "⏳", "spinr") + A(240, 140, 30, "🌟", "pulse", .4)),
  vv("4", A(210, 109, 70, "🌡️", "pulse") + AA([[250, 60, 30, "🔥", "bounce", 0], [250, 160, 30, "🔥", "bounce", .3]])),
  vv("5", sol(40, 109, 28) + flujo("M70 109 L230 109", "#ffe680", 5) + viaja("✨", 20, "M70 109 L220 109", 2.5) + A(248, 109, 34, "🌍", "float") + A(150, 176, 28, "⏱️", "spinr")),
  vv("6", `<g>${FONDOS.dia}</g>` + sol(236, 44, 18) + A(110, 150, 70, "🥵", "bounce") + A(110, 76, 22, "〰️", "rise", 0) + A(80, 80, 20, "〰️", "rise", .7) + A(140, 80, 20, "〰️", "rise", 1.4) + flujo("M220 62 L150 126", "#ffd23f", 5)),
  vv("7", sol(40, 109, 28) + flujo("M72 109 L224 109", "#ffe680", 3) + A(248, 109, 28, "🌍", "float") + viaja("🚀", 24, "M80 109 L222 109", 8)),
  vv("8", `<g>${FONDOS.dia}</g>` + sol(254, 36, 16) + AA([[50, 168, 40, "🌱", "grow", 0], [110, 168, 44, "🌷", "grow", .5], [170, 168, 44, "🌻", "grow", 1]]) + A(60, 52, 46, "☁️", "drift") + A(150, 40, 30, "🍃", "drift") + A(210, 90, 28, "🍃", "driftl", .8)));

/* 4. FASES DE LA LUNA (vista desde arriba: el sol ilumina desde la izquierda) */
const lunaMitad = (x, y, r = 12) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#3a3f66" stroke="#aab" stroke-width="1"/><path d="M0 ${-r} A${r} ${r} 0 0 0 0 ${r}Z" fill="#fff6c8"/></g>`;
const orbita = `<circle cx="170" cy="120" r="62" fill="none" stroke="#fff" stroke-opacity=".35" stroke-dasharray="4 6" stroke-width="2"/>`;
const tierraC = A(170, 120, 40, "🌍", "quieto");
const solIzq = `<g class="a-sol-i">${sol(28, 120, 18)}</g><g opacity=".5">${[-50, -25, 0, 25, 50].map(dy => `<line x1="60" y1="${120 + dy}" x2="104" y2="${120 + dy}" stroke="#ffe680" stroke-width="3" stroke-linecap="round" class="a-flujo" stroke-dasharray="6 8"/>`).join("")}</g>`;
const insetLuna = (e) => `<circle cx="254" cy="48" r="32" fill="#0b1030" stroke="#fff" stroke-width="3"/>` + A(254, 48, 40, e, "pulse");
ESC("fasesluna", fondo("espacio"),
  vv("0", A(150, 109, 130, "🌕", "pulse") + halo(150, 109, 100, "#fff6c8", .2)),
  vv("1", A(150, 109, 100, "🌕", "float") + A(40, 40, 40, "⭐", "blink") + A(260, 180, 30, "✨", "blink", .4)),
  vv("2-8", solIzq),
  vv("2", A(150, 109, 90, "🌕", "quieto") + `<path d="M150 64 A45 45 0 0 0 150 154Z" fill="#ffe680" opacity=".35"/>`),
  vv("3", lunaMitad(150, 109, 40) + A(40, 190, 26, "☀️", "quieto", 0, "opacity:0") + A(262, 170, 22, "🌑", "blink")),
  vv("4-8", orbita + tierraC),
  vv("4", `<g><g>${lunaMitad(0, 0, 12)}<animateMotion dur="8s" repeatCount="indefinite" path="M170 58 A62 62 0 0 1 170 182 A62 62 0 0 1 170 58"/></g></g>`),
  vv("5", `<g><g>${lunaMitad(0, 0, 12)}<animateMotion dur="8s" repeatCount="indefinite" path="M170 58 A62 62 0 0 1 170 182 A62 62 0 0 1 170 58"/></g></g>` + insetLuna("🌙")),
  vv("6", lunaMitad(232, 120, 13) + insetLuna("🌕") + flujo("M244 120 L194 120", "#fff", 3) + A(120, 190, 22, "👀", "pulse")),
  vv("7", lunaMitad(170, 58, 13) + insetLuna("🌓") + flujo("M170 70 L170 96", "#fff", 3)),
  vv("8", lunaMitad(108, 120, 13) + insetLuna("🌑") + flujo("M122 120 L146 120", "#fff", 3)));

/* 5. TRUENOS */
const nubeOscura = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${NUBE}" fill="#5d6478"/><path d="${NUBE}" fill="#8c93a8" transform="translate(4 -3) scale(.9)" opacity=".55"/></g>`;
ESC("truenos", `<defs><linearGradient id="f2tor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4263"/><stop offset="1" stop-color="#8a90ad"/></linearGradient></defs><rect width="300" height="218" fill="url(#f2tor)"/>` + `<path d="M0 182 Q80 166 160 180 T300 172 V218 H0Z" fill="#2c3a4f"/>`,
  vv("0-8", nubeOscura(30, 6, 3.6)),
  vv("0-1", cae([60, 110, 160, 210, 250, 90, 190], 98, "#9cc9ff", 3, 1) + AA([[80, 56, 22, "💧", "bounce", 0], [140, 66, 20, "🧊", "bounce", .3], [200, 54, 22, "💧", "bounce", .6], [110, 76, 18, "🧊", "bounce", .9], [170, 40, 20, "🧊", "bounce", .5]])),
  vv("2", `<g class="a-tiembla">${AA([[80, 56, 20, "💧", "quieto"], [200, 54, 20, "💧", "quieto"]])}</g>` + AA([[90, 40, 16, "🟡", "pulse"], [150, 44, 16, "🟡", "pulse", .3], [210, 42, 16, "🟡", "pulse", .6], [100, 90, 16, "🔵", "pulse", .2], [160, 92, 16, "🔵", "pulse", .5], [210, 88, 16, "🔵", "pulse", .8]]) + `<g class="a-blink">${rayoZigzag(138, 98, "#fff36b")}</g>`),
  vv("3-4", `<g class="a-chispa">${rayoZigzag(140, 70, "#fff36b")}</g>` + `<circle cx="140" cy="125" r="46" fill="url(#gSunGlow)" class="a-pulse tb"/>`),
  vv("3", A(60, 170, 34, "✨", "blink") + A(240, 170, 34, "✨", "blink", .5)),
  vv("4", A(210, 110, 36, "🔥", "pulse") + A(70, 110, 36, "🔥", "pulse", .4) + A(150, 160, 34, "🌡️", "pulse")),
  vv("5", `<g class="a-ola">${[1, 2, 3].map(i => `<circle cx="140" cy="130" r="${i * 22}" fill="none" stroke="#fff" stroke-width="4" opacity="${.9 - i * .22}"/>`).join("")}</g>` + A(140, 130, 44, "💥", "pulse") + A(240, 60, 30, "🔊", "pulse") + A(48, 60, 30, "🔊", "pulse", .5)),
  vv("6", `<line x1="20" y1="150" x2="280" y2="150" stroke="#fff" stroke-width="2" stroke-dasharray="4 6" opacity=".4"/>` + viaja("⚡", 30, "M20 120 L270 120", 1.2) + viaja("🔊", 30, "M20 170 L270 170", 7) + A(278, 120, 22, "🏁", "quieto") + A(278, 170, 22, "🏁", "quieto")),
  vv("7", A(150, 188, 40, "🏠", "quieto") + A(150, 150, 34, "🧒", "pulse") + `<g class="a-destello"><rect width="300" height="218" fill="#fff"/></g>` + A(236, 60, 20, "🔊", "blink", 1.4)),
  vv("8", `<g class="a-chispa" style="animation-duration:3s">${rayoZigzag(40, 100, "#fff36b")}</g>` + flujo("M60 168 L250 168", "#fff", 3) + viaja("🔊", 24, "M60 168 L250 168", 9) + A(252, 160, 40, "🏡", "quieto")),
  vv("9", `<rect width="300" height="218" fill="#3b4263" opacity=".7"/>` + A(150, 130, 100, "🏡", "quieto") + A(150, 150, 36, "😊", "bounce") + cae([30, 70, 230, 270, 110, 200], 20, "#9cc9ff", 3, 1) + A(250, 30, 30, "✅", "pulse")));

/* 6. ESTACIONES */
const orbitaSol = `<ellipse cx="150" cy="109" rx="120" ry="78" fill="none" stroke="#fff" stroke-opacity=".35" stroke-dasharray="4 6" stroke-width="2"/>`;
const tierraInc = (x, y, s) => `<g transform="translate(${x} ${y}) rotate(23)"><line x1="0" y1="${-s * .75}" x2="0" y2="${s * .75}" stroke="#ffe680" stroke-width="3"/><text text-anchor="middle" font-size="${s}" y="${s * .35}">🌍</text></g>`;
ESC("estaciones", fondo("espacio"),
  vv("0-1", sol(150, 109, 22) + orbitaSol),
  vv("0", A(30, 109, 26, "🌍", "quieto")),
  vv("1", `<g><text text-anchor="middle" font-size="24" y="8">🌍</text><animateMotion dur="9s" repeatCount="indefinite" path="M270 109 A120 78 0 0 1 30 109 A120 78 0 0 1 270 109"/></g>`),
  vv("2", tierraInc(150, 109, 96) + A(34, 40, 34, "🌀", "spin")),
  vv("3", sol(36, 109, 26) + tierraInc(190, 109, 80) + flujo("M70 100 L146 100", "#ffe680", 5) + flujo("M70 118 L146 118", "#ffe680", 5) + A(250, 52, 32, "🥵", "bounce") + A(250, 170, 30, "🏖️", "float")),
  vv("4", sol(36, 109, 16) + tierraInc(200, 109, 80) + flujo("M60 100 L150 100", "#9cc9ff", 2.5) + A(250, 52, 32, "🥶", "bounce") + A(250, 170, 30, "⛄", "float")),
  vv("5", `<rect x="14" y="14" width="272" height="190" rx="16" fill="#fff" opacity=".12"/>` + A(80, 96, 70, "🌸", "sway") + A(220, 96, 70, "🍂", "sway", .5) + A(80, 176, 26, "🌍", "quieto") + A(220, 176, 26, "🌍", "quieto")),
  vv("6", `<circle cx="150" cy="109" r="76" fill="#4aa3ff" opacity=".9"/><path d="M74 109 H226" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>` + A(150, 74, 36, "🏖️", "bounce") + A(150, 148, 36, "⛄", "bounce", .5) + sol(30, 109, 16) + A(266, 40, 24, "🧊", "float")),
  vv("7", FONDOS.dia + A(80, 170, 44, "🌷", "grow") + A(140, 170, 44, "🌼", "grow", .5) + A(200, 170, 44, "🌸", "grow", 1) + AA([[200, 30, 24, "🍂", "fall", 0], [230, 20, 24, "🍁", "fall", .8], [170, 20, 24, "🍂", "fall", 1.6], [260, 30, 22, "🍁", "fall", .4]])),
  vv("8", FONDOS.dia + sol(250, 38, 20) + AA([[60, 170, 50, "🌴", "sway", 0], [140, 170, 50, "🌴", "sway", .8], [220, 170, 50, "🌴", "sway", .4], [150, 60, 40, "🌞", "pulse"]])));

/* 7. NIEVE */
ESC("nieva", fondo("nieve"),
  vv("0-4", nubeOscura(30, 0, 3.6) + `<g opacity="0"></g>`),
  vv("0-1", A(150, 140, 60, "🥶", "bounce") + [40, 100, 160, 220, 270].map((x, i) => copoAnim(x, 40, 1.2, i, 4)).join("")),
  vv("2", [[80, 50], [130, 66], [180, 46], [230, 62], [105, 84], [200, 88]].map(([x, y], i) => `<g class="a-blink" style="animation-delay:${i * .3}s">${copo(x, y, .9, "#dff1ff")}</g>`).join("") + A(80, 130, 34, "💧", "float") + A(210, 130, 34, "💧", "float", .5) + `<path d="M140 130 h24" stroke="#fff" stroke-width="4"/><path d="M158 120 l10 10 l-10 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  vv("3", `<g class="a-une">${copo(110, 70, 1.4)}</g><g class="a-uner">${copo(190, 70, 1.4)}</g>` + copo(150, 130, 3.2) + A(150, 190, 30, "✨", "blink")),
  vv("4", `<rect x="40" y="20" width="220" height="170" rx="20" fill="#7aa0d8" opacity=".55"/><g class="a-spin tb" style="animation-duration:20s">${copo(150, 105, 6.5, "#fff")}</g>` + [1, 2, 3, 4, 5, 6].map(i => `<circle cx="${150 + 56 * Math.cos(i * 1.047)}" cy="${105 + 56 * Math.sin(i * 1.047)}" r="5" fill="#ffe680" class="a-pulse tb"/>`).join("")),
  vv("5-6", [30, 80, 130, 180, 230, 275].map((x, i) => copoAnim(x, 20 + (i % 2) * 20, 1.5, i * .8, 6)).join("") + A(262, 190, 28, "⛄", "bounce")),
  vv("6", A(150, 188, 24, "🧊", "pulse") + A(60, 188, 24, "🧊", "pulse", .5) + A(40, 90, 26, "🥶", "bounce") + A(150, 40, 20, "🌡️", "pulse")),
  vv("7", A(70, 100, 40, "🌤️", "pulse") + [60, 110, 160, 210, 250].map((x, i) => copoAnim(x, 20, 1.3, i * .7, 5)).join("") + A(150, 150, 40, "🌡️", "pulse") + cae([100, 140, 180, 220, 60], 150, "#4aa3ff", 3.4, 1)),
  vv("8", `<rect width="300" height="218" fill="#c9d9f0" opacity=".4"/>` + A(110, 100, 80, "❄️", "pulse") + A(210, 100, 70, "🧊", "pulse", .4) + `<g class="a-blink" opacity=".6">${[40, 90, 150, 200, 260].map((x, i) => `<circle cx="${x}" cy="${40 + (i % 3) * 40}" r="3" fill="#fff"/>`).join("")}</g>` + A(150, 190, 30, "🔍", "bounce")));
