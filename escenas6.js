// Lote 5: cuerpo, luz y sonido. Sin texto dentro de los dibujos.
// Emoji girado: AR(x, y, tamaño, emoji, grados)
const AR = (x, y, s, e, r = 0, a = "quieto", d = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${A(0, 0, s, e, a, d)}</g>`;
const manoGrande = (x, y, s = 90, e = "🖐️") => A(x, y, s, e, "float");

/* 1. HUESOS */
ESC("huesos", fondo("pastel"),
  vv("0-1", AR(150, 100, 70, "🦴", 90) + `<circle cx="150" cy="40" r="26" fill="#fff" stroke="#c9d2e0" stroke-width="4"/>` + AR(150, 70, 52, "🦴", 0) + AR(104, 90, 56, "🦴", 55) + AR(196, 90, 56, "🦴", -55) + AR(128, 160, 62, "🦴", 12) + AR(172, 160, 62, "🦴", -12) + A(250, 60, 30, "✨", "blink")),
  vv("2", A(150, 110, 130, "🍮", "tiembla") + A(236, 60, 34, "😵", "wig")),
  vv("3", `<circle cx="150" cy="110" r="52" fill="#fff" stroke="#c9d2e0" stroke-width="5"/>` + A(150, 110, 70, "🧠", "pulse") + `<path d="M64 150 Q150 230 236 150" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>` + A(52, 56, 30, "🛡️", "pulse") + A(250, 170, 40, "🫀", "latido") + [0, 1, 2].map(i => `<path d="M${214 + i * 6} ${150 + i * 6} q28 0 28 18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")),
  vv("4", `<g style="transform-box:view-box;transform-origin:150px 110px" class="a-sway2">${AR(110, 110, 80, "🦴", 90)}</g>` + AR(190, 110, 80, "🦴", 90) + `<circle cx="150" cy="110" r="14" fill="#ffb703" stroke="#fff" stroke-width="4" class="a-pulse"/>` + A(50, 40, 30, "🦵", "bounce") + A(250, 40, 30, "💪", "bounce", .3)),
  vv("5", A(150, 110, 120, "💪", "pulse") + flecha(60, 110, 100, 110, "#e5484d", 6) + flecha(240, 110, 200, 110, "#e5484d", 6) + A(60, 170, 40, "🦴", "float") + A(240, 170, 40, "🦴", "float", .4)),
  vv("6", `<g transform="translate(150 110) rotate(90)"><rect x="-90" y="-26" width="180" height="52" rx="26" fill="#fff" stroke="#c9d2e0" stroke-width="5"/><ellipse cx="0" cy="0" rx="46" ry="14" fill="#e5484d" class="a-pulse"/></g>` + sube([120, 150, 180], 150, "#e5484d", 5) + A(240, 50, 40, "🩸", "bounce")),
  vv("7", AA([[60, 80, 56, "🥛", "bounce", 0], [60, 150, 56, "🧀", "bounce", .4]]) + flecha(100, 110, 138, 110, "#ffb703", 6) + AR(200, 110, 80, "🦴", 90, "pulse") + A(250, 50, 30, "💪", "bounce")),
  vv("8", A(60, 150, 40, "👶", "grow") + A(150, 140, 70, "🧒", "grow", .4) + A(240, 130, 90, "🧑", "grow", .8) + AR(160, 50, 40, "🦴", 30, "pulse") + A(260, 40, 30, "🩹", "pulse") + A(40, 50, 26, "✨", "blink")));

/* 2. ARRUGAS */
const agua2 = `<defs><linearGradient id="f6ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ac7ff"/><stop offset="1" stop-color="#2f7bd6"/></linearGradient></defs>`;
const dedoLiso = (x, y, c = "#ffd9c0") => `<rect x="${x - 22}" y="${y}" width="44" height="120" rx="22" fill="${c}" stroke="#e5a58c" stroke-width="4"/>`;
ESC("arrugas", fondo("pastel"),
  vv("0-1", agua2 + `<rect y="130" width="300" height="88" fill="url(#f6ag)" opacity=".9"/>` + `<path class="a-olas" d="M-20 130 q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" stroke="#fff" stroke-width="3" fill="none"/>` + A(150, 100, 110, "🖐️", "float") + sube([60, 120, 190, 250], 200, "#fff", 4)),
  vv("2", A(110, 110, 100, "🧽", "pulse") + cae([80, 110, 140], 40, "#4aa3ff", 4, 1.4) + A(220, 60, 50, "💭", "float") + A(220, 150, 40, "❌", "pulse")),
  vv("3", dedoLiso(150, 70) + [0, 1, 2, 3].map(i => `<line class="a-cierra" x1="${134 + i * 11}" y1="${90 + i * 10}" x2="${142 + i * 11}" y2="${110 + i * 10}" stroke="#e5484d" stroke-width="4" stroke-linecap="round" style="animation-delay:${i * .15}s"/>`).join("") + A(236, 50, 56, "🧠", "pulse") + flujo("M214 70 C190 90 170 100 160 120", "#ffb703", 4) + viaja("⚡", 22, "M214 70 C190 90 170 100 160 120", 2)),
  vv("4", dedoLiso(150, 70, "#ffcfb0") + [0, 1, 2, 3, 4].map(i => `<path class="a-dibuja" d="M${132} ${96 + i * 18} q9 -8 18 0 t18 0" stroke="#d9906e" stroke-width="3.5" fill="none" stroke-linecap="round" style="animation-delay:${i * .3}s"/>`).join("") + A(240, 140, 40, "🔍", "bounce")),
  vv("5", A(110, 110, 110, "🛞", "spin") + [0, 1, 2, 3, 4].map(i => `<path class="a-dibuja" d="M${204} ${70 + i * 18} q9 -8 18 0 t18 0" stroke="#d9906e" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${i * .3}s"/>`).join("") + A(240, 170, 34, "💧", "float")),
  vv("6", A(100, 120, 90, "🧼", "float") + cae([70, 100, 130], 80, "#4aa3ff", 4, 1.6) + A(210, 110, 90, "✊", "pulse") + A(150, 40, 30, "👍", "bounce")),
  vv("7", A(90, 120, 100, "🖐️", "pulse") + A(210, 120, 90, "🦶", "pulse", .4) + A(150, 40, 30, "✨", "blink") + A(150, 190, 40, "✅", "pulse")),
  vv("8", A(80, 110, 90, "🖐️", "float") + flecha(120, 110, 180, 110, "#ffb703", 6) + A(220, 110, 90, "👋", "bounce") + A(250, 50, 34, "☀️", "spin") + A(40, 170, 34, "🧻", "bounce")));

/* 3. PELO Y UÑAS */
const piel6 = `<defs><linearGradient id="f6pi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9c0"/><stop offset="1" stop-color="#ffb5a0"/></linearGradient></defs><rect y="110" width="300" height="108" fill="url(#f6pi)"/><path d="M0 110 H300" stroke="#e5a58c" stroke-width="5"/>`;
ESC("pelo", fondo("pastel"),
  vv("0-1", A(90, 110, 100, "💇", "float") + A(210, 110, 90, "💅", "float", .4) + A(150, 40, 36, "🔬", "bounce")),
  vv("2-4", piel6),
  vv("2", `<ellipse cx="150" cy="170" rx="18" ry="22" fill="#ffd23f" stroke="#ff9f1c" stroke-width="3" class="a-pulse"/>` + [0, 1, 2, 3].map(i => `<circle class="a-pulse" cx="${128 + i * 15}" cy="${190 + (i % 2) * 8}" r="6" fill="#ff8f3d" style="animation-delay:${i * .2}s"/>`).join("") + A(236, 50, 36, "🔬", "bounce")),
  vv("3", `<g class="a-crece"><rect x="146" y="30" width="8" height="90" rx="4" fill="#6b4a2a"/></g><ellipse cx="150" cy="150" rx="16" ry="20" fill="#ffd23f" stroke="#ff9f1c" stroke-width="3" class="a-pulse"/>` + flecha(100, 150, 100, 110, "#ffb703", 5) + flecha(200, 150, 200, 110, "#ffb703", 5)),
  vv("4", `<rect x="146" y="30" width="8" height="90" rx="4" fill="#6b4a2a"/><ellipse cx="150" cy="150" rx="16" ry="20" fill="#ffd23f" stroke="#ff9f1c" stroke-width="3"/>` + A(200, 60, 50, "✂️", "sacude") + A(240, 150, 56, "😊", "bounce") + A(60, 60, 34, "💤", "float")),
  vv("5", `<g transform="translate(70 40)"><rect x="0" y="0" width="22" height="110" rx="8" fill="#eee" stroke="#aab" stroke-width="3"/><g class="a-crece" style="transform-origin:0 100%"><rect x="2" y="106" width="18" height="4" fill="#ff8fb1" stroke="none"/></g></g>` + `<rect x="64" y="36" width="34" height="14" rx="5" fill="#ff8fb1" class="a-pulse"/>` + `<rect x="190" y="40" width="22" height="130" rx="8" fill="#6b4a2a" opacity=".9"/><rect x="186" y="52" width="30" height="8" rx="3" fill="#ffd23f" class="a-pulse"/>` + A(80, 190, 28, "📏", "float") + A(200, 190, 28, "📏", "float", .4)),
  vv("6", A(110, 110, 110, "💅", "float") + A(210, 90, 44, "🪙", "bounce") + A(220, 150, 40, "🔘", "bounce", .4) + A(60, 50, 30, "🛡️", "pulse")),
  vv("7", A(110, 120, 110, "🧒", "float") + A(220, 50, 50, "☀️", "spin") + A(230, 140, 50, "❄️", "float") + A(150, 40, 34, "🧢", "bounce")),
  vv("8", `<g class="a-crece"><rect x="196" y="40" width="7" height="70" rx="3" fill="#6b4a2a"/></g>` + piel6.replace(/#ffd9c0/g, "#ffd9c0") + `<g class="a-fall"><rect x="94" y="40" width="7" height="60" rx="3" fill="#b8a38c"/></g>` + A(150, 190, 34, "🔁", "spin") + A(240, 50, 30, "👶", "float")));

/* 4. AGUA */
const vaso6 = (x, y, nivel) => `<g transform="translate(${x} ${y})"><path d="M-40 -80 L40 -80 L30 80 L-30 80Z" fill="#fff" fill-opacity=".6" stroke="#6b8fb5" stroke-width="5" stroke-linejoin="round"/><path d="M${-40 + (1 - nivel) * 18} ${80 - 160 * nivel} L${40 - (1 - nivel) * 18} ${80 - 160 * nivel} L30 80 L-30 80Z" fill="#46aef5" opacity=".9"/><path class="a-olas" d="M-60 ${80 - 160 * nivel} q10 -6 20 0 t20 0 t20 0 t20 0 t20 0" stroke="#fff" stroke-width="3" fill="none"/></g>`;
ESC("agua", fondo("pastel"),
  vv("0-1", vaso6(110, 112, .62) + A(220, 100, 100, "🧒", "float") + A(220, 40, 30, "💧", "bounce")),
  vv("2", `<path d="M60 110 C60 40 240 40 240 110 C240 180 60 180 60 110Z" stroke="#e5484d" stroke-width="8" fill="none" opacity=".35"/>` + viaja("💧", 22, "M60 110 C60 40 240 40 240 110 C240 180 60 180 60 110Z", 5) + viaja("🍎", 22, "M60 110 C60 40 240 40 240 110 C240 180 60 180 60 110Z", 5, 1.7) + viaja("🫧", 22, "M60 110 C60 40 240 40 240 110 C240 180 60 180 60 110Z", 5, 3.3) + A(150, 112, 60, "🧒", "float")),
  vv("3", A(110, 120, 100, "😅", "bounce") + [0, 1, 2].map(i => A(170 + i * 24, 60 + (i % 2) * 20, 28, "💦", "float", i * .3)).join("") + A(240, 140, 50, "🌡️", "pulse") + A(240, 60, 36, "❄️", "float", .5)),
  vv("4", A(80, 110, 70, "💧", "pulse") + [0, 1, 2].map(i => `<g class="a-flujo-x" style="animation-delay:-${i * .9}s"><circle cx="110" cy="${90 + i * 20}" r="8" fill="#9a9aa8"/></g>`).join("") + A(240, 110, 56, "🗑️", "bounce") + flecha(120, 160, 200, 160, "#ffb703", 5)),
  vv("5", A(150, 120, 90, "😓", "float") + A(70, 60, 40, "💦", "float") + A(240, 60, 40, "🌬️", "driftl") + cae([110, 150, 190], 170, "#4aa3ff", 5, 1.5) + A(236, 160, 36, "🚽", "float", .5)),
  vv("6", A(110, 110, 100, "🧠", "pulse") + A(220, 70, 50, "⚠️", "blink") + A(220, 150, 60, "🥵", "bounce") + A(60, 170, 30, "💧", "blink") + flujo("M150 110 L190 90", "#ffb703", 4)),
  vv("7", A(90, 120, 100, "😋", "float") + A(210, 120, 90, "🥤", "bounce") + A(250, 50, 30, "💧", "pulse") + A(150, 40, 30, "👍", "bounce")),
  vv("8", A(80, 120, 90, "🏃", "bounce") + A(180, 90, 60, "⚽", "bounce", .4) + A(250, 140, 60, "🥤", "bounce", .8) + A(250, 40, 44, "☀️", "spin") + A(150, 190, 30, "✅", "pulse")));

/* 5. SOMBRAS */
const rayosSol = (x, y, ang, n = 5) => Array.from({ length: n }, (_, i) => `<line class="a-flujo" x1="${x + i * 7}" y1="${y + i * 12}" x2="${x + i * 7 + Math.cos(ang) * 200}" y2="${y + i * 12 + Math.sin(ang) * 200}" stroke="#ffe680" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 10" opacity=".8"/>`).join("");
ESC("sombras", fondo("dia"),
  vv("0-1", A(50, 40, 50, "☀️", "spin") + rayosSol(70, 40, .55)),
  vv("2", A(50, 40, 50, "☀️", "spin") + `<line x1="70" y1="52" x2="150" y2="112" stroke="#ffe680" stroke-width="3" stroke-dasharray="10 10" class="a-flujo"/>` + A(160, 130, 80, "🧱", "quieto") + `<path d="M190 112 L260 132" stroke="#ffe680" stroke-width="3" stroke-dasharray="10 10" opacity=".25"/>` + A(236, 160, 34, "🚫", "pulse")),
  vv("3", A(50, 40, 50, "☀️", "spin") + `<ellipse cx="220" cy="190" rx="44" ry="10" fill="#1b2a1b" opacity=".45"/>` + A(160, 160, 90, "🧒", "float") + rayosSol(70, 40, .55, 3)),
  vv("4", A(30, 120, 50, "🌇", "float") + `<ellipse cx="220" cy="190" rx="80" ry="8" fill="#1b2a1b" opacity=".5"/>` + A(130, 160, 90, "🧒", "float")),
  vv("5", A(150, 36, 50, "☀️", "spin") + `<ellipse cx="150" cy="196" rx="22" ry="7" fill="#1b2a1b" opacity=".55"/>` + A(150, 160, 90, "🧒", "float")),
  vv("6", `<g class="a-drift">${`<ellipse cx="120" cy="196" rx="34" ry="8" fill="#1b2a1b" opacity=".5"/>` + A(100, 160, 90, "🏃", "quieto")}</g>` + A(250, 40, 50, "☀️", "spin")),
  vv("7", A(50, 40, 50, "☀️", "spin") + `<rect x="120" y="70" width="70" height="110" rx="8" fill="#bfe6ff" fill-opacity=".55" stroke="#7ac7ff" stroke-width="5"/>` + `<line x1="70" y1="52" x2="260" y2="180" stroke="#ffe680" stroke-width="3" stroke-dasharray="10 10" class="a-flujo"/>` + `<ellipse cx="230" cy="196" rx="30" ry="6" fill="#1b2a1b" opacity=".12"/>`),
  vv("8", `<rect width="300" height="218" fill="#2a2f4a"/><rect x="190" y="20" width="100" height="170" rx="6" fill="#f5e6c8"/>` + A(40, 110, 60, "🔦", "float") + `<path d="M64 100 L190 40 L190 180Z" fill="#fff6a8" opacity=".35"/>` + A(120, 110, 70, "🤚", "float") + `<g class="a-pop">${A(240, 100, 60, "🐰", "float")}</g><rect x="216" y="70" width="48" height="60" rx="14" fill="#2a2f4a" opacity=".0"/>`));

/* 6. ECO */
const montanas6 = `<path d="M180 190 L240 70 L300 190Z" fill="#8a8f9c" stroke="#5b6070" stroke-width="3" stroke-linejoin="round"/><path d="M226 98 L240 70 L254 98 Q240 106 226 98Z" fill="#fff"/>`;
const ondasSonido = (x, y, dir = 1, cls = "a-ola2") => [0, 1, 2].map(i => `<path class="${cls}" d="M${x} ${y - 26} q${14 * dir} 26 0 52" stroke="#ff8fb1" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${i * .5}s;transform-box:fill-box;transform-origin:${dir > 0 ? "left" : "right"} center"/>`).join("");
ESC("eco", fondo("dia"),
  vv("0-1", A(70, 130, 70, "🗣️", "float") + [0, 1, 2].map(i => `<path class="a-ola3" d="M${116 + i * 24} 104 q14 26 0 52" stroke="#ff8fb1" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${i * .3}s"/>`).join("")),
  vv("2", A(50, 140, 70, "📣", "float") + [0, 1, 2].map(i => `<path class="a-ola3" d="M${96 + i * 24} 110 q14 26 0 52" stroke="#ff8fb1" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${i * .3}s"/>`).join("")),
  vv("2-8", montanas6.replace("M180 190", "M180 190")),
  vv("3", A(50, 140, 70, "🧒", "float") + flecha(90, 130, 196, 110, "#ff8fb1", 6) + A(236, 50, 34, "💥", "pulse")),
  vv("4", A(50, 140, 70, "🧒", "float") + viaja("⚽", 28, "M90 140 L200 130 L90 140", 3) + A(236, 40, 30, "🧱", "quieto", 0, "opacity:0")),
  vv("5", A(50, 140, 70, "🧒", "float") + flecha(196, 130, 96, 142, "#ff8fb1", 6) + A(100, 100, 40, "👂", "pulse") + A(150, 60, 34, "🗣️", "bounce")),
  vv("6", A(50, 140, 70, "🧒", "float") + A(150, 60, 50, "⏱️", "spinr") + viaja("🔊", 26, "M90 140 L200 120 L90 140", 4)),
  vv("7", A(40, 140, 60, "🧒", "float") + `<path d="M70 150 L200 130" stroke="#ff8fb1" stroke-width="4" stroke-dasharray="8 8" class="a-flujo"/>` + A(40, 60, 40, "⏳", "spinr") + A(150, 190, 30, "↔️", "pulse")),
  vv("8", `<rect width="300" height="218" fill="#ffe9d6"/><rect y="164" width="300" height="54" fill="#d9a066"/>` + A(70, 150, 70, "🧒", "float") + `<rect x="130" y="40" width="14" height="130" fill="#b88a5a"/>` + flecha(100, 140, 124, 140, "#ff8fb1", 4) + flecha(124, 150, 100, 150, "#ff8fb1", 4) + A(230, 110, 44, "⚡", "pulse") + A(230, 170, 30, "✅", "pulse")));

/* 7. ESPEJO */
const marco = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#dff4ff" stroke="#b88a5a" stroke-width="8"/><path d="M${x + 14} ${y + 20} L${x + 40} ${y + 8} M${x + 20} ${y + 44} L${x + 60} ${y + 22}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`;
ESC("espejo", fondo("pastel"),
  vv("0-1", A(60, 110, 70, "☀️", "spin") + A(150, 120, 80, "🍎", "float") + flecha(86, 100, 120, 112, "#ffe680", 5) + flecha(184, 118, 232, 112, "#ffb703", 5) + A(256, 112, 40, "👁️", "pulse")),
  vv("2", `<rect x="130" y="40" width="40" height="140" rx="8" fill="#c9a47a" stroke="#8a6a4b" stroke-width="4"/>` + [0, 1, 2, 3, 4, 5].map(i => flecha(20, 80 + i * 14, 124, 100 + i * 8, "#ffe680", 3)).join("") + [[-50, -40], [-40, -10], [-30, 20], [-40, 50], [-50, 80]].map(([dx, dy], i) => flecha(172, 100 + i * 8, 172 + 90 + dx * .3, 100 + dy * 1.6, "#ffb703", 3)).join("")),
  vv("3", marco(180, 30, 100, 160) + A(70, 110, 80, "🔍", "bounce") + A(110, 170, 40, "✨", "blink")),
  vv("4", marco(210, 30, 70, 160) + [0, 1, 2].map(i => flecha(30, 60 + i * 30, 206, 80 + i * 30, "#ffe680", 4)).join("") + [0, 1, 2].map(i => flecha(206, 80 + i * 30, 110, 140 + i * 30 - 80, "#ffb703", 4)).join("") + A(70, 40, 40, "🔦", "bounce")),
  vv("5", marco(200, 30, 80, 160) + A(60, 150, 70, "🧒", "float") + `<path d="M84 140 L206 100 L110 128" stroke="#ffe680" stroke-width="4" fill="none" stroke-dasharray="8 8" class="a-flujo"/>` + A(100, 110, 36, "👁️", "pulse")),
  vv("6", marco(130, 30, 80, 160) + A(60, 150, 70, "🧒", "float") + `<g opacity=".55">${A(260, 150, 70, "🧒", "float")}</g>` + `<path d="M84 140 L130 110 L260 150" stroke="#ffe680" stroke-width="3" fill="none" stroke-dasharray="6 8" class="a-flujo" opacity=".6"/>` + A(150, 24, 30, "💭", "float")),
  vv("7", marco(140, 30, 20, 160) + A(70, 150, 80, "🧒", "bounce") + A(230, 150, 80, "🧒", "bounce") + A(70, 70, 40, "👋", "wig") + A(230, 70, 40, "👋", "wig")),
  vv("8", `<rect y="108" width="300" height="110" fill="#4aa3ff"/><rect width="300" height="108" fill="#cfeeff"/>` + A(60, 96, 70, "🌲", "quieto") + A(150, 92, 90, "⛰️", "quieto") + A(240, 96, 70, "🌲", "quieto") + `<g opacity=".5" transform="translate(0 216) scale(1 -1)">${A(60, 96, 70, "🌲", "quieto") + A(150, 92, 90, "⛰️", "quieto") + A(240, 96, 70, "🌲", "quieto")}</g>` + ondas(110, 2, 30, "#fff", 2) + A(150, 160, 30, "✨", "blink")));
