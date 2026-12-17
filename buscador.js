/* Buscador sencillo de la wiki: lleva a la primera página que coincida */
const paginas = [
  { t: "Cómo elegir una paleta de color", u: "articulo.html", k: "color colores paleta contraste" },
  { t: "Cómo combinar tipografías", u: "articulo-tipografia.html", k: "tipografia fuentes letras jerarquia legibilidad" },
  { t: "Primeros pasos para diseñar una interfaz", u: "articulo-ui.html", k: "interfaz ui ux reticula wireframe mockup prototipo navegacion" },
  { t: "Herramientas gratuitas", u: "articulo-herramientas.html", k: "herramientas figma canva programas recursos vscode" },
  { t: "Dónde encontrar inspiración", u: "articulo-inspiracion.html", k: "inspiracion pinterest behance dribbble moodboard" },
  { t: "Categorías", u: "categorias.html", k: "categorias temas" },
  { t: "Recursos multimedia", u: "recursos.html", k: "recursos multimedia galeria ilustraciones imagenes svg logo" },
  { t: "Acerca de Matiz", u: "acerca.html", k: "acerca creditos sobre proposito" }
];
const quitarAcentos = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const form = document.querySelector(".search");
const msg = document.getElementById("msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const q = quitarAcentos(form.q.value.trim());
  if (!q) return;
  const hallada = paginas.find(p => quitarAcentos(p.t + " " + p.k).includes(q));
  if (hallada) {
    window.location.href = hallada.u;
  } else {
    msg.textContent = "No encontré \"" + form.q.value + "\" en la wiki. Prueba con color, tipografía o herramientas.";
  }
});
