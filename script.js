/* ===== CONTENIDO EDITABLE (reemplazá los marcadores con el material de Delfi) ===== */

// Razones: una por tarjeta. Agregá o quitá líneas.
const RAZONES = [
  "Razon 1, porque apesar de todo seguis luchando por lo nuestro",
  "Razon 2, porque con vos puedo ser yo misma siempre",
  "Razon 3, porque con todos te haces la mala y conmigo sos una bebe tikita",
  "Razon 4, porque me haces sentir que amarme es re facil",
  "Razon 5, por como me miras ",
  "Razon 7, por nuestros bechoabacho que nunca faltan ",
];

// Canciones: titulo + enlace para abrir. "embed" opcional (URL de reproductor incrustado):
//  YouTube: https://www.youtube.com/embed/ID_DEL_VIDEO
//  Spotify: https://open.spotify.com/embed/track/ID_DE_LA_CANCION
// Sin "embed" solo se muestra el enlace (no se simula reproducción).
const CANCIONES = [
  { titulo: "Yebba's Heartbreak", enlace: "https://www.youtube.com/results?search_query=Yebba%27s+Heartbreak", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "Stand by Me", enlace: "https://www.youtube.com/results?search_query=Stand+by+Me", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "Ojalá – Fondo Flamenco", enlace: "https://www.youtube.com/results?search_query=Ojala+Fondo+Flamenco", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "Wo Oh Oh – Omar Courtz", enlace: "https://www.youtube.com/results?search_query=Wo+Oh+Oh+Omar+Courtz", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "PPC – ROA", enlace: "https://www.youtube.com/results?search_query=PPC+ROA", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "Le pido a Dios – Feid", enlace: "https://www.youtube.com/results?search_query=Le+pido+a+Dios+Feid", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "Tiroteo Remix – Marc Seguí, Rauw Alejandro, Pol Granch", enlace: "https://www.youtube.com/results?search_query=Tiroteo+Remix+Marc+Segui+Rauw+Alejandro+Pol+Granch", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "Primaveral – Mon Laferte", enlace: "https://www.youtube.com/results?search_query=Primaveral+Mon+Laferte", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "La parte de adelante – Andrés Calamaro", enlace: "https://www.youtube.com/results?search_query=La+parte+de+adelante+Andres+Calamaro", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "Cuando me enamoro – Juan Luis Guerra, Enrique Iglesias", enlace: "https://www.youtube.com/results?search_query=Cuando+me+enamoro+Juan+Luis+Guerra+Enrique+Iglesias", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "Inmortal – Aventura", enlace: "https://www.youtube.com/results?search_query=Inmortal+Aventura", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "ADMV – Maluma", enlace: "https://www.youtube.com/results?search_query=ADMV+Maluma", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "Lugar seguro – Jay Wheeler, Noreh", enlace: "https://www.youtube.com/results?search_query=Lugar+seguro+Jay+Wheeler+Noreh", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" },
  { titulo: "Cuenta conmigo – Jerry Rivera", enlace: "https://www.youtube.com/results?search_query=Cuenta+conmigo+Jerry+Rivera", embed: "https://youtu.be/9rlW2rUzyn0?si=IEY3tSxbk8zc55xc" }
];

// "Amor" en distintos idiomas [palabra, idioma, código de idioma]
const AMOR = [
  ["Amor","Español","es"],["Love","Inglés","en"],["Amour","Francés","fr"],["Amore","Italiano","it"],
  ["Liebe","Alemán","de"],["Amor","Portugués","pt"],["Liefde","Neerlandés","nl"],["Kärlek","Sueco","sv"],
  ["Kærlighed","Danés","da"],["Kjærlighet","Noruego","no"],["Rakkaus","Finlandés","fi"],["Miłość","Polaco","pl"],
  ["Láska","Checo","cs"],["Szerelem","Húngaro","hu"],["Dragoste","Rumano","ro"],["Αγάπη","Griego","el"],
  ["Любовь","Ruso","ru"],["Aşk","Turco","tr"],["Cinta","Indonesio","id"],["Pag-ibig","Tagalo","tl"],
  ["愛","Japonés","ja"],["사랑","Coreano","ko"],["爱","Chino","zh"],["प्यार","Hindi","hi"],
  ["ความรัก","Tailandés","th"],["حب","Árabe","ar"],["אהבה","Hebreo","he"],["Amor","Latín","la"]
];

/* ===== LÓGICA ===== */
const $ = (s, c = document) => c.querySelector(s);
let ultimoFoco = null;

// Fotos sin archivo: mostrar marcador con el nombre exacto que falta
document.querySelectorAll(".foto").forEach(f => {
  const img = $("img", f);
  const marcar = () => f.classList.add("falta");
  if (img.complete && img.naturalWidth === 0) marcar();
  img.addEventListener("error", marcar);
});

// Aparición al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Abrir / cerrar overlays (con foco y tecla Esc)
function abrir(id) {
  ultimoFoco = document.activeElement;
  const o = document.getElementById(id);
  o.hidden = false; o.scrollTop = 0;
  document.body.style.overflow = "hidden";
  $(".cerrar", o).focus();
}
function cerrar(id) {
  document.getElementById(id).hidden = true;
  document.body.style.overflow = "";
  if (ultimoFoco) ultimoFoco.focus();
  if (id === "vista-carta") $("#sobre").classList.remove("abierto");
}
document.querySelectorAll("[data-cerrar]").forEach(b => b.addEventListener("click", () => cerrar(b.dataset.cerrar)));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".overlay:not([hidden])").forEach(o => cerrar(o.id));
});

// Sección 2: AMOR en idiomas, palabras que aparecen escalonadas al desplazarse
const cont = $("#palabras");
cont.insertAdjacentHTML("beforeend", `<div class="palabra grande" lang="es">AMOR</div>`);
AMOR.forEach(([p, idioma, lang]) => {
  cont.insertAdjacentHTML("beforeend", `<div class="palabra"><span lang="${lang}">${p}</span><small>${idioma}</small></div>`);
});
const ioPal = new IntersectionObserver(es => es.forEach((e, i) => {
  if (e.isIntersecting) {
    e.target.style.transitionDelay = (i % 4) * 120 + "ms";
    e.target.classList.add("visible"); ioPal.unobserve(e.target);
  }
}), { root: $("#amor"), threshold: 0.2 });
cont.querySelectorAll(".palabra").forEach(p => ioPal.observe(p));
$("#abrir-amor").addEventListener("click", () => abrir("amor"));

// Sección 3: sobre → animación → carta
$("#sobre").addEventListener("click", e => {
  e.currentTarget.classList.add("abierto");
  const espera = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 750;
  setTimeout(() => abrir("vista-carta"), espera);
});

// Sección 4: razones ocultas
const lista = $("#razones-lista");
RAZONES.forEach((r, i) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "razon";
  b.setAttribute("aria-label", `Revelar razón ${i + 1}`);
  b.innerHTML = `<span class="tapa" aria-hidden="true">✉</span>`;
  b.addEventListener("click", () => {
    if (b.classList.contains("abierta")) return;
    b.classList.add("abierta"); b.textContent = r; b.removeAttribute("aria-label");
  });
  lista.appendChild(b);
});

// Sección 5: canciones y reproductor
let actual = null;
const visor = $("#visor"), embed = $("#embed"), play = $("#play"), pausa = $("#pausa");
function elegir(i) { actual = i; visor.textContent = "♪ " + CANCIONES[i].titulo; detener(); }
function detener() { embed.innerHTML = ""; }
function reproducir() {
  if (actual === null) elegir(0);
  const c = CANCIONES[actual];
  if (!c.embed) { visor.textContent = c.enlace ? "Esta canción se abre en su plataforma (enlace a la derecha)" : "Falta el enlace de esta canción"; return; }
  embed.innerHTML = `<iframe src="${c.embed}" title="${c.titulo}" allow="autoplay; encrypted-media" loading="lazy"></iframe>`;
}
play.addEventListener("click", reproducir);
pausa.addEventListener("click", detener);   // quitar el reproductor incrustado lo detiene
const ol = $("#lista-canciones");
CANCIONES.forEach((c, i) => {
  const li = document.createElement("li");
  const t = document.createElement("button");
  t.type = "button"; t.className = "tema"; t.textContent = c.titulo;
  t.addEventListener("click", () => elegir(i));
  li.appendChild(t);
  if (c.enlace) { const a = document.createElement("a"); a.href = c.enlace; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Abrir"; li.appendChild(a); }
  else { const s = document.createElement("span"); s.textContent = "(falta enlace)"; li.appendChild(s); }
  ol.appendChild(li);
});
// Frases de películas y series (agregá o quitá líneas)
const FRASES = [
  { frase: "una vida junto a ti, es todo lo que puedo desear", pelicula: "El gato con botas" },
  { frase: "Yo te amo, deveritas, deveritas", pelicula: "Shuek" },
  { frase: "Mi sueño no estaria completo, si no estas en el", pelicula: "La princesa y el sapo" },
  { frase: "Eres mi clic", pelicula: "Jonathan y Mavis" },
  { frase: "Pero esa luz, esa luz dentro de ti ha hecho que me sienta llena de vida", pelicula: "Elementos" },
  { frase: "desde la primera vez que te vi ya no quise estar con nadie mas", pelicula: "Homero y Marge" },
  { frase: "tus ojos son hermosos", pelicula: "Rio" },
  { frase: "Esto que sientes, es lo que yo siento, cada vez que estoy contigo", pelicula: "El libro de la vida" },
  { frase: "Me gustas de gustar", pelicula: "Lluvia de hamburguesas" },
  { frase: "Amo todo lo que tu me das", pelicula: "Bugs Bunny" },
  { frase: "Muchas personas ya te quieren; yo", pelicula: "El mundo de gumball" },
  { frase: "Desde aqui ya puedo ver que es donde debo estar", pelicula: "Enredados" }
];

const listaPelis = document.querySelector("#peliculas-lista");
FRASES.forEach((f, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "razon";
  b.setAttribute("aria-label", `Revelar frase ${i + 1}`);
  b.innerHTML = `<span class="tapa" aria-hidden="true">🎬</span>`;
  b.addEventListener("click", () => {
    if (b.classList.contains("abierta")) return;
    b.classList.add("abierta");
    b.removeAttribute("aria-label");
    b.textContent = f.frase;
    if (f.pelicula) {
      const p = document.createElement("small");
      p.textContent = f.pelicula;
      b.appendChild(p);
    }
  });
  listaPelis.appendChild(b);
});