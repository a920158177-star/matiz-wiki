/* Interacciones de Matiz (JavaScript propio; Bootstrap maneja menú, carrusel y acordeón) */

/* 1. Esc cierra el visor de recursos y el foco pasa al botón Cerrar */
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && location.hash.startsWith("#ver-")) {
    location.hash = "#galeria";
  }
});
window.addEventListener("hashchange", function () {
  if (location.hash.startsWith("#ver-")) {
    const cerrar = document.querySelector(location.hash + " .cerrar");
    if (cerrar) cerrar.focus();
  }
});

/* 2. Clic: botón para pausar o reanudar la animación del inicio */
const pausa = document.getElementById("pausa");
const arte = document.querySelector(".hero-art");
if (pausa && arte) {
  pausa.addEventListener("click", function () {
    const detenida = arte.classList.toggle("pausada");
    pausa.setAttribute("aria-pressed", detenida);
    pausa.textContent = detenida ? "Reanudar animación" : "Pausar animación";
  });
}

/* 3. Cursor: los pétalos giran siguiendo el mouse */
if (arte) {
  const caja = arte.parentElement;
  caja.addEventListener("mousemove", function (e) {
    const r = caja.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    arte.style.rotate = x * 40 + "deg";
    arte.style.scale = "1.05";
  });
  caja.addEventListener("mouseleave", function () {
    arte.style.rotate = "0deg";
    arte.style.scale = "1";
  });
}

/* 4. Clic: onda sobre los botones */
document.addEventListener("click", function (e) {
  const b = e.target.closest(".mz-btn, .mz-btn-sm, .subir, .pausa, .guardar, .cerrar, .visor-nav a");
  if (!b) return;
  const r = b.getBoundingClientRect();
  const d = Math.max(r.width, r.height);
  const onda = document.createElement("span");
  onda.className = "onda";
  onda.style.width = onda.style.height = d + "px";
  onda.style.left = e.clientX - r.left - d / 2 + "px";
  onda.style.top = e.clientY - r.top - d / 2 + "px";
  b.appendChild(onda);
  setTimeout(function () { onda.remove(); }, 650);
});

/* 5. Artículos: barra de progreso de lectura */
if (document.querySelector("article")) {
  const barra = document.createElement("div");
  barra.className = "progreso";
  barra.setAttribute("aria-hidden", "true");
  document.body.prepend(barra);
  const actualizar = function () {
    const h = document.documentElement;
    const total = h.scrollHeight - h.clientHeight;
    barra.style.width = (total > 0 ? (h.scrollTop / total) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", actualizar, { passive: true });
  actualizar();
}

/* 6. Clic: guardar artículo (se recuerda en el navegador) */
const guardar = document.getElementById("guardar");
if (guardar) {
  const clave = "guardado:" + location.pathname.split("/").pop();
  let activo = false;
  try { activo = localStorage.getItem(clave) === "1"; } catch (err) {}
  const pintar = function () {
    guardar.setAttribute("aria-pressed", activo);
    guardar.classList.toggle("activo", activo);
    guardar.querySelector(".cor").textContent = activo ? "♥" : "♡";
    guardar.querySelector(".txt").textContent = activo ? "Guardado" : "Guardar artículo";
  };
  pintar();
  guardar.addEventListener("click", function () {
    activo = !activo;
    pintar();
    try { localStorage.setItem(clave, activo ? "1" : "0"); } catch (err) {}
  });
}
