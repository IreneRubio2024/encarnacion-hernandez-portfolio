import lasRozas from "@/assets/exposicion-las-rozas-cartel.jpg.asset.json";
import mitos from "@/assets/exposicion-mitos-cartel.jpg.asset.json";
import malagaCartel from "@/assets/exposicion-vuelvo-a-malaga-cartel.jpg.asset.json";
import malagaSala from "@/assets/exposicion-vuelvo-a-malaga-sala.jpg.asset.json";

export const exposicionesConImagenes = [
  {
    titulo: "Esculturas y pinturas",
    lugar: "Sala Maruja Mallo, Las Rozas (Madrid)",
    fechas: "5 – 30 de octubre de 2023",
    cartel: lasRozas.url,
  },
  {
    titulo: "Vuelvo a Málaga",
    lugar: "Sala Alfajar, Málaga",
    fechas: "1 de julio – 22 de agosto de 2022",
    cartel: malagaCartel.url,
    sala: malagaSala.url,
  },
  {
    titulo: "Mitos, evocaciones y otras historias",
    lugar: "Sala Aulencia, C.C. La Despernada, Villanueva de la Cañada (Madrid)",
    fechas: "4 de marzo – 2 de abril de 2016",
    cartel: mitos.url,
  },
];

export const otrasExposiciones = [
  { anio: "2019", titulo: "Joyas de Autor", lugar: "Galería Carmen Durango, Valladolid" },
  { anio: "2018", titulo: "Joyas de Autor (con Rosana)", lugar: "Museo de Arte Contemporáneo de Mijas" },
  { anio: "2017", titulo: "Clausura Joyas de Autor (2010–17)", lugar: "Fundación Centro Nacional del Vidrio, La Granja de San Ildefonso" },
];