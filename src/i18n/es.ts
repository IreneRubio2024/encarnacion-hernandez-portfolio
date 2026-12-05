// Textos en español: la interfaz está aquí; el contenido largo vive en src/data/*.
import { series } from "@/data/obra";
import { trayectoria } from "@/data/trayectoria";
import { actualidad } from "@/data/actualidad";
import { exposicionesConImagenes, otrasExposiciones } from "@/data/exposiciones";

export const ui = {
  noExiste: { title: "Página no encontrada · Encarnación Hernández", heading: "Esta página no existe", text: "Puede que el enlace esté mal escrito o que la página se haya movido.", link: "volver al inicio →" },
  nav: { inicio: "portada", obra: "obra", exposiciones: "exposiciones", textos: "textos", actualidad: "actualidad", artista: "la artista", contacto: "contacto" },
  header: {
    home: "Encarnación Hernández – Inicio", mainNav: "Navegación principal", mobileNav: "Navegación móvil", menuLabel: "Menú principal",
    menu: "menú", close: "cerrar", dark: "modo oscuro", light: "modo claro", switchTo: "view in English",
  },
  skip: "Saltar al contenido",
  meta: {
    home: { title: "Encarnación Hernández — Escultora, orfebre y pintora", description: "Clásica modernidad: escultura en bronce a la cera perdida, joyas de autor, pintura y obra gráfica.", og: "Clásica modernidad. Escultura en bronce, joyas de autor, pintura y obra gráfica." },
    obra: { title: "Obra — Encarnación Hernández", description: "Escultura, joyas de autor, pintura y obra gráfica de Encarnación Hernández.", og: "Cuatro series: escultura, joyas de autor, pintura y obra gráfica." },
    obraIndex: { title: "Catálogo de obra — Encarnación Hernández", description: "Escultura, joyas de autor, pintura y obra gráfica de Encarnación Hernández.", og: "Cuatro series: escultura, joyas de autor, pintura y obra gráfica." },
    serieMissing: "Serie no disponible", serieMissingDesc: "Serie no encontrada.",
    exposiciones: { title: "Exposiciones — Encarnación Hernández", description: "Exposición destacada, exposiciones recientes y vistas de sala de Encarnación Hernández.", og: "Retrospectiva en el Rectorado de la Universidad de Málaga y exposiciones recientes." },
    textos: { title: "Textos — Encarnación Hernández", description: "Textos críticos sobre la obra de Encarnación Hernández, de Rosario Camacho Martínez y otros autores.", og: "«Es en la escultura donde su voluntad se afirma.» Rosario Camacho Martínez." },
    actualidad: { title: "Actualidad — Encarnación Hernández", description: "Proyectos y exposiciones recientes de Encarnación Hernández.", og: "Proyectos en curso y exposiciones recientes." },
    artista: { title: "La artista — Encarnación Hernández", description: "Escultora nacida en Casillas de Flores (Salamanca), licenciada en Escultura por Bellas Artes de San Fernando.", og: "Bronce, barro, piedra, vidrio y joyas de autor." },
    contacto: { title: "Contacto — Encarnación Hernández", description: "Contacta con Encarnación Hernández. Majadahonda, Madrid.", og: "Escríbeme a ehrozas@gmail.com." },
    trayectoria: { title: "Trayectoria — Encarnación Hernández", description: "Formación, premios y exposiciones de Encarnación Hernández.", og: "Formación, premios y exposiciones." },
  },
  home: {
    h1: "Encarnación Hernández", heroLabel: "A Núñez Solé", heroAlt: "A Núñez Solé, máscara de bronce",
    lema: "Lema", statement: ["la clásica modernidad", "de encarnación hernández"],
    obra: "obra", textos: "textos", actualidad: "actualidad", expo: "exposiciones", artista: "la artista",
    cita: "Es en la escultura donde su voluntad se afirma.", citaOriginal: "",
    leerTextos: "leer textos →", verActualidad: "ver toda la actualidad →", verExpos: "ver exposiciones →", conocer: "conocer a la artista →",
    cartelAlt: (t: string) => `Cartel de la exposición «${t}»`,
    carteles: [
      { titulo: "esculturas y pinturas", lugar: "las rozas · 2023" },
      { titulo: "vuelvo a málaga", lugar: "sala alfajar, málaga · 2022" },
      { titulo: "mitos, evocaciones y otras historias", lugar: "villanueva de la cañada · 2016" },
    ],
    estudioAlt: "Encarnación Hernández trabajando en una cabeza de escayola en su estudio, 2008",
    bio: "Nacida en Casillas de Flores (Salamanca), se licenció en Escultura en 1977 por la Facultad de Bellas Artes de San Fernando de Madrid. Trabaja el bronce mediante la fundición a la cera perdida, el barro y la piedra.",
    paisajeAlt:
      "Paisaje de invierno: pintura apaisada de campos verdes y un río turquesa bajo un cielo violeta, con árboles desnudos",
    contacta: "contacta con encarnación →",
    contactaNota: "encargos, exposiciones o cualquier consulta sobre su obra.",
  },
  obra: { h1: "obra", seriesNav: "Series de obra", premios: "premios", anioPremio: "Año del premio", bronce: "Bronce",
    premiosTextos: {
      niebla: { premio: 'Primer premio de escultura "Mariano Benlliure" 1989 de la Villa de Madrid.', alt: "Niebla, cabeza de bronce alargada sobre un vástago, ligeramente de perfil" },
      "cabeza-africana": { premio: 'Finalista en el "II Premio de Escultura Boceto", Galería Veiga, Madrid.', alt: "Cabeza africana, rostro de bronce con pátina verdosa y cabello rugoso" },
      "mascara-iii": { premio: 'Primer accésit en el "XII Certamen Nacional de Escultura", Galería Casarrublos, Caja Madrid.', alt: "Máscara III, rostro de bronce rojizo con borde superior rugoso" },
      "mascara-i": { premio: 'Medalla de plata en el "XXII Certamen Nacional de Arte", Caja de Ahorros de Guadalajara.', alt: "Máscara I, rostro de bronce con la boca entreabierta" },
      hoplita: { premio: 'Segundo premio en la "I Bienal de la Universidad Politécnica" de Madrid.', alt: "Hoplita, cabeza de rostro alargado sobre una peana de madera" },
    },
    enEstaPagina: "En esta página", obraPublica: "obra pública y encargos", anioObra: "Año",
    obraPublicaTextos: {
      "busto-navasfrias": { titulo: "Busto homenaje al Doctor Tomás Hernández Gómez", lugar: "Ayuntamiento de Navasfrías (Salamanca).", alt: "Busto de bronce de un hombre mayor sobre un pedestal de granito con placa, ante una pared de ladrillo" },
      "placa-navasfrias": { titulo: "Placa conmemorativa", lugar: "Homenaje al Doctor Tomás Hernández Gómez, Ayuntamiento de Navasfrías (Salamanca).", alt: "Placa de bronce con un rostro dibujado, el texto del homenaje y el escudo de Navasfrías" },
      "zambrano-velez": { titulo: "Monumento a Blas y María Zambrano", lugar: "Grupo escultórico, encargo del Ayuntamiento de Vélez-Málaga y la Fundación María Zambrano.", alt: "Grupo de bronce de Blas Zambrano, de pie, sosteniendo en brazos a su hija María de bebé, bajo un naranjo en una plaza de Vélez-Málaga" },
      "cabeza-alcala": { titulo: "Cabeza de mujer", lugar: "Escultura donada al Museo de Escultura al Aire Libre de Alcalá de Henares (Madrid).", alt: "Cabeza de mujer, escultura monumental de cabeza alargada sobre un pedestal oscuro en una calle de Alcalá de Henares" },
      "santo-domingo": { titulo: "Santo Domingo", lugar: "Imagen para el Colegio de las Madres Dominicas de Palencia.", alt: "Figura de Santo Domingo con hábito y los brazos abiertos" },
      "panteon-navasfrias": { titulo: "Panteón familiar", lugar: "Navasfrías (Salamanca).", alt: "Relieve de una figura de espaldas con un ramo de flores, en piedra oscura" },
    },
    entradasAlt: { "cabeza-roja": "Cabeza roja, cabeza femenina de bronce con pátina rojiza y moño, en tres cuartos", "al-viento": "Al viento, joya con rostro de perfil y cabello al viento sobre fondo oscuro", "juego-de-la-oca": "El juego de la oca, rostro dibujado con pendientes en espiral y el número 48", "a-irene": "A Irene, retrato con tocado gris sobre fondo azul y verde" },
  },
  gallery: { detalle: (t: string) => `Ver detalle de ${t}`, anio: "Año", material: "Material", tecnica: "Técnica", medidas: "Medidas", porAnadir: "Por añadir", pendiente: "Imagen pendiente" },
  expo: {
    h1: "exposiciones", destacada: "exposición destacada", titulo: "esculturas, pinturas y joyas",
    lugar: "sala de exposiciones del rectorado de la universidad de málaga", fechas: "4 – 30 de julio de 2008",
    descripcion: "exposición individual retrospectiva con pintura, escultura en bronce y vidrio, y joyas de autor en plata. cerró el ciclo de exposiciones dedicado a artistas vinculados a la axarquía.",
    catalogoAlt: "Portada del catálogo de la exposición «Esculturas, pinturas y joyas», con una cabeza femenina de terracota",
    cita: "«La artista nos ofrece la posibilidad de pensar al sujeto desde diversos ángulos»", citaFuente: "El Punto de las Artes, agosto de 2008",
    videoTitle: "Documental de la exposición de Encarnación Hernández en el Rectorado de la Universidad de Málaga, 2008",
    videoCaption: "documental · centro de tecnología de la imagen, universidad de málaga, 2008",
    fotosRectorado: [
      "Fachada del Rectorado de la Universidad de Málaga con el cartel de la exposición",
      "Sala de la exposición con pinturas y bronces",
      "Vista general de la sala de exposiciones",
      "Cabezas de bronce sobre peanas ante la muralla",
      "Detalle de la Sala de la Muralla",
      "Cabeza de bronce",
      "Máscara de bronce",
      "Joyas de plata en vitrina",
    ],
    ampliar: (a: string) => `Ampliar: ${a}`, flechas: "Usa las flechas izquierda y derecha para ver las demás fotos.",
    recientes: "Exposiciones recientes", cartelAlt: (t: string) => `Cartel de la exposición «${t}»`,
    salaAlt: "Vista panorámica de la exposición «Vuelvo a Málaga» en Sala Alfajar",
    vistas: "Vistas de sala", vista: "Vista de sala", ampliarVista: (n: number) => `Ampliar vista de sala ${n}`,
    vistaAlt: "Vista de sala de una exposición de Encarnación Hernández con esculturas y pinturas",
    todas: "Ver todas las exposiciones desde 1982",
  },
  textos: {
    h1: "textos", palenciaCargo: "presidenta de la Real Academia de Bellas Artes de San Telmo, Málaga · texto para la exposición de Palencia, 2025",
    abrir: "leer texto completo", cerrar: "cerrar texto", original: "", traduccion: "", leerTraduccion: "", cerrarTraduccion: "",
  },
  actualidad: { h1: "actualidad", grupos: { "en-curso": "en curso", recientes: "recientes", proyectos: "próximos proyectos" } },
  artista: {
    retratoAlt: "Encarnación Hernández trabajando en un relieve clásico durante su formación en Madrid",
    retratoCap: "Trabajando en un relieve clásico durante su formación en Madrid.",
    titulo: "La materia como forma de expresión",
    verTrayectoria: "ver trayectoria completa →", verTrayectoriaNota: "nota biográfica, formación, premios, colecciones y exposiciones",
    bio: [
      "Nacida en Casillas de Flores (Salamanca), se licenció en Escultura en 1977 por la Facultad de Bellas Artes de San Fernando de Madrid.",
      "Trabaja el bronce mediante la fundición a la cera perdida, el barro y la piedra. Desde el año 2000 trabaja también el vidrio, oficio que aprendió en la Real Fábrica de Cristales de La Granja.",
      "Sus joyas de autor nacen de su tesis doctoral, «La joya como escultura»: cada joya es una escultura hecha para llevarse puesta.",
      "Desde hace más de veinte años está vinculada a la comarca de la Axarquía, en Málaga, donde sigue exponiendo y trabajando hoy.",
    ],
    taller: "El taller", tallerFrase: "Abrir el horno. Acabar la pieza fundida. Romper el molde: el único momento en que se ve si ha salido.",
    estudioAlt: "Encarnación Hernández trabajando en una cabeza de escayola en su estudio, 2008",
    fotos: [
      { cap: "Abriendo el horno", alt: "Abriendo el horno de fundición a la cera perdida" },
      { cap: "Acabado", alt: "Acabado de una pieza recién fundida" },
      { cap: "Rompiendo el molde", alt: "Rompiendo el molde para liberar la pieza fundida" },
    ],
  },
  contacto: { titulo: "Hablemos", ubicacion: "Ubicación", lugar: "Majadahonda, Madrid, España", redes: "Redes" },
  trayectoria: { h1: "trayectoria", volver: "← la artista" },
};

export type Ui = typeof ui;

export const contenido = { series, trayectoria, actualidad, exposicionesConImagenes, otrasExposiciones };
