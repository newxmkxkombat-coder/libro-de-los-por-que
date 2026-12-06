// Escenas ilustradas en SVG (300x218). Ciclo común de 18 s dividido en 3 pasos de 6 s.
// Las leyendas de cada paso viven en preguntas.js (campo "pasos") y se muestran en HTML bajo la escena.
const ANIMACIONES = {};

const DEFS = `<defs>
  <linearGradient id="gSkyWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#fff8e1"/></linearGradient>
  <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc3ff"/><stop offset="1" stop-color="#e3f6ff"/></linearGradient>
  <linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1030"/><stop offset="1" stop-color="#2b3a85"/></linearGradient>
  <radialGradient id="gSun" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff7b0"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#ffb300"/></radialGradient>
  <radialGradient id="gSunGlow"><stop offset="0" stop-color="#ffe680" stop-opacity=".7"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>
  <linearGradient id="gGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd870"/><stop offset="1" stop-color="#4f9e4a"/></linearGradient>
  <linearGradient id="gHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc96a"/><stop offset="1" stop-color="#3f8a46"/></linearGradient>
  <linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46aef5"/><stop offset="1" stop-color="#1b66bd"/></linearGradient>
  <linearGradient id="gRock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9a898"/><stop offset="1" stop-color="#7d6e62"/></linearGradient>
  <radialGradient id="gBubble" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#bcd9ff"/><stop offset="1" stop-color="#2f7bff"/></radialGradient>
  <radialGradient id="gGota" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d4eeff"/><stop offset="1" stop-color="#4aa3ff"/></radialGradient>
  <radialGradient id="gPiel" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#ffe3cf"/><stop offset="1" stop-color="#ffc09f"/></radialGradient>
  <radialGradient id="gUtero" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff1f3"/><stop offset="1" stop-color="#ffc2cd"/></radialGradient>
  <radialGradient id="gTierra" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#7cc4ff"/><stop offset="1" stop-color="#1f5fb8"/></radialGradient>
  <linearGradient id="gNoche" x1="0" y1="0" x2="1" y2="0"><stop offset=".42" stop-color="#050a1f" stop-opacity="0"/><stop offset=".62" stop-color="#050a1f" stop-opacity=".78"/></linearGradient>
  <radialGradient id="gOrbMama"><stop offset="0" stop-color="#ffd1e0"/><stop offset="1" stop-color="#ff7fa6"/></radialGradient>
  <radialGradient id="gOrbPapa"><stop offset="0" stop-color="#d6ebff"/><stop offset="1" stop-color="#5aa6ff"/></radialGradient>
  <radialGradient id="gOrbUnion"><stop offset="0" stop-color="#f0d8ff"/><stop offset="1" stop-color="#a96ee0"/></radialGradient>
  <linearGradient id="gCloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dbe7f7"/></linearGradient>
  <linearGradient id="gSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e5b5"/><stop offset="1" stop-color="#e3bf78"/></linearGradient>
  <pattern id="pGrass" width="16" height="12" patternUnits="userSpaceOnUse"><path d="M2 12 q1 -7 4 -9 M8 12 q0 -6 -2 -8 M12 12 q1 -5 3 -7" stroke="#2f7a3a" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".45"/></pattern>
  <filter id="fGrano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="1" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .2  0 0 0 .55 -.12"/></filter>
</defs>`;

const svg = inner => `<svg viewBox="0 0 300 218" xmlns="http://www.w3.org/2000/svg">${DEFS}${inner}<rect width="300" height="218" filter="url(#fGrano)" opacity=".5" style="pointer-events:none"/></svg>`;
const emoji = (x, y, size, e, cls = "", extra = "") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" class="${cls}" ${extra}>${e}</text>`;
const estrellas = pts => `<g fill="#fff">${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.4 + (i % 3) * .5}" class="titila" style="animation-delay:${(i % 5) * .5}s"/>`).join("")}</g>`;
const NUBE = "M10 30 C-4 30 -4 12 10 11 C12 -3 32 -5 37 8 C46 0 64 6 59 21 C71 22 70 38 55 38 H12 C6 38 4 32 10 30Z";
const nube = (x, y, s, op = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="${NUBE}" fill="url(#gCloud)"/></g>`;

const sol = (cx, cy, r, cara = true) => `
  <g class="brilla tb"><circle cx="${cx}" cy="${cy}" r="${r * 2}" fill="url(#gSunGlow)"/></g>
  <g class="girar-rapido" style="transform-origin:${cx}px ${cy}px;transform-box:view-box">${[...Array(10)].map((_, i) => `<ellipse cx="${cx}" cy="${cy - r - 8}" rx="3.4" ry="8" fill="#ffb703" transform="rotate(${i * 36} ${cx} ${cy})"/>`).join("")}</g>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#gSun)" stroke="#f59e0b" stroke-width="2"/>
  ${cara ? `<circle cx="${cx - r * .36}" cy="${cy - r * .1}" r="${r * .1}" fill="#7a4a00"/><circle cx="${cx + r * .36}" cy="${cy - r * .1}" r="${r * .1}" fill="#7a4a00"/>
  <path d="M${cx - r * .4} ${cy + r * .22} q${r * .4} ${r * .42} ${r * .8} 0" stroke="#7a4a00" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <circle cx="${cx - r * .55}" cy="${cy + r * .15}" r="${r * .14}" fill="#ff8a65" opacity=".5"/><circle cx="${cx + r * .55}" cy="${cy + r * .15}" r="${r * .14}" fill="#ff8a65" opacity=".5"/>` : ""}`;

const arbol = (x, y, s = 1, c = "#4fae57") => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-4" y="-24" width="8" height="26" rx="3" fill="#8a5a3a"/>
  <circle cx="-13" cy="-26" r="13" fill="${c}"/><circle cx="13" cy="-26" r="13" fill="${c}"/><circle cx="0" cy="-38" r="17" fill="${c}"/>
  <circle cx="-6" cy="-43" r="6" fill="#fff" opacity=".2"/><circle cx="12" cy="-30" r="4" fill="#000" opacity=".08"/></g>`;
const campo = () => `<path d="M0 168 Q70 138 140 160 T300 146 V218 H0Z" fill="url(#gHill)"/>
  <path d="M0 188 Q80 166 170 184 T300 176 V218 H0Z" fill="url(#gGrass)"/><path d="M0 188 Q80 166 170 184 T300 176 V218 H0Z" fill="url(#pGrass)"/>`;
const flor = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M0 0 V10" stroke="#2f7a3a" stroke-width="2"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-4" r="2.6" fill="${c}" transform="rotate(${a} 0 0) translate(0 -3)"/>`).join("")}<circle cx="0" cy="0" r="2" fill="#ffd23f"/></g>`;
const gota = (x, y, s, cls = "", style = "") => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}" style="${style}"><path d="M0 -9 C5 -2 8 2 8 6 a8 8 0 0 1 -16 0 C-8 2 -5 -2 0 -9Z" fill="url(#gGota)" stroke="#3b8fe0" stroke-width="1.2"/><ellipse cx="-3" cy="5" rx="1.8" ry="3" fill="#fff" opacity=".75"/></g></g>`;

const bebe = (x, y, s = 1) => {
  const piel = 'fill="url(#gPiel)" stroke="#e59a7a" stroke-width="2"';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-17" cy="48" rx="14" ry="20" ${piel}/><ellipse cx="17" cy="48" rx="14" ry="20" ${piel}/>
    <ellipse cx="-39" cy="-2" rx="10" ry="22" transform="rotate(18 -39 -2)" ${piel}/><ellipse cx="39" cy="-2" rx="10" ry="22" transform="rotate(-18 39 -2)" ${piel}/>
    <ellipse cx="0" cy="0" rx="36" ry="44" ${piel}/>
    <path d="M-30 20 Q0 52 30 20 Q36 38 22 52 Q0 60 -22 52 Q-36 38 -30 20Z" fill="#fff" stroke="#cfd8e8" stroke-width="2"/>
    <circle cx="-30" cy="-58" r="6" ${piel}/><circle cx="30" cy="-58" r="6" ${piel}/>
    <circle cx="0" cy="-58" r="30" ${piel}/>
    <path d="M-7 -87 q7 -10 14 0" stroke="#8a5a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="-10" cy="-60" r="3.4" fill="#3b2a20"/><circle cx="10" cy="-60" r="3.4" fill="#3b2a20"/><circle cx="-9" cy="-61" r="1.1" fill="#fff"/><circle cx="11" cy="-61" r="1.1" fill="#fff"/>
    <circle cx="-19" cy="-49" r="5" fill="#ff8a8a" opacity=".45"/><circle cx="19" cy="-49" r="5" fill="#ff8a8a" opacity=".45"/>
    <path d="M-8 -48 q8 8 16 0" stroke="#b5503a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="0" cy="8" r="3.4" fill="#d98466"/><circle cx="-1" cy="7" r="1.1" fill="#ffd3c0"/>
  </g>`;
};

/* 1. CIELO AZUL ---------------------------------------------------------- */
ANIMACIONES.cielo = () => {
  const colores = ["#ff4d4d", "#ff9f1c", "#ffe14d", "#4ecb71", "#2f7bff", "#6a4bd6", "#a14bd6"];
  const arco = colores.map((c, i) => {
    const a = (4 + i * 9) * Math.PI / 180;
    return `<line class="abanico" x1="150" y1="98" x2="${150 + 135 * Math.cos(a)}" y2="${98 + 135 * Math.sin(a)}" stroke="${c}" stroke-width="${i === 4 ? 8 : 6}" stroke-linecap="round" opacity=".92" style="animation-delay:${i * .25}s"/>`;
  }).join("");
  let burbujas = "";
  for (let i = 0; i < 22; i++) {
    const x = 18 + (i * 61) % 265, y = 14 + (i * 43) % 150, r = 5 + i % 4;
    burbujas += `<g transform="translate(${x} ${y})"><g class="rebota" style="animation-duration:${2 + (i % 5) * .5}s;animation-delay:-${(i % 7) * .5}s"><circle r="${r}" fill="url(#gBubble)" opacity=".9"/><circle cx="${-r * .3}" cy="${-r * .35}" r="${r * .28}" fill="#fff" opacity=".8"/></g></g>`;
  }
  let moleculas = "";
  for (let i = 0; i < 16; i++) moleculas += `<circle class="titila" cx="${22 + (i * 83) % 262}" cy="${20 + (i * 57) % 150}" r="2.6" fill="#fff" stroke="#9db6d6" stroke-width="1" opacity=".85" style="animation-delay:${(i % 6) * .3}s"/>`;
  return svg(`
    <rect width="300" height="218" fill="url(#gSkyWarm)"/>
    <rect class="cielo-azul" width="300" height="218" fill="url(#gSky)"/>
    ${sol(46, 48, 22)}
    <g class="deriva">${nube(200, 22, .9, .95)}</g>
    ${campo()}${arbol(262, 190, .75)}${flor(40, 200, "#ff8fb1")}${flor(70, 205, "#fff")}${flor(120, 198, "#ffd23f")}
    <g class="ph1"><line x1="74" y1="62" x2="132" y2="94" stroke="#fff3b0" stroke-width="16" stroke-linecap="round" opacity=".5"/><line class="rayo" x1="74" y1="62" x2="132" y2="94" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>
    <g class="ph12"><polygon points="124,122 150,72 176,122" fill="#e6f4ff" fill-opacity=".7" stroke="#9cc4f0" stroke-width="4" stroke-linejoin="round"/><path d="M137 110 L150 86" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>
    <g class="ph2">${arco}</g>
    <g class="ph2"><rect x="164" y="8" width="128" height="58" rx="10" fill="#fff" opacity=".78"/>
      <text x="172" y="31" font-size="10.5" font-weight="800" fill="#d83a3a" font-family="Verdana,sans-serif">rojo</text><text x="172" y="54" font-size="10.5" font-weight="800" fill="#2f6be0" font-family="Verdana,sans-serif">azul</text>
      <path class="onda" d="M205 27 q12 -10 24 0 t24 0 t24 0 t8 0" stroke="#ff4d4d" stroke-width="3.5" fill="none" stroke-linecap="round"/><path class="onda" d="M205 50 q5 -8 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" stroke="#2f7bff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
    <g class="ph3">${moleculas}${burbujas}</g>`);
};

/* 2. VIENTO ------------------------------------------------------------- */
// Mar (aire fresco) a la izquierda, arena caliente a la derecha. El viento sopla del mar hacia la arena.
const molino = (x, s = 1) => {
  const hy = 104;
  const aspa = a => `<g transform="rotate(${a} ${x} ${hy})"><rect x="${x - 6}" y="${hy - 54}" width="12" height="48" rx="2.5" fill="#fff6e0" stroke="#8a6a4b" stroke-width="2"/><path d="M${x - 6} ${hy - 42} H${x + 6} M${x - 6} ${hy - 30} H${x + 6} M${x - 6} ${hy - 18} H${x + 6}" stroke="#8a6a4b" stroke-width="1.4"/></g>`;
  const aspas = [0, 90, 180, 270].map(aspa).join("");
  const torre = `<path d="M${x - 17} 192 L${x - 10} 112 H${x + 10} L${x + 17} 192Z" fill="#f3dfbf" stroke="#8a6a4b" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M${x - 13} 116 Q${x} 86 ${x + 13} 116Z" fill="#c4553a" stroke="#8a3d2a" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M${x - 6} 192 v-18 q6 -10 12 0 v18Z" fill="#8a5a3a"/><rect x="${x - 4}" y="136" width="8" height="12" rx="4" fill="#8fd0ff" stroke="#8a6a4b" stroke-width="1.6"/>`;
  const hub = `<circle cx="${x}" cy="${hy}" r="6" fill="#c4553a" stroke="#8a3d2a" stroke-width="2"/>`;
  return { torre, aspas, hub, hy, s, x };
};
ANIMACIONES.viento = () => {
  const m = molino(252, .8);
  const calor = x => `<path class="ola-calor" d="M${x} 176 q-8 -9 0 -18 q8 -9 0 -18" stroke="#ff8a3d" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:-${(x % 5) * .4}s"/>`;
  const flechaArriba = x => `<g transform="translate(${x} 178)"><g class="sube-flecha" style="animation-delay:-${(x % 4) * .8}s"><path d="M0 0 V-50 M-13 -37 L0 -53 L13 -37" stroke="#ff6b3d" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -4 V-46" stroke="#ffb199" stroke-width="3" stroke-linecap="round"/></g></g>`;
  const viento = (y, d) => `<g transform="translate(0 ${y}) scale(-1 1)"><g class="viento-der" style="animation-delay:${d}s"><path d="M0 0 H-78 c-17 0 -19 -15 -6 -17 c11 -2 15 11 4 14" stroke="#4aa3ff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0 0 H-78" stroke="#d6eeff" stroke-width="2" stroke-linecap="round"/></g></g>`;
  const t = `translate(${m.x} 192) scale(${m.s}) translate(${-m.x} -192)`;
  return svg(`
    <rect width="300" height="218" fill="url(#gSky)"/>
    ${sol(172, 34, 18)}<g class="deriva">${nube(14, 18, .8, .95)}</g>
    <path d="M0 150 Q60 128 130 148 T300 146 V180 H0Z" fill="url(#gHill)" opacity=".85"/>
    <rect x="0" y="172" width="152" height="46" fill="url(#gSea)"/>
    <path d="M0 172 q15 -8 30 0 t30 0 t30 0 t30 0 t30 0" stroke="#bfe3ff" stroke-width="3" fill="none" class="olas" stroke-linecap="round"/>
    <path d="M148 174 Q200 158 300 160 V218 H148Z" fill="url(#gSand)"/>
    <path d="M148 174 Q158 196 150 218" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>
    ${emoji(70, 176, 26, "⛵", "bote tb")}
    <ellipse class="calor-suelo" cx="228" cy="192" rx="70" ry="20" fill="#ff9a4d" opacity="0"/>
    <text x="62" y="205" font-size="13" font-weight="800" fill="#e8f6ff" text-anchor="middle" font-family="Verdana,sans-serif">fresco</text>
    <text x="215" y="208" font-size="13" font-weight="800" fill="#a34100" text-anchor="middle" font-family="Verdana,sans-serif">caliente</text>
    <g transform="${t}">${m.torre}<g class="ph12">${m.aspas}</g><g class="ph3"><g class="giran" style="transform-origin:${m.x}px ${m.hy}px;transform-box:view-box">${m.aspas}</g></g>${m.hub}</g>
    <g class="ph1"><line class="dash-sol" x1="180" y1="54" x2="200" y2="168" stroke="#ffb703" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/><line class="dash-sol" x1="188" y1="50" x2="240" y2="166" stroke="#ffb703" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>${[168, 200].map(calor).join("")}</g>
    <g class="from2">${[170, 205].map(flechaArriba).join("")}</g>
    <g class="ph3">${viento(150, 0)}${viento(122, 1.2)}${viento(96, 2.4)}${emoji(20, 100, 20, "🍃", "vuela-hoja-der")}${emoji(20, 140, 16, "🍂", "vuela-hoja-der", 'style="animation-delay:-2s"')}</g>`);
};

/* 3. LA LUNA NOS SIGUE --------------------------------------------------- */
ANIMACIONES.luna = () => {
  const montes = `<path d="M0 150 C20 110 40 100 62 128 C80 100 105 92 130 132 C150 108 175 104 200 134 C225 108 262 100 300 150 V200 H0Z" fill="#27407a"/>`;
  const colinas = `<path d="M0 172 Q40 140 90 168 T180 162 T300 172 V200 H0Z" fill="#2c5c52"/>`;
  const pinos = c => [20, 105, 190, 265].map((x, i) => arbol(x, 198, .95 + (i % 2) * .15, c)).join("");
  return svg(`
    <rect width="300" height="218" fill="url(#gNight)"/>
    ${estrellas([[25, 22], [80, 52], [150, 18], [200, 86], [275, 22], [45, 100], [120, 90], [180, 40]])}
    <g class="ph3"><circle class="halo-luna tb" cx="236" cy="52" r="38" fill="#fff5c2" opacity=".35"/></g>
    <circle cx="236" cy="52" r="27" fill="#fff5c2"/><circle cx="228" cy="44" r="6" fill="#efe0a0"/><circle cx="246" cy="62" r="4.5" fill="#efe0a0"/><circle cx="244" cy="40" r="3" fill="#efe0a0"/>
    <g class="lejos">${montes}<g transform="translate(300 0)">${montes}</g></g>
    <g class="medio">${colinas}<g transform="translate(300 0)">${colinas}</g></g>
    <rect y="196" width="300" height="22" fill="#2d5a3d"/>
    <line class="camino" x1="0" y1="207" x2="300" y2="207" stroke="#cfe8c0" stroke-width="3" stroke-dasharray="18 18" stroke-linecap="round"/>
    <g class="cerca">${pinos("#2f7d4a")}<g transform="translate(300 0)">${pinos("#2f7d4a")}</g></g>
    <g transform="translate(150 205) scale(1.25)">
      <rect class="pierna tb" x="-6" y="-16" width="6" height="16" rx="3" fill="#3b5bdb"/><rect class="pierna b tb" x="1" y="-16" width="6" height="16" rx="3" fill="#2f47b0"/>
      <g class="camina"><rect x="-9" y="-36" width="18" height="24" rx="7" fill="#ff6b6b"/><circle cx="0" cy="-45" r="10" fill="#ffd1a8"/>
      <path d="M-10 -47 a10 10 0 0 1 20 0 q-10 -5 -20 0Z" fill="#5a3a22"/><circle cx="-3.5" cy="-45" r="1.4" fill="#333"/><circle cx="3.5" cy="-45" r="1.4" fill="#333"/><path d="M-3 -41 q3 3 6 0" stroke="#b5503a" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>
    </g>
    <g class="ph3"><line class="dash-luna" x1="154" y1="140" x2="228" y2="68" stroke="#ffe27a" stroke-width="3.5" stroke-dasharray="8 8" stroke-linecap="round"/></g>`);
};

/* 4. EL MAR ES SALADO ---------------------------------------------------- */
ANIMACIONES.mar = () => {
  const rio = "M96 98 C92 128 128 142 140 160 S166 188 196 198";
  const granos = [0, 1, 2, 3, 4].map(i => `<g><circle r="3.4" fill="#fff" stroke="#9aa7b5" stroke-width="1"/><animateMotion dur="5s" begin="${i * 1}s" repeatCount="indefinite" path="${rio}"/></g>`).join("");
  const sal = pts => pts.map(([x, y], i) => `<rect class="grano" x="${x}" y="${y}" width="5" height="5" rx="1.2" fill="#fff" stroke="#9fb4c8" stroke-width=".8" transform="rotate(${i * 23} ${x} ${y})" style="animation-delay:${i * .2}s"/>`).join("");
  return svg(`
    <rect width="300" height="218" fill="url(#gSky)"/>
    ${sol(262, 34, 17)}<g class="deriva">${nube(120, 14, .7, .9)}</g>
    <path d="M0 142 L152 142 Q170 182 184 218 H0Z" fill="url(#gHill)"/>
    <path d="M0 142 L152 142 Q170 182 184 218 H0Z" fill="url(#pGrass)"/>
    <path d="M10 146 C34 122 48 92 80 62 C96 48 108 68 122 88 C136 106 152 128 170 146Z" fill="url(#gRock)" stroke="#6d5f54" stroke-width="2" stroke-linejoin="round"/>
    <path d="M66 76 C74 64 86 56 94 58 C102 62 106 74 114 84 C106 82 102 92 96 84 C90 92 84 80 78 88 C74 82 70 82 66 76Z" fill="#fff" stroke="#dbe6f2" stroke-width="1.5" stroke-linejoin="round"/>
    <rect x="168" y="172" width="140" height="46" fill="url(#gSea)"/>
    <path d="M168 172 q15 -8 30 0 t30 0 t30 0 t30 0 t30 0" stroke="#bfe3ff" stroke-width="3" fill="none" class="olas" stroke-linecap="round"/>
    <path d="${rio}" stroke="#3f9cf0" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path class="rio-flujo" d="${rio}" stroke="#cdebff" stroke-width="3" fill="none" stroke-dasharray="6 10" stroke-linecap="round"/>
    <g><path d="M236 218 q8 -16 16 0Z" fill="#5b4b40"/><circle class="burbuja tb" cx="244" cy="204" r="3" fill="#fff" opacity=".8"/><circle class="burbuja tb" cx="241" cy="206" r="2.2" fill="#fff" opacity=".8" style="animation-delay:-1.5s"/></g>
    <g class="ph12">${gota(54, 90, .7, "gota-cae")}${gota(96, 84, .7, "gota-cae", "animation-delay:-.5s")}${gota(128, 94, .7, "gota-cae", "animation-delay:-1s")}</g>
    <g class="ph1">${granos}</g>
    <g class="ph2">${[0, 1, 2].map(i => gota(196 + i * 38, 190, .8, "evapora", `animation-delay:-${i * 1}s`)).join("")}</g>
    <g class="from2">${sal([[192, 192], [216, 202], [242, 190], [266, 204], [286, 194], [206, 210]])}</g>
    <g class="from3">${sal([[178, 200], [230, 207], [256, 182], [276, 210], [200, 182], [250, 197], [284, 180], [184, 186], [234, 184], [264, 198]])}</g>`);
};

/* 5. A DÓNDE VAN LAS NUBES ---------------------------------------------- */
ANIMACIONES.nubes = () => {
  const vapor = [95, 130, 165, 200, 115, 185].map((x, i) => gota(x, 176, .7, "vapor", `animation-delay:-${i * .5}s`)).join("");
  const lluvia = [108, 126, 144, 162, 180, 198, 117, 153, 189].map((x, i) => gota(x, 100, .6, "lluvia", `animation-delay:-${(i % 4) * .25}s`)).join("");
  return svg(`
    <rect width="300" height="218" fill="url(#gSky)"/>
    ${sol(262, 34, 17)}
    <path d="M0 176 Q60 160 130 172 T300 168 V218 H0Z" fill="url(#gHill)" opacity=".9"/>
    <rect y="184" width="300" height="34" fill="url(#gSea)"/>
    <path d="M0 184 q18 -9 36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0" stroke="#bfe3ff" stroke-width="3" fill="none" class="olas" stroke-linecap="round"/>
    <g class="ph13">${vapor}</g>
    <g class="nube-g tb"><g transform="translate(108 50) scale(1.25)"><path class="nb" d="${NUBE}" stroke="#aebdd2" stroke-width="1.5"/>
      <g class="cara-nube"><circle cx="24" cy="22" r="2.4" fill="#44506a"/><circle cx="40" cy="22" r="2.4" fill="#44506a"/><path d="M27 27 q5 4 10 0" stroke="#44506a" stroke-width="1.8" fill="none" stroke-linecap="round"/></g></g></g>
    <g class="ph3">${lluvia}</g>`);
};

/* 6. POR QUÉ OSCURECE ---------------------------------------------------- */
ANIMACIONES.noche = () => svg(`
  <rect width="300" height="218" fill="url(#gNight)"/>
  ${estrellas([[215, 18], [275, 56], [255, 180], [200, 200], [285, 125], [60, 24], [36, 190], [120, 16], [130, 195]])}
  ${sol(44, 104, 24)}
  <g stroke="#ffd23f" stroke-width="3" stroke-dasharray="6 8" stroke-linecap="round" opacity=".8"><line class="dash-sol" x1="76" y1="84" x2="122" y2="72"/><line class="dash-sol" x1="80" y1="104" x2="120" y2="104"/><line class="dash-sol" x1="76" y1="124" x2="122" y2="136"/></g>
  <circle cx="185" cy="105" r="66" fill="#7fb8ff" opacity=".25"/>
  <g class="gira-tierra"><circle cx="185" cy="105" r="60" fill="url(#gTierra)"/>
    <path d="M148 66 C162 54 190 56 196 74 C190 90 168 94 156 86 C150 80 146 72 148 66Z M130 124 C146 116 160 128 156 146 C146 160 128 154 124 140Z M206 112 C224 106 238 120 230 138 C220 146 204 136 206 112Z" fill="#62c06a" stroke="#4aa356" stroke-width="1.5"/>
    <g transform="translate(125 105) rotate(-90)"><rect x="-10" y="-14" width="20" height="14" fill="#fff1d6" stroke="#8a6a4b" stroke-width="1.8"/><path d="M-13 -13 L0 -26 L13 -13Z" fill="#c4553a" stroke="#8a3d2a" stroke-width="1.8" stroke-linejoin="round"/><rect class="ventana" x="-4" y="-11" width="8" height="8" rx="1.5" stroke="#8a6a4b" stroke-width="1.2"/></g>
  <g transform="translate(245 105) rotate(90)"><rect x="-10" y="-14" width="20" height="14" fill="#fff1d6" stroke="#8a6a4b" stroke-width="1.8"/><path d="M-13 -13 L0 -26 L13 -13Z" fill="#4d7fc4" stroke="#2c4f87" stroke-width="1.8" stroke-linejoin="round"/><rect x="-4" y="-11" width="8" height="8" rx="1.5" fill="#8fd0ff" stroke="#8a6a4b" stroke-width="1.2"/></g>
  </g>
  <circle cx="185" cy="105" r="60" fill="url(#gNoche)"/>
  <circle cx="185" cy="105" r="60" fill="none" stroke="#9cc9ff" stroke-width="2" opacity=".5"/>
  <text x="44" y="150" font-size="12" font-weight="800" text-anchor="middle" fill="#ffd23f" font-family="Verdana,sans-serif">Sol</text>`);

/* 7. EL OMBLIGO ---------------------------------------------------------- */
ANIMACIONES.ombligo = () => {
  const cordon = "M141 120 Q192 126 178 154 Q168 178 214 172";
  const comida = `<g><circle r="5" fill="#ff4d4d"/><path d="M0 -5 q3 -4 5 -3" stroke="#2f8a3a" stroke-width="2" fill="none" stroke-linecap="round"/><animateMotion dur="3s" repeatCount="indefinite" path="M214 172 Q168 178 178 154 Q192 126 141 120"/></g>
    <g><circle r="5" fill="url(#gBubble)"/><animateMotion dur="3s" begin="1.5s" repeatCount="indefinite" path="M214 172 Q168 178 178 154 Q192 126 141 120"/></g>`;
  return svg(`
    <rect width="300" height="218" fill="#ffe9ef"/>
    <g class="ph1">
      <ellipse cx="150" cy="112" rx="112" ry="92" fill="url(#gPiel)" stroke="#f0a58a" stroke-width="3"/>
      <ellipse cx="150" cy="112" rx="80" ry="72" fill="url(#gUtero)" stroke="#ff9fb3" stroke-width="3"/>
      <ellipse cx="214" cy="172" rx="18" ry="10" fill="#e0566b" stroke="#b83a52" stroke-width="2"/>
      ${bebe(138, 112, .58)}
      <path d="${cordon}" stroke="#ff7a8a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path class="cordon-flujo" d="${cordon}" stroke="#ffd0d6" stroke-width="3" fill="none" stroke-dasharray="4 10" stroke-linecap="round"/>
      ${comida}
      <text x="214" y="196" font-size="10.5" font-weight="800" text-anchor="middle" fill="#8a2a3f" font-family="Verdana,sans-serif">placenta</text>
      <line x1="222" y1="126" x2="190" y2="136" stroke="#5a3fa8" stroke-width="1.6"/><text x="248" y="124" font-size="10.5" font-weight="800" text-anchor="middle" fill="#5a3fa8" font-family="Verdana,sans-serif">cordón</text>
    </g>
    <g class="ph2">
      ${bebe(104, 112, .95)}
      <path d="M104 120 Q150 146 190 124" stroke="#ff7a8a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path class="corte-der" d="M190 124 Q226 106 276 132" stroke="#ff7a8a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <g class="tijeras tb">${emoji(190, 104, 30, "✂️")}</g>
    </g>
    <g class="ph3">
      ${bebe(112, 114, 1.2)}
      <circle class="aro tb" cx="112" cy="123.6" r="14" fill="none" stroke="#ff4f8b" stroke-width="3"/>
      ${emoji(172, 70, 20, "✨", "titila")}${emoji(58, 130, 18, "✨", "titila")}
      <path d="M200 124 H136" stroke="#5a3fa8" stroke-width="3.5" stroke-linecap="round"/><path d="M146 116 L134 124 L146 132" stroke="#5a3fa8" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="206" y="131" font-size="19" font-weight="bold" fill="#5a3fa8" font-family="Verdana,sans-serif">ombligo</text>
    </g>`);
};

/* 9. POR QUÉ SOÑAMOS ----------------------------------------------------- */
ANIMACIONES.suenos = () => {
  const recuerdo = (e, de) => `<g><text font-size="22" text-anchor="middle" y="8">${e}</text><animateMotion dur="3s" repeatCount="indefinite" path="M${de} L150 66"/></g>`;
  return svg(`
    <rect width="300" height="218" fill="url(#gNight)"/>
    ${estrellas([[255, 22], [210, 18], [276, 90], [22, 110], [62, 18], [120, 30]])}
    <circle cx="30" cy="38" r="16" fill="#fff5c2"/><circle cx="38" cy="34" r="14" fill="#1b2150"/>
    <rect y="196" width="300" height="22" fill="#3a2f66"/>
    <rect x="22" y="170" width="256" height="30" rx="8" fill="#8a5a3a"/><rect x="26" y="150" width="248" height="34" rx="14" fill="#e9edff" stroke="#c9cff0" stroke-width="2"/>
    <ellipse cx="68" cy="148" rx="32" ry="12" fill="#fff" stroke="#d5daf5" stroke-width="2"/>
    <circle cx="68" cy="140" r="15" fill="url(#gPiel)" stroke="#e59a7a" stroke-width="2"/>
    <path d="M53 138 a15 15 0 0 1 30 0 q-15 -8 -30 0Z" fill="#6b4524"/>
    <path d="M60 140 q3 3 6 0 M71 140 q3 3 6 0" stroke="#4a3328" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M96 146 H270 a6 6 0 0 1 6 6 V182 a6 6 0 0 1 -6 6 H96 a14 14 0 0 1 -14 -14 V160 a14 14 0 0 1 14 -14Z" fill="#ff8fb1" stroke="#e5688f" stroke-width="2"/>
    <path d="M110 150 V186 M138 150 V186 M166 150 V186 M194 150 V186 M222 150 V186 M250 150 V186" stroke="#ffc2d6" stroke-width="4" opacity=".7"/>
    <g fill="#fff" font-weight="bold" font-family="sans-serif"><text x="92" y="126" font-size="15" class="zzz">z</text><text x="104" y="112" font-size="19" class="zzz" style="animation-delay:.8s">z</text><text x="118" y="96" font-size="24" class="zzz" style="animation-delay:1.6s">Z</text></g>
    <g class="ph2">
      <circle class="halo-cerebro tb" cx="150" cy="66" r="34" fill="#ffd23f" opacity=".4"/>
      ${emoji(150, 82, 48, "🧠", "latido-cerebro tb")}
      ${recuerdo("🍎", "30 40")}${recuerdo("⚽", "270 45")}${recuerdo("🐶", "40 120")}${recuerdo("🎈", "262 120")}
    </g>
    <g class="ph3">
      <circle cx="92" cy="126" r="4" fill="#fff"/><circle cx="102" cy="110" r="6" fill="#fff"/><circle cx="114" cy="92" r="8" fill="#fff"/>
      <g transform="translate(112 6) scale(1.9)"><path d="${NUBE}" fill="#fff" stroke="#d8defa" stroke-width="1.5"/></g>
      ${emoji(176, 80, 56, "🚀", "sueno sA tb")}${emoji(176, 80, 56, "🐘", "sueno sB tb")}${emoji(176, 80, 56, "🏰", "sueno sC tb")}${emoji(176, 80, 56, "🦋", "sueno sD tb")}
    </g>`);
};
