/* =====================================================================
   CONFIGURACIÓN DE LA INVITACIÓN — XV AÑOS PREMIUM
   ---------------------------------------------------------------------
   Edita SOLO este archivo para crear una nueva invitación.
   · Textos: cambia el contenido entre comillas.
   · Fotos: usa rutas locales (ej. "assets/img/portada.webp") o URLs.
   · Si dejas un bloque vacío ([] o ""), esa sección se oculta sola.
   Diseñado y desarrollado por MSTech Digital · https://mstech-digital.com
   ===================================================================== */

window.INVITACION = {
  demo: true,

  meta: {
    titulo: "Valentina · Mis XV años",
    descripcion: "Te invito a celebrar mis XV años el 17 de abril de 2027.",
  },

  quinceanera: {
    nombre: "Valentina",
    titulo: "Mis XV años",
    inicial: "V", // aparece en el sello dorado
  },

  /* Fecha y hora (ISO con zona horaria). México = -06:00 */
  fecha: "2027-04-17T18:00:00-06:00",
  fechaTexto: "Sábado 17 de abril de 2027",
  fechaCorta: "17 · 04 · 2027",

  colores: {
    rosa: "#E9C6C2",        // rosa empolvado
    rosaProfundo: "#C48A88",
    rosaClaro: "#F8EAE7",
    champagne: "#F2E5D3",
    blanco: "#FFFCFA",
    dorado: "#BE9A5E",
    doradoClaro: "#E7D0A0",
    tinta: "#4B3337",
    suave: "#8C7072",
  },

  portada: {
    foto: "https://images.unsplash.com/photo-1775036190857-58dd37bb686b",
    fotoPosicion: "50% 25%",
  },

  bienvenida:
    "Hay momentos que se esperan toda la vida. Este es uno de ellos, y no sería igual sin ti. Te invito a celebrar conmigo el inicio de una nueva etapa.",

  padres: {
    titulo: "Gracias, papás",
    mensaje:
      "Por cada abrazo, cada desvelo y cada sueño que hicieron suyo. Todo lo que soy empieza en ustedes. Esta noche también es su fiesta.",
    foto: "https://images.unsplash.com/photo-1640827013600-1f5411ec366b",
    nombresPadres: ["Laura Méndez", "Roberto Ríos"],
    padrinos: [
      { rol: "Padrinos de velación", nombres: "Sofía y Javier Treviño" },
      { rol: "Padrinos de anillo", nombres: "Carmen y Luis Ortega" },
    ],
  },

  galeria: [
    { src: "https://images.unsplash.com/photo-1675294292199-aac27f952585", alt: "Valentina junto a la ventana" },
    { src: "https://images.unsplash.com/photo-1774537211395-0377d957cfbc", alt: "Sonrisa de quince" },
    { src: "https://images.unsplash.com/photo-1523693916903-027d144a2b7d", alt: "Ramo de rosas" },
    { src: "https://images.unsplash.com/photo-1675294297325-0b78ef21dbc1", alt: "El vestido" },
    { src: "https://images.unsplash.com/photo-1788062803042-f04654cf02e4", alt: "Vestido de gala y tiara" },
    { src: "https://images.unsplash.com/photo-1675294273352-079770f75a6b", alt: "Retrato en rosa" },
    { src: "https://images.unsplash.com/photo-1705626314108-271620cf1e16", alt: "Las zapatillas" },
  ],

  ceremonia: {
    titulo: "Ceremonia religiosa",
    subtitulo: "Misa de acción de gracias",
    lugar: "Templo de Santa María", // ficticio para la demostración
    hora: "18:00 h",
    direccion: "Dirección por confirmar",
    mapa: "", // pega aquí el enlace de Google Maps del templo
  },

  recepcion: {
    titulo: "Recepción",
    subtitulo: "Cena y baile",
    lugar: "Salón La Ezcondida",
    hora: "21:00 h",
    direccion: "Ubicación oficial por confirmar",
    /* TODO: reemplazar por el enlace oficial de Google Maps del salón. */
    mapa: "https://www.google.com/maps/search/?api=1&query=Sal%C3%B3n%20La%20Ezcondida",
  },

  itinerario: [
    { hora: "18:00", titulo: "Misa de acción de gracias", icono: "church" },
    { hora: "21:00", titulo: "Recepción", icono: "glasses" },
    { hora: "21:45", titulo: "Entrada y vals", icono: "crown" },
    { hora: "22:15", titulo: "Cena", icono: "dinner" },
    { hora: "23:00", titulo: "Brindis y pastel", icono: "cake" },
    { hora: "23:30", titulo: "¡A bailar!", icono: "music" },
  ],

  vestimenta: {
    tipo: "Formal",
    descripcion: "Vestido largo o cocktail · Traje oscuro",
    nota: "El color rosa está reservado para la quinceañera.",
    colores: ["#F2E5D3", "#BE9A5E", "#8FA3B8", "#6E5A7E", "#2E2A30"],
  },

  regalos: {
    titulo: "Sugerencia de regalo",
    intro: "Tu compañía es mi mejor regalo. Si deseas tener un detalle conmigo:",
    opciones: [
      { icono: "mail", nombre: "Lluvia de sobres", detalle: "Habrá un buzón especial en la recepción." },
      /* Datos ficticios. Usa url: "" para ocultar el botón. */
      { icono: "gift", nombre: "Mesa de regalos", detalle: "Número de evento", codigo: "000000", url: "" },
    ],
  },

  rsvp: {
    /* WhatsApp con código de país, sin "+" ni espacios. Ej. "5213312345678".
       Vacío = el invitado elige el contacto (ideal para demostraciones). */
    whatsapp: "",
    fechaLimite: "1 de abril de 2027",
    maxAcompanantes: 3,
  },

  musica: {
    archivo: "assets/audio/vals-de-cristal.mp3",
    titulo: "Vals de cristal",
    autor: "Pieza original · MSTech Digital",
    reproducirAlAbrir: true,
  },

  creditos: {
    texto: "Diseñado y desarrollado por MSTech Digital",
    url: "https://mstech-digital.com",
  },
};
