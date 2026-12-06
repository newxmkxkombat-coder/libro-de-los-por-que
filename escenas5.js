// Lote 4: el cuerpo. Sin texto dentro de los dibujos.
const estomago = (x, y, s = 1, c = "#ff9fb3") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -50 C14 -56 24 -34 30 -18 C48 -6 56 20 36 38 C16 56 -20 54 -36 30 C-48 10 -34 -10 -20 -16 C-16 -28 -22 -40 -14 -50Z" fill="${c}" stroke="#d6577a" stroke-width="3.5" stroke-linejoin="round"/><path d="M-20 -18 C-8 -4 6 -2 20 -10" stroke="#d6577a" stroke-width="2.5" fill="none" opacity=".5"/></g>`;
const bateria = (x, y, nivel) => `<g transform="translate(${x} ${y})"><rect x="-34" y="-16" width="64" height="32" rx="7" fill="#fff" stroke="#3a3f55" stroke-width="3.5"/><rect x="30" y="-7" width="6" height="14" rx="2" fill="#3a3f55"/><rect class="a-bat" x="-30" y="-12" width="56" height="24" rx="4" fill="#4ecb71" style="--n:${nivel}"/></g>`;
const pelo = (x, y, n, c = "#8a5a3a") => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 9} ${y} q3 -10 0 -18" stroke="${c}" stroke-width="2.5" fill="none" stroke-linecap="round" class="a-sway"/>`).join("");
const dienteLeche = (x, y, s = 1, c = "#fff") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -10 Q-9 -20 0 -20 Q9 -20 8 -10 Q8 4 4 16 Q0 20 -4 16 Q-8 4 -8 -10Z" fill="${c}" stroke="#c9d2e0" stroke-width="2" stroke-linejoin="round"/></g>`;

/* 1. HAMBRE */
ESC("hambre", fondo("casa"),
  vv("0-1", A(110, 130, 80, "🏃", "bounce") + [0, 1, 2].map(i => A(190 + i * 24, 80 + (i % 2) * 20, 30, "⚡", "pulse", i * .3)).join("") + A(240, 150, 40, "⚽", "bounce", .4)),
  vv("2", AA([[70, 120, 60, "🍎", "bounce", 0], [150, 130, 60, "🥦", "bounce", .3], [230, 120, 60, "🍞", "bounce", .6], [110, 80, 40, "🥛", "float", .2]]) + flecha(150, 170, 150, 200, "#ffb703", 6)),
  vv("3", `<rect x="40" y="14" width="220" height="190" rx="24" fill="#fff" opacity=".75"/>` + estomago(150, 118, 1.5) + viaja("🍔", 28, "M150 30 L150 100", 3) + viaja("🍎", 26, "M110 30 L140 108", 3, 1) + [0, 1, 2, 3].map(i => `<circle class="a-subeb" cx="${150 + (i - 1.5) * 16}" cy="140" r="5" fill="${["#ffd23f", "#4ecb71", "#4aa3ff", "#ff8fb1"][i]}" style="animation-delay:-${i * .7}s"/>`).join("")),
  vv("4", `<path id="vaso" d="M60 110 C60 40 240 40 240 110 C240 180 60 180 60 110Z" stroke="#e5484d" stroke-width="10" fill="none" opacity=".35"/><path class="a-flujo" d="M60 110 C60 40 240 40 240 110 C240 180 60 180 60 110Z" stroke="#e5484d" stroke-width="6" fill="none" stroke-dasharray="3 14"/>` + A(150, 112, 66, "🧒", "bounce") + A(150, 40, 30, "❤️", "latido") + A(60, 110, 24, "⚡", "pulse") + A(240, 110, 24, "⚡", "pulse", .4)),
  vv("5", A(80, 120, 70, "🏃", "bounce") + bateria(210, 110, .2) + A(210, 60, 26, "⚡", "pulse")),
  vv("6", estomago(90, 130, 1) + A(90, 190, 24, "💬", "pulse") + flujo("M120 110 C170 60 200 60 220 70", "#ffb703", 4) + viaja("⚡", 22, "M120 110 C170 60 200 60 220 70", 2.4) + A(240, 70, 54, "🧠", "pulse")),
  vv("7", A(110, 110, 90, "🧠", "pulse") + A(210, 70, 56, "😋", "bounce") + `<ellipse cx="226" cy="150" rx="40" ry="24" fill="#fff" stroke="#cfc3ff" stroke-width="3"/>` + A(226, 152, 32, "🍕", "float")),
  vv("8", A(150, 120, 100, "🥗", "float") + A(60, 70, 50, "🍌", "bounce") + A(240, 70, 50, "🥛", "bounce", .4) + A(150, 40, 40, "😊", "pulse") + A(250, 170, 34, "✅", "pulse")));

/* 2. HIPO */
const pecho = `<path d="M60 20 Q150 -10 240 20 L250 160 Q150 190 50 160Z" fill="#ffd9c9" stroke="#e5a58c" stroke-width="3" opacity=".7"/>`;
const diafra = (cls = "") => `<g class="${cls}"><path d="M56 150 Q150 90 244 150 Q150 130 56 150Z" fill="#e2566b" stroke="#a32f45" stroke-width="3" stroke-linejoin="round"/></g>`;
ESC("hipo", fondo("cuerpo") + pecho,
  vv("0-1", A(150, 70, 100, "🫁", "float") + diafra("") + `<circle cx="150" cy="140" r="20" fill="none" stroke="#ffe680" stroke-width="4" class="a-pulse"/>`),
  vv("2", A(150, 66, 90, "🫁", "pulse") + diafra("a-diaf") + flecha(30, 130, 30, 90, "#4aa3ff", 5) + flecha(270, 90, 270, 130, "#4aa3ff", 5)),
  vv("3", A(150, 66, 90, "🫁", "quieto") + diafra("a-sacude") + A(150, 170, 40, "⚡", "pulse") + A(40, 50, 34, "😳", "bounce")),
  vv("4", `<rect x="136" y="10" width="28" height="108" rx="12" fill="#fff" stroke="#e5a58c" stroke-width="3"/><g class="a-cierra"><rect x="136" y="66" width="14" height="8" rx="3" fill="#e2566b"/><rect x="150" y="66" width="14" height="8" rx="3" fill="#e2566b"/></g>` + flecha(150, 14, 150, 62, "#4aa3ff", 6) + A(220, 80, 40, "😮", "bounce")),
  vv("5", A(150, 100, 100, "😲", "bounce") + A(240, 60, 44, "🔊", "pulse") + A(60, 60, 44, "🔊", "pulse", .3) + A(230, 150, 30, "⚡", "pulse")),
  vv("6", A(70, 110, 60, "🍔", "bounce") + A(150, 110, 60, "😂", "bounce", .3) + A(230, 110, 60, "🥤", "bounce", .6)),
  vv("7", A(110, 110, 80, "⏱️", "spinr") + A(210, 110, 80, "😌", "float")),
  vv("8", A(90, 110, 80, "😌", "float") + [0, 1, 2].map(i => `<path class="a-ola3" d="M140 ${90 + i * 14} q8 -8 16 0 t16 0" stroke="#7ac7ff" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${i * .3}s"/>`).join("") + A(230, 110, 70, "🥛", "bounce")));

/* 3. LLORAR */
const ojoGrande = `<g><ellipse cx="150" cy="120" rx="90" ry="50" fill="#fff" stroke="#3a3f55" stroke-width="5"/><circle cx="150" cy="120" r="34" fill="#4a90e2"/><circle cx="150" cy="120" r="16" fill="#0b1f4a"/><circle cx="160" cy="110" r="7" fill="#fff"/></g>`;
ESC("llorar", fondo("pastel"),
  vv("0-1", ojoGrande + `<path d="M180 40 C210 20 250 40 240 70 C220 80 190 76 180 40Z" fill="#c9a0ff" stroke="#8a5ad6" stroke-width="3" class="a-pulse"/>` + viaja("💧", 22, "M214 58 C190 80 170 90 160 118", 3) + viaja("💧", 18, "M220 62 C196 84 176 96 166 124", 3, 1.2)),
  vv("2", ojoGrande + `<path class="a-parpadeo" d="M60 120 Q150 40 240 120 Q150 70 60 120Z" fill="#ffd9c9" stroke="#e5a58c" stroke-width="3"/>` + A(236, 50, 30, "✨", "blink") + A(70, 180, 26, "✨", "blink", .6)),
  vv("3", A(90, 120, 90, "🧅", "wig") + A(200, 110, 80, "😭", "bounce") + [0, 1, 2, 3].map(i => `<ellipse class="a-caeb" cx="${176 + i * 12}" cy="136" rx="3" ry="6" fill="#4aa3ff" style="animation-delay:-${i * .3}s"/>`).join("") + A(250, 50, 30, "🌫️", "drift")),
  vv("4", A(70, 90, 70, "😢", "bounce") + A(150, 70, 70, "😠", "bounce", .3) + A(230, 90, 70, "😂", "bounce", .6) + A(150, 170, 46, "💗", "latido")),
  vv("5", A(100, 110, 90, "😌", "float") + A(210, 70, 56, "☀️", "spin") + A(220, 150, 40, "☁️", "drift") + `<path d="M50 180 q10 -10 20 0" stroke="#7ac7ff" stroke-width="4" fill="none" opacity=".5"/>`),
  vv("6", A(80, 120, 80, "😢", "float") + A(200, 120, 90, "🤗", "bounce") + flecha(170, 120, 130, 120, "#ff8fb1", 5) + A(150, 50, 34, "💗", "pulse")),
  vv("7", A(110, 90, 80, "💧", "float") + A(110, 160, 40, "🧂", "pop") + flecha(160, 100, 190, 110, "#fff", 4) + A(230, 120, 70, "😋", "bounce")),
  vv("8", A(150, 110, 100, "🧒", "float") + A(80, 60, 34, "💙", "pulse") + A(230, 60, 34, "✨", "blink") + A(240, 170, 36, "✅", "pulse")));

/* 4. BOSTEZO */
ESC("bostezo", fondo("casa"),
  vv("0-1", A(150, 120, 120, "🥱", "pulse") + flujo("M20 120 L90 120", "#bfe3ff", 5) + flujo("M280 120 L210 120", "#bfe3ff", 5)),
  vv("2", A(110, 130, 80, "😴", "float") + A(220, 60, 50, "🌙", "float") + A(240, 140, 40, "💤", "rise")),
  vv("3", A(110, 130, 80, "😑", "float") + A(220, 90, 70, "⏰", "wig")),
  vv("4", A(80, 120, 76, "🧑‍🔬", "bounce") + A(180, 70, 44, "❓", "pulse") + A(230, 120, 44, "❓", "pulse", .4) + A(190, 170, 44, "❓", "pulse", .8)),
  vv("5", A(150, 110, 110, "🧠", "pulse") + [0, 1, 2, 3].map(i => A(70 + i * 54, 40 + (i % 2) * 150, 30, "⚡", "blink", i * .3)).join("") + A(240, 170, 40, "😃", "bounce")),
  vv("6", A(130, 110, 100, "🧠", "pulse") + A(220, 70, 40, "❄️", "float") + A(240, 130, 36, "❄️", "float", .5) + flujo("M280 60 L200 100", "#bfe3ff", 4) + A(60, 60, 44, "🥱", "float")),
  vv("7", A(60, 130, 70, "🥱", "pop", 0) + A(150, 130, 70, "🥱", "pop", 1) + A(240, 130, 70, "🥱", "pop", 2) + flecha(94, 130, 120, 130, "#ffb703", 5) + flecha(184, 130, 210, 130, "#ffb703", 5)),
  vv("8", A(60, 120, 70, "🐶", "float") + A(150, 120, 70, "🐱", "float", .4) + A(240, 120, 70, "🦁", "float", .8) + A(60, 50, 30, "💤", "rise") + A(150, 50, 30, "💤", "rise", .5) + A(240, 50, 30, "💤", "rise", 1)));

/* 5. DIENTES */
const encia = (y = 110, w = 220, x = 40) => `<rect x="${x}" y="${y}" width="${w}" height="50" rx="22" fill="#ff8fa3" stroke="#d6577a" stroke-width="3.5"/>`;
const hilera = (n, x0, sep, y, s = 1) => Array.from({ length: n }, (_, i) => dienteLeche(x0 + i * sep, y, s)).join("");
ESC("dientes", fondo("pastel"),
  vv("0-1", A(150, 50, 64, "👶", "float") + encia(100, 180, 60) + hilera(6, 82, 27, 96, 1.1)),
  vv("2", encia(100, 140, 80) + hilera(5, 100, 25, 96, 1.1) + A(150, 40, 40, "🦷", "pulse")),
  vv("3", `<g class="a-ancha">${encia(100, 240, 30)}</g>` + hilera(6, 80, 28, 96, 1) + flecha(30, 140, 6, 140, "#ffb703", 4) + flecha(270, 140, 294, 140, "#ffb703", 4) + A(150, 50, 40, "↔️", "pulse")),
  vv("4-5", encia(92, 220, 40) + hilera(6, 74, 30, 90, 1.2)),
  vv("4", `<g opacity=".95">${[0, 1, 2, 3, 4, 5].map(i => dienteLeche(74 + i * 30, 164, 1.4, "#fff9dc")).join("")}</g>` + A(150, 196, 22, "✨", "blink")),
  vv("5", `<g class="a-empuja">${[0, 1, 2, 3, 4, 5].map(i => dienteLeche(74 + i * 30, 164, 1.4, "#fff9dc")).join("")}</g>` + flecha(150, 200, 150, 150, "#ffb703", 6) + `<path class="a-blink" d="M104 98 l-6 34 M134 98 l-6 34" stroke="#c9a47a" stroke-width="3"/>`),
  vv("6", encia(100, 220, 40) + hilera(2, 74, 30, 96, 1.2) + `<g class="a-wig">${dienteLeche(134, 94, 1.5)}</g>` + hilera(3, 164, 30, 96, 1.2) + A(220, 50, 44, "☝️", "bounce")),
  vv("7", encia(100, 220, 40) + hilera(2, 74, 30, 96, 1.2) + `<g class="a-pop">${dienteLeche(134, 86, 2.2, "#fffbe6")}</g>` + hilera(3, 188, 30, 96, 1.2) + A(150, 36, 30, "✨", "blink") + A(240, 40, 36, "😁", "bounce")),
  vv("8", encia(120, 240, 30) + hilera(7, 62, 30, 116, 1.3) + `<g class="a-cepilla">${A(150, 96, 54, "🪥", "quieto")}</g>` + sube([80, 140, 200], 100, "#fff", 5) + A(40, 40, 30, "☀️", "pulse") + A(260, 40, 30, "🌙", "pulse", .5)));

/* 6. CORAZÓN */
ESC("corazon", fondo("cuerpo"),
  vv("0-1", A(90, 110, 90, "✊", "float") + A(210, 110, 90, "🫀", "latido")),
  vv("2", A(150, 110, 100, "🫀", "latido") + flecha(150, 70, 150, 18, "#e5484d", 8) + flecha(120, 100, 56, 70, "#e5484d", 6) + flecha(180, 100, 244, 70, "#e5484d", 6) + A(60, 170, 40, "🩸", "bounce") + A(240, 170, 40, "🩸", "bounce", .4)),
  vv("3", `<g class="a-latido">${A(150, 110, 100, "🫀", "quieto")}</g>` + flecha(90, 40, 120, 80, "#4aa3ff", 6) + flecha(210, 80, 240, 40, "#e5484d", 6) + A(150, 190, 30, "↔️", "pulse")),
  vv("4", A(150, 110, 90, "🫀", "latido") + [1, 2, 3].map(i => `<circle class="a-ola2" cx="150" cy="110" r="${30 + i * 14}" fill="none" stroke="#e5484d" stroke-width="3" style="animation-delay:${i * .3}s"/>`).join("") + A(250, 170, 40, "💓", "latido")),
  vv("5", `<path d="M60 110 C60 40 240 40 240 110 C240 180 60 180 60 110Z" stroke="#e5484d" stroke-width="8" fill="none" opacity=".35"/>` + viaja("🔴", 16, "M60 110 C60 40 240 40 240 110 C240 180 60 180 60 110Z", 5) + viaja("🍎", 22, "M60 110 C60 40 240 40 240 110 C240 180 60 180 60 110Z", 5, 1.7) + viaja("🫧", 22, "M60 110 C60 40 240 40 240 110 C240 180 60 180 60 110Z", 5, 3.3) + A(150, 112, 60, "🧒", "float") + A(150, 36, 28, "🫀", "latido")),
  vv("6", A(70, 120, 80, "🏃", "bounce") + `<g class="a-latido-r">${A(200, 110, 90, "🫀", "quieto")}</g>` + A(250, 50, 30, "💦", "float")),
  vv("7", A(70, 120, 80, "😴", "float") + `<g class="a-latido-s">${A(200, 110, 90, "🫀", "quieto")}</g>` + A(40, 50, 30, "💤", "rise")),
  vv("8", A(70, 70, 60, "👶", "float") + A(150, 120, 80, "🫀", "latido") + A(230, 70, 56, "🧓", "float", .4) + A(150, 190, 40, "♾️", "pulse") + A(40, 170, 36, "🕰️", "spinr", 0)));

/* 7. ESTORNUDO */
ESC("estornudo", fondo("pastel"),
  vv("0-1", A(150, 110, 120, "👃", "float") + A(80, 50, 30, "✨", "blink") + A(230, 60, 30, "✨", "blink", .5) + A(220, 170, 34, "🧼", "bounce")),
  vv("2", `<rect x="60" y="60" width="180" height="90" rx="30" fill="#ffc7b0" stroke="#e5a58c" stroke-width="4"/>` + pelo(80, 100, 9) + `<ellipse cx="190" cy="120" rx="22" ry="12" fill="#9be36a" opacity=".85" class="a-pulse"/>` + [100, 140, 170, 208].map((x, i) => `<circle cx="${x}" cy="${86 + (i % 2) * 6}" r="4" fill="#8a8f98"/>`).join("") + A(150, 40, 30, "🦠", "pulse")),
  vv("3", A(215, 120, 80, "👃", "float") + viaja("🌼", 26, "M20 60 L190 118", 2.6) + viaja("🌶️", 26, "M20 160 L190 126", 2.6, .9) + viaja("🌫️", 30, "M20 110 L190 122", 2.6, 1.7)),
  vv("4", A(70, 130, 70, "👃", "float") + flujo("M96 120 C130 80 160 140 200 70", "#ffb703", 5) + viaja("⚡", 24, "M96 120 C130 80 160 140 200 70", 2) + A(232, 60, 70, "🧠", "pulse")),
  vv("5", A(60, 110, 70, "🧠", "pulse") + A(130, 110, 56, "😮", "pop", 0) + A(190, 110, 56, "😖", "pop", 1) + A(250, 110, 56, "🤧", "pop", 2) + flecha(88, 110, 106, 110, "#ffb703", 4) + flecha(158, 110, 172, 110, "#ffb703", 4) + flecha(216, 110, 230, 110, "#ffb703", 4)),
  vv("6", A(90, 110, 110, "🤧", "bounce") + [0, 1, 2].map(i => flecha(150, 110 + (i - 1) * 24, 280, 100 + (i - 1) * 40, "#9cc9ff", 6)).join("") + A(250, 50, 36, "💨", "driftl") + A(250, 170, 36, "🚀", "pulse")),
  vv("7", A(100, 110, 100, "🤧", "float") + A(160, 120, 80, "💪", "bounce") + A(240, 60, 34, "🦠", "pulse") + A(240, 160, 40, "🚫", "pulse") + A(40, 170, 30, "✅", "pulse")),
  vv("8", A(100, 110, 100, "😌", "float") + A(200, 100, 90, "👃", "float", .4) + A(250, 50, 30, "✨", "blink") + A(150, 40, 30, "✨", "blink", .6)));
