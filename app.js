const VERSION = "v24";
const $ = s => document.querySelector(s);
const pagina = $("#pagina");
// Páginas: 0 = portada, 1..N = preguntas. El índice se abre con ☰.
let actual = 0, modoIndice = false;
const total = PREGUNTAS.length;

/* ---------- Reproductor: frase por frase, con voz, texto y animación sincronizados ---------- */
let pasos = [], paso = 0, pausado = false, fin = false;
let audio = null, timer = null, gen = 0;
let animPausadas = new Set();
let sonido = localStorage.getItem("sonido") !== "0"; // voz automática activada por defecto

const escena = () => $("#escena");

function limpiar() {
  gen++;
  clearTimeout(timer); timer = null;
  if (audio) { audio.onended = audio.onerror = null; audio.pause(); audio = null; }
}

function pintarPausa() {
  const b = $("#btnPausa");
  if (actual === 0 || modoIndice) { b.style.visibility = "hidden"; return; }
  b.style.visibility = "visible";
  b.textContent = fin ? "↻" : pausado ? "▶" : "⏸";
  b.setAttribute("aria-label", fin ? "Repetir" : pausado ? "Seguir" : "Pausar");
  b.classList.toggle("en-pausa", pausado || fin);
  const l = $("#leyenda"); if (l) l.classList.toggle("hablando", !pausado && !fin && sonido);
}

function pintarSonido() {
  const b = $("#btnSonido");
  b.textContent = sonido ? "🔊" : "🔇";
  b.setAttribute("aria-label", sonido ? "Silenciar la voz" : "Activar la voz");
  b.classList.toggle("silencio", !sonido);
  const p = $("#sonidoPortada");
  if (p) p.textContent = sonido ? "🔊 Con voz (toca para silenciar)" : "🔇 Sin voz (toca para activar)";
}

// Pausa o reanuda TODAS las animaciones de la escena (CSS, transiciones y SVG).
function pausarAnim(on) {
  const e = escena(); if (!e) return;
  const ss = [...e.querySelectorAll("svg")];
  if (on) {
    ss.forEach(s => s.pauseAnimations());
    e.getAnimations({ subtree: true }).forEach(a => { if (a.playState === "running") { a.pause(); animPausadas.add(a); } });
  } else {
    ss.forEach(s => s.unpauseAnimations());
    animPausadas.forEach(a => { if (a.playState === "paused") a.play(); });
    animPausadas.clear();
  }
}

function escribirLeyenda(texto) {
  const el = $("#leyenda"), g = gen;
  el.classList.add("sale");
  setTimeout(() => { if (g === gen) { el.textContent = texto; el.classList.remove("sale"); } }, 170);
}

// data-v="1,3-5,8-" → el elemento se muestra en esas frases (número, rango, o "desde" abierto)
function enRango(v, i) {
  return v.split(",").some(r => {
    const [a, b] = r.split("-"), lo = +a;
    return i >= lo && i <= (r.includes("-") ? (b === "" ? 99 : +b) : lo);
  });
}

function irPaso(i) {
  limpiar();
  if (fin) { fin = false; pausado = false; pausarAnim(false); }
  paso = i;
  const s = pasos[i];
  escribirLeyenda(s.t);
  const e = escena();
  e.dataset.f = s.f; e.dataset.s = i;
  e.querySelectorAll("[data-v]").forEach(el => el.classList.toggle("on", enRango(el.dataset.v, i)));
  document.querySelectorAll("#puntos i").forEach((d, k) => { d.classList.toggle("on", k === i); d.classList.toggle("hecho", k < i); });
  pintarPausa();
  if (pausado) setTimeout(() => pausarAnim(true), 60); // las animaciones nuevas también quedan en pausa
  else reproducir();
}

function reproducir() {
  const g = gen, p = PREGUNTAS[actual - 1], texto = pasos[paso].t;
  const porTiempo = () => { if (g === gen) timer = setTimeout(() => { if (g === gen) avanzar(); }, Math.max(4000, texto.length * 95)); };
  if (!sonido) return porTiempo();
  const a = audio = new Audio(`audio/${p.id}-${paso}.mp3`);
  a.onended = () => { if (g === gen) avanzar(); };
  a.onerror = () => { if (g === gen) { audio = null; porTiempo(); } };
  a.play().catch(e => {
    if (g !== gen) return;
    if (e && e.name === "NotAllowedError") pausar(); // el navegador bloqueó el audio automático: el niño toca ▶
    else { audio = null; porTiempo(); }
  });
}

function avanzar() {
  if (paso < pasos.length - 1) irPaso(paso + 1);
  else { limpiar(); fin = true; pintarPausa(); }
}

function pausar() {
  pausado = true;
  clearTimeout(timer); timer = null;
  if (audio) audio.pause();
  pausarAnim(true);
  pintarPausa();
}

function seguir() {
  if (fin) return irPaso(0);
  pausado = false;
  pausarAnim(false);
  pintarPausa();
  if (audio && !audio.ended && !audio.error) {
    const g = gen;
    audio.play().catch(() => { if (g === gen) pausar(); });
  } else reproducir();
}

function alternarPausa() {
  if (actual === 0 || modoIndice) return;
  if (fin || pausado) seguir(); else pausar();
}

function alternarSonido() {
  sonido = !sonido;
  localStorage.setItem("sonido", sonido ? "1" : "0");
  pintarSonido();
  if (actual === 0 || modoIndice || pausado || fin) return pintarPausa();
  // Cambia el modo de la frase actual: con voz o por tiempo.
  limpiar();
  reproducir();
  pintarPausa();
}

/* ---------- Páginas ---------- */
function render(dir = 1) {
  limpiar();
  $("#app").classList.toggle("modo-libro", actual > 0);
  modoIndice = false; pausado = false; fin = false; animPausadas.clear();
  const cls = dir >= 0 ? "entra-der" : "entra-izq";
  if (actual === 0) {
    pagina.innerHTML = `<section class="portada ${cls}">
      <div class="grande">🦉</div>
      <h1>El libro de los ¿por qué?</h1>
      <p>Descubre por qué pasan las cosas</p>
      <button class="btn-empezar" id="empezar">Empezar</button>
      <button class="btn-sonido-portada" id="sonidoPortada"></button>
      <button class="btn-sonido-portada" id="actualizar">↻ Actualizar la app (versión ${VERSION})</button>
    </section>`;
    $("#actualizar").onclick = async () => {
      $("#actualizar").textContent = "Actualizando…";
      try {
        const arch = ["./", "index.html", "styles.css", "animaciones.css", "anim2.css", "app.js", "preguntas.js", "animaciones.js", "extras.js", "lib2.js", "escenas2.js", "escenas3.js", "escenas4.js", "escenas5.js", "escenas6.js", "escenas7.js", "sw.js", "manifest.webmanifest"];
        await Promise.all(arch.map(f => fetch(f, { cache: "reload" }).catch(() => {})));
      } catch (e) {}
      try { for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); for (const k of await caches.keys()) await caches.delete(k); } catch (e) {}
      location.reload();
    };
    $("#empezar").onclick = () => ir(1);
    $("#sonidoPortada").onclick = alternarSonido;
  } else {
    const p = PREGUNTAS[actual - 1];
    pasos = [{ t: p.pregunta, f: 1 }, ...p.pasos];
    paso = 0;
    pagina.innerHTML = `<section class="${cls}" style="display:flex;flex-direction:column;gap:12px">
      <h2>${p.pregunta}</h2>
      <div class="escena" id="escena" data-f="1" data-q="${p.id}"><div class="fondo-b">${ANIMACIONES[p.id]()}</div>${ANIMACIONES[p.id]()}</div>
      <div class="leyendas">
        <button class="paso-btn" id="pasoPrev" aria-label="Frase anterior">‹</button>
        <div class="leyenda-p" id="leyenda"></div>
        <button class="paso-btn" id="pasoNext" aria-label="Frase siguiente">›</button>
      </div>
      <div class="puntos" id="puntos">${pasos.map(() => "<i></i>").join("")}</div>
    </section>`;
    $("#escena").onclick = alternarPausa;
    $(".fondo-b svg").setAttribute("preserveAspectRatio", "xMidYMid slice");
    try { $(".fondo-b svg").pauseAnimations(); } catch (e) {}
    ajustarEscena();
    $("#pasoPrev").onclick = () => irPaso(Math.max(0, paso - 1));
    $("#pasoNext").onclick = () => { if (paso < pasos.length - 1) irPaso(paso + 1); };
  }
  pagina.scrollTop = 0;
  $("#progreso").innerHTML = `<i style="width:${(actual / total) * 100}%"></i>`;
  $("#contador").textContent = actual === 0 ? "" : `${actual}/${total}`;
  $("#btnPrev").disabled = actual === 0;
  $("#btnNext").disabled = actual === total;
  pintarSonido();
  pintarPausa();
  if (actual > 0) irPaso(0);
}

function ir(n) {
  if (n < 0 || n > total) return;
  const dir = n - actual;
  actual = n;
  render(dir);
}

// En horizontal el dibujo llena toda la pantalla (recorta un poco arriba/abajo); en vertical se ve completo
function ajustarEscena() {
  const s = document.querySelector("#escena > svg");
  if (s) s.setAttribute("preserveAspectRatio", "xMidYMid meet");
}
addEventListener("resize", ajustarEscena);
function mostrarIndice() {
  limpiar();
  $("#app").classList.remove("modo-libro");
  modoIndice = true;
  pagina.innerHTML = `<h2 class="entra-der">¿Qué quieres saber?</h2><div class="indice entra-der">` +
    PREGUNTAS.map((p, i) => `<button data-i="${i + 1}"><span>${p.emoji}</span>${p.pregunta}</button>`).join("") + `</div>`;
  pagina.querySelectorAll("button").forEach(b => b.onclick = () => ir(+b.dataset.i));
  pintarSonido();
  pintarPausa();
}

$("#btnPrev").onclick = () => ir(actual - 1);
$("#btnNext").onclick = () => ir(actual + 1);
$("#btnIndice").onclick = mostrarIndice;
$("#btnSonido").onclick = alternarSonido;
$("#btnPausa").onclick = alternarPausa;
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") ir(actual + 1);
  if (e.key === "ArrowLeft") ir(actual - 1);
  if (e.key === " ") { e.preventDefault(); alternarPausa(); }
});

// Deslizar con el dedo para cambiar de página
let x0 = null, y0 = null;
pagina.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
pagina.addEventListener("touchend", e => {
  if (x0 === null || modoIndice) return;
  const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) ir(actual + (dx < 0 ? 1 : -1));
  x0 = null;
}, { passive: true });

/* Girar la pantalla: intenta fijar la otra orientación; si el celular no lo permite, explica qué hacer */
function aviso(t) {
  let d = $("#aviso"); if (!d) { d = document.createElement("div"); d.id = "aviso"; document.body.appendChild(d); }
  d.textContent = t; d.classList.add("ver"); clearTimeout(d._t); d._t = setTimeout(() => d.classList.remove("ver"), 6000);
}
async function girar() {
  const o = screen.orientation, horiz = innerWidth > innerHeight;
  try { await o.lock(horiz ? "portrait" : "landscape"); }
  catch (e) { aviso(horiz ? "Gira tu celular hacia arriba. Si no gira, activa la rotación automática en los ajustes rápidos." : "Gira tu celular de lado. Si no gira, activa la rotación automática en los ajustes rápidos."); }
}
$("#btnGirar").onclick = girar;
try { screen.orientation.unlock(); } catch (e) {}

render();
if ("serviceWorker" in navigator) {
  const habia = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (habia && !window.__recargado) { window.__recargado = true; location.reload(); } });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => { r.update(); document.addEventListener("visibilitychange", () => { if (!document.hidden) r.update(); }); }).catch(() => {});
}

// Pantalla completa real (oculta barra de estado y de navegación) al primer toque
function pantallaCompleta() {
  const e = document.documentElement;
  if (window.__fs || document.fullscreenElement || !e.requestFullscreen) return;
  window.__fs = true;
  e.requestFullscreen({ navigationUI: "hide" }).catch(() => {});
}
document.addEventListener("click", pantallaCompleta);
document.addEventListener("touchend", pantallaCompleta);
