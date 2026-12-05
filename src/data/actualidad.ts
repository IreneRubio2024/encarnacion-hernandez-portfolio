// Actualidad = eventos del año en curso + recientes del año anterior + proyectos inmediatos.
// Exposiciones más antiguas van en src/data/exposiciones.ts. Dentro de cada grupo, lo más reciente primero.
export type GrupoActualidad = "en-curso" | "recientes" | "proyectos";
export type Noticia = {
  grupo: GrupoActualidad;
  fecha: string;
  titulo: string;
  texto: string;
  imagenes?: { src: string; alt: string }[];
};

export const gruposActualidad: GrupoActualidad[] = ["en-curso", "recientes", "proyectos"];

export const actualidad: Noticia[] = [
  {
    grupo: "en-curso",
    fecha: "2026",
    titulo: "400 años de villazgo",
    texto: "exposición colectiva en la casa de cultura la despernada, villanueva de la cañada (madrid), con la escultura «caballero – a marino marini», bronce sobre platina de hierro, 28 × 37,5 × 8,3 cm.",
    imagenes: [
      { src: "/img/escultura/caballero.jpg", alt: "Caballero – A Marino Marini, jinete a caballo en bronce sobre un arco de platina de hierro" },
      { src: "/img/actualidad/villazgo-catalogo.jpg", alt: "Catálogo de la exposición abierto por la página de la escultura Caballero" },
      { src: "/img/actualidad/villazgo-sala.jpg", alt: "Vista de la sala de exposiciones con la escultura Caballero en primer término y obras colgadas en la pared" },
    ],
  },
  { grupo: "recientes", fecha: "septiembre 2025", titulo: "artistas docentes", texto: "exposición colectiva en el centro cultural nuestra señora del carmen, antigua azucarera de torre del mar (málaga), con una cabeza femenina en bronce." },
  { grupo: "recientes", fecha: "2025", titulo: "retrato del doctor hernández", texto: "retrato en bronce de su padre para el homenaje del ayuntamiento de navasfrías (salamanca)." },
  { grupo: "proyectos", fecha: "2027", titulo: "la generación del 77", texto: "exposición colectiva por el 50 aniversario de la promoción de bellas artes de 1977, en la sala de cultura del ayuntamiento de majadahonda (madrid)." },
  { grupo: "proyectos", fecha: "2027", titulo: "50 años de actividad artística de encarnación hernández", texto: "exposición individual retrospectiva en la sala de cultura de la diputación de palencia." },
];
