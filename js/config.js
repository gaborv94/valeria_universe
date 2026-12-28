/* ==========================================================================
   config.js — TODO el contenido editable de la página vive aquí.
   Para actualizar textos, fotos o enlaces NO hace falta tocar index.html.
   ========================================================================== */

window.SITE_CONFIG = {
  /* ---------- Identidad ---------- */
  nombre: "Valeria Díaz",
  rol: "Cosplayer & Content Creator",
  frasePrincipal: "Un mundo de fantasía, personajes y magia por descubrir.",
  descripcion:
    "Cosplay, fotografía y mucha imaginación. Aquí vive cada personaje que he llevado a la vida.",
  fraseFooter: "Nos vemos en el próximo mundo.",
  anio: new Date().getFullYear(),

  /* ---------- Sobre mí (texto provisional editable) ---------- */
  sobreMi: [
    "Detrás de cada personaje existe una historia, una emoción y un universo que merece cobrar vida.",
    "Me encanta transformar esa imaginación en experiencias a través del cosplay."
  ],

  /* ---------- Redes sociales ----------
     Deja "" en las que aún no tengas: el botón se mostrará como "Próximamente"
     y no llevará a ningún sitio. Los enlaces con URL se abren en pestaña nueva
     con rel="noopener noreferrer". */
  redes: {
    instagram: "https://www.instagram.com/valeria.diaz38/",
    facebook: "",
    tiktok: "",
    youtube: "",
    threads: "",
    x: ""
  },

  /* ---------- Contacto (colaboraciones) ----------
     email: si lo dejas vacío, el botón lleva a Instagram. */
  contacto: {
    email: "",
    asunto: "Colaboración con Valeria Díaz",
    textoBoton: "Hablemos de tu idea"
  },

  /* ---------- Categorías del portafolio ---------- */
  categorias: [
    { id: "todos", nombre: "Todos" },
    { id: "anime", nombre: "Anime" },
    { id: "videojuegos", nombre: "Videojuegos" },
    { id: "fantasy", nombre: "Fantasy" },
    { id: "otros", nombre: "Otros" }
  ],

  /* ---------- Portafolio: MIS PERSONAJES ----------
     src       → ruta de la foto (reemplaza por assets/images/tu-foto.jpg)
     size      → forma en la cuadrícula: "tall" | "wide" | "big" | "small"
     ratio     → proporción real de la foto, "ancho / alto"
     personaje → nombre del personaje (déjalo vacío si aún no está confirmado)
     obra      → obra de origen, SOLO cuando esté confirmada
     provisional: true → muestra la etiqueta "provisional"; ponlo en false con fotos reales */
  personajes: [
    { src: "assets/images/cosplay_1-1.jpg", size: "big",   ratio: "3 / 4", categoria: "anime",       personaje: "Amo", obra: "Gachiakuta", desc: "Espacio para la descripción de este cosplay.", alt: "Ilustración provisional de un cosplay de anime", provisional: false },
    { src: "assets/images/cosplay_1-2.jpg", size: "wide",  ratio: "4 / 3", categoria: "videojuegos", personaje: "Amo", obra: "Gachiakuta", desc: "", alt: "Ilustración provisional de un cosplay de videojuegos", provisional: false },
    { src: "assets/images/cosplay_2-1.jpg", size: "tall",  ratio: "2 / 3", categoria: "fantasy",     personaje: "kay", obra: "Arknights", desc: "", alt: "Ilustración provisional de un cosplay fantasy", provisional: false },
    { src: "assets/images/cosplay_2-2.jpg", size: "small", ratio: "1 / 1", categoria: "anime",       personaje: "kay", obra: "Arknights", desc: "", alt: "Ilustración provisional de un cosplay de anime", provisional: false },
    { src: "assets/images/cosplay_1-1.jpg", size: "tall",  ratio: "3 / 4", categoria: "videojuegos", personaje: "Personaje por confirmar", obra: "", desc: "", alt: "Ilustración provisional de un cosplay de videojuegos", provisional: true },
    { src: "assets/images/ella_3.jpg", size: "wide",  ratio: "14 / 9", categoria: "otros",    personaje: "Personaje por confirmar", obra: "", desc: "", alt: "Ilustración provisional de un cosplay fantasy", provisional: true },
    { src: "assets/images/demo/p07.svg", size: "small", ratio: "3 / 4", categoria: "otros",       personaje: "Personaje por confirmar", obra: "", desc: "", alt: "Ilustración provisional de un cosplay", provisional: true },
    { src: "assets/images/ella_1.webp", size: "tall",  ratio: "2 / 3", categoria: "otros",       personaje: "Personaje por confirmar", obra: "", desc: "", alt: "Ilustración provisional de un cosplay de anime", provisional: true },
    { src: "assets/images/cosplay_3-1.jpg", size: "small", ratio: "1 / 1", categoria: "videojuegos", personaje: "Personaje por confirmar", obra: "", desc: "", alt: "Ilustración provisional de un cosplay de videojuegos", provisional: true },
    { src: "assets/images/cosplay_3-2.jpg", size: "big",   ratio: "3 / 4", categoria: "fantasy",     personaje: "Personaje por confirmar", obra: "", desc: "", alt: "Ilustración provisional de un cosplay fantasy", provisional: true },
    { src: "assets/images/cosplay_3-3.jpg", size: "wide",  ratio: "4 / 3", categoria: "otros",       personaje: "Personaje por confirmar", obra: "", desc: "", alt: "Ilustración provisional de un cosplay", provisional: true },
    { src: "assets/images/demo/p12.svg", size: "small", ratio: "3 / 4", categoria: "anime",       personaje: "Personaje por confirmar", obra: "", desc: "", alt: "Ilustración provisional de un cosplay de anime", provisional: true }
  ],

  /* ---------- Fotografías de portada y retrato ---------- */
  imagenes: {
    hero:  { src: "assets/images/ella_4.webp",  alt: "Ilustración provisional para la portada", provisional: true },
    about: { src: "assets/images/ella_6.jpg", alt: "Ilustración provisional para el retrato", provisional: true }
  },

  /* ---------- Sesiones: MOMENTOS MÁGICOS ----------
     orientacion: "vertical" | "horizontal" */
  sesiones: [
    { src: "assets/images/ella_4.webp", orientacion: "vertical",   titulo: "Sesión por nombrar", nota: "Vestuario, maquillaje y luz pensados juntos.", alt: "Ilustración provisional de sesión fotográfica vertical", provisional: true },
    { src: "assets/images/ella_2.webp", orientacion: "horizontal", titulo: "Sesión por nombrar", nota: "Un escenario completo alrededor del personaje.", alt: "Ilustración provisional de sesión fotográfica horizontal", provisional: true },
    { src: "assets/images/ella_6.jpg", orientacion: "vertical",   titulo: "Sesión por nombrar", nota: "Detalles que se ven mejor de cerca.", alt: "Ilustración provisional de sesión fotográfica vertical", provisional: true },
    { src: "assets/images/ella_3.jpg", orientacion: "horizontal", titulo: "Sesión por nombrar", nota: "Cine, anime y fantasía en un mismo cuadro.", alt: "Ilustración provisional de sesión fotográfica horizontal", provisional: true }
  ],

  /* ---------- Scrapbook: DETRÁS DE LA FANTASÍA ----------
     nota → texto escrito a mano debajo de la foto (opcional)
     sticker → "star" | "heart" | "sakura" | "moon" | "" */
  detras: [
    { src: "assets/images/demo/w01.svg", nota: "preparando el vestuario", sticker: "star",   alt: "Ilustración provisional: preparación de vestuario", provisional: true },
    { src: "assets/images/demo/w02.svg", nota: "maquillaje en proceso",   sticker: "heart",  alt: "Ilustración provisional: maquillaje", provisional: true },
    { src: "assets/images/demo/w03.svg", nota: "día de convención",       sticker: "sakura", alt: "Ilustración provisional: evento", provisional: true },
    { src: "assets/images/demo/w04.svg", nota: "momentos entre tomas",    sticker: "moon",   alt: "Ilustración provisional: entre tomas", provisional: true },
    { src: "assets/images/demo/w05.svg", nota: "ajustando la peluca",     sticker: "",       alt: "Ilustración provisional: caracterización", provisional: true },
    { src: "assets/images/demo/w06.svg", nota: "listas para la foto",     sticker: "star",   alt: "Ilustración provisional: momento especial", provisional: true }
  ],

  /* ---------- Posibilidades de colaboración ---------- */
  colaboraciones: [
    "Fotógrafos", "Marcas", "Eventos y convenciones",
    "Sesiones fotográficas", "Proyectos creativos", "Creación de contenido"
  ]
};
