/* ==========================================================================
   config.js — TODO el contenido editable de la página vive aquí.
   Para actualizar textos, fotos o enlaces NO hace falta tocar index.html.
   ========================================================================== */

window.SITE_CONFIG = {
  /* ---------- Identidad ---------- */
  nombre: "Valeria Díaz",
  rol: "Cosplayer & Creadora de Contenido",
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
    { src: "assets/images/cosplay_1-1.jpg", size: "big",   ratio: "3 / 4", categoria: "anime", personaje: "Amo", obra: "Gachiakuta", desc: "", alt: "Ilustración de un cosplay del anime Gachiakuta", provisional: false },
    { src: "assets/images/cosplay_1-2.jpg", size: "wide",  ratio: "4 / 3", categoria: "anime", personaje: "Amo", obra: "Gachiakuta", desc: "", alt: "Ilustración de un cosplay del anime Gachiakuta", provisional: false },
    { src: "assets/images/cosplay_2-1.jpg", size: "tall",  ratio: "2 / 3", categoria: "videojuegos", personaje: "kay", obra: "Arknights", desc: "", alt: "Ilustración del cosplay del videojuego Arknights: Endfield.", provisional: false },
    { src: "assets/images/cosplay_2-2.jpg", size: "small", ratio: "1 / 1", categoria: "videojuegos", personaje: "kay", obra: "Arknights", desc: "", alt: "Ilustración del cosplay del videojuego Arknights: Endfield.", provisional: false },
    { src: "assets/images/ella_8.jpg.jpeg", size: "tall",  ratio: "3 / 4", categoria: "otros", personaje: "Valeria", obra: "", desc: "Un momento casual durante la noche", alt: "Ilustración fotográfica de Valeria Díaz", provisional: false },
    { src: "assets/images/ella_3.jpg", size: "wide",  ratio: "14 / 9", categoria: "otros", personaje: "Valeria", obra: "", desc: "", alt: "Ilustración fotográfica de Valeria Díaz", provisional: false },
    { src: "assets/images/ella_12.jpg.jpeg", size: "small", ratio: "3 / 4", categoria: "otros", personaje: "Valeria", obra: "", desc: "Disfrutando la playa", alt: "Ilustración fotográfica de Valeria Díaz en la playa", provisional: false },
    { src: "assets/images/ella_1.webp", size: "tall",  ratio: "2 / 3", categoria: "otros", personaje: "Valeria", obra: "", desc: "Un relajo en mi Habitación", alt: "Ilustración fotográfica de Valeria Díaz en su habitación", provisional: false },
    { src: "assets/images/cosplay_3-1.jpg.jpeg", size: "small", ratio: "1 / 1", categoria: "fantasy", personaje: "Santa Claus", obra: "", desc: "", alt: "Ilustración de un cosplay santa claus femenino", provisional: false },
    { src: "assets/images/cosplay_3-2.jpg.jpeg", size: "big",   ratio: "3 / 4", categoria: "fantasy", personaje: "Santa Claus", obra: "", desc: "", alt: "Ilustración de un cosplay santa claus femenino", provisional: false },
    { src: "assets/images/cosplay_3-3.jpg.jpeg", size: "wide",  ratio: "4 / 3", categoria: "fantasy", personaje: "Santa Claus", obra: "", desc: "", alt: "Ilustración de un cosplay santa claus femenino", provisional: false },
    { src: "assets/images/ella_7.jpg.jpeg", size: "small", ratio: "3 / 4", categoria: "otros", personaje: "Valeria", obra: "", desc: "Un momento casual durante la noche", alt: "Ilustración fotográfica de Valeria Díaz", provisional: false }
  ],

  /* ---------- Fotografías de portada y retrato ---------- */
  imagenes: {
    hero:  { src: "assets/images/cosplay_3-1.jpg.jpeg",  alt: "disfraz de mamanuela", provisional: false },
    about: { src: "assets/images/ella_6.jpg", alt: "Ilustración de valeria díaz con ropa casual informal", provisional: false }
  },

  /* ---------- Sesiones: MOMENTOS MÁGICOS ----------
     orientacion: "vertical" | "horizontal" */
  sesiones: [
    { src: "assets/images/ella_4.webp", orientacion: "vertical",   titulo: "En mi Habitación", nota: "Seriedad y tranquilidad, un solo momento.", alt: "Ilustración fotográfica de Valeria Díaz con ropa casual en su habitación", provisional: false },
    { src: "assets/images/ella_2.webp", orientacion: "horizontal", titulo: "En el espejo", nota: "Un escenario aleatorio de mi día a día.", alt: "Ilustración fotográfica de Valeria Díaz con ropa casual en un baño", provisional: false },
    { src: "assets/images/ella_7.jpg.jpeg", orientacion: "vertical",   titulo: "Casual en la noche", nota: "Detalles que se ven mejor de cerca.", alt: "Ilustración fotográfica de Valeria Díaz con vestido casual", provisional: false },
    { src: "assets/images/ella_11.jpg.jpeg", orientacion: "horizontal", titulo: "Día de playa", nota: "Alegria, distracción y felicidad en un mismo cuadro.", alt: "Ilustración fotográfica de Valeria Díaz con bikini en la playa", provisional: false }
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
