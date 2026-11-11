import baco from "@/assets/baco.jpg.asset.json";
import pulsera from "@/assets/pulsera-2.jpg.asset.json";
import copa from "@/assets/la-copa-de-baco.jpg.asset.json";
import xilo from "@/assets/xilografia-1.jpg.asset.json";

export type Pieza = {
  id: string;
  titulo: string;
  descripcion: string;
  alt?: string;
  imagen?: string;
  anio?: string;
  material?: string;
  tecnica?: string;
  medidas?: string;
  placeholder?: boolean;
};

export type Serie = {
  slug: "escultura" | "joyas-de-autor" | "pintura" | "obra-grafica";
  nombre: string;
  intro: string;
  piezas: Pieza[];
};

const pendiente = (serie: string, n: number): Pieza => ({
  id: `pendiente-${n}`,
  titulo: `Obra pendiente ${n}`,
  descripcion: `Espacio reservado para una próxima pieza de ${serie}. Imagen y datos por añadir.`,
  placeholder: true,
});

export const series: Serie[] = [
  {
    slug: "escultura",
    nombre: "Escultura",
    intro: "Bronce a la cera perdida, barro y piedra. Cada pieza se funde una sola vez.",
    piezas: [
      {
        id: "baco",
        titulo: "Baco",
        descripcion: "Bronce adquirido por el Museo del Vino de Peñafiel (Valladolid) en 2000.",
        alt: "Baco, escultura en bronce de Encarnación Hernández, 40 × 35 × 15 cm.",
        imagen: baco.url,
        material: "Bronce",
        tecnica: "Fundición a la cera perdida",
        medidas: "40 × 35 × 15 cm",
      },
      pendiente("escultura", 1),
      pendiente("escultura", 2),
    ],
  },
  {
    slug: "joyas-de-autor",
    nombre: "Joyas de autor",
    intro: "La joya como escultura: piezas concebidas para llevarse puestas.",
    piezas: [
      {
        id: "pulsera-2",
        titulo: "Pulsera 2",
        descripcion: "Pulsera de plata con rostros y espirales fundidos; cada eslabón, una pequeña escultura.",
        alt: "Pulsera 2, pulsera de plata con rostros y espirales fundidos; cada eslabón, una pequeña escultura.",
        imagen: pulsera.url,
        material: "Plata",
        tecnica: "Fundición",
      },
      pendiente("joyas de autor", 1),
      pendiente("joyas de autor", 2),
    ],
  },
  {
    slug: "pintura",
    nombre: "Pintura",
    intro: "Color y materia sobre lienzo.",
    piezas: [
      {
        id: "la-copa-de-baco",
        titulo: "La copa de Baco",
        descripcion: "Acrílico sobre lienzo.",
        alt: "La copa de Baco, pintura acrílica sobre lienzo de Encarnación Hernández, 43 × 43 cm.",
        imagen: copa.url,
        material: "Acrílico sobre lienzo",
        medidas: "43 × 43 cm",
      },
      pendiente("pintura", 1),
      pendiente("pintura", 2),
    ],
  },
  {
    slug: "obra-grafica",
    nombre: "Obra gráfica",
    intro: "Grabado y estampación.",
    piezas: [
      {
        id: "xilografia-1",
        titulo: "Xilografía 1",
        descripcion: "Grabado en madera.",
        alt: "Xilografía 1, grabado en madera de Encarnación Hernández.",
        imagen: xilo.url,
        tecnica: "Xilografía",
      },
      pendiente("obra gráfica", 1),
      pendiente("obra gráfica", 2),
    ],
  },
];

export const getSerie = (slug: string) => series.find((s) => s.slug === slug);
