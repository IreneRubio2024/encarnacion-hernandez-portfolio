import niebla from "@/assets/premio-niebla.jpg.asset.json";
import africana from "@/assets/premio-cabeza-africana.jpg.asset.json";
import mascaraIII from "@/assets/premio-mascara-iii.jpg.asset.json";
import mascaraI from "@/assets/premio-mascara-i.jpg.asset.json";
import hoplita from "@/assets/premio-hoplita.jpg.asset.json";
import cabezaRoja from "@/assets/cabeza-roja.jpg.asset.json";
// Al viento: reframed 4:5 on graphite (#2e2c2a), served from public/img.
const alViento = { url: "/img/boton-joyas-al-viento.jpg" };
import oca from "@/assets/entrada-juego-de-la-oca.jpg.asset.json";
import irene from "@/assets/entrada-a-irene.jpg.asset.json";

// Presentation assets do not replace the catalogue's reviewed artwork records.
export const premiosEscultura = [
  { id: "niebla", titulo: "Niebla", anio: "1990", imagen: niebla.url, width: 250, height: 330, medidas: "50 × 30 × 20 cm" },
  { id: "cabeza-africana", titulo: "Cabeza africana", anio: "1989", imagen: africana.url, width: 1561, height: 1600, medidas: "35 × 25 × 25 cm" },
  { id: "mascara-iii", titulo: "Máscara III", anio: "1988", imagen: mascaraIII.url, width: 250, height: 330, medidas: "30 × 20 × 15 cm" },
  { id: "mascara-i", titulo: "Máscara I", anio: "1984", imagen: mascaraI.url, width: 250, height: 330, medidas: "30 × 20 × 15 cm" },
  { id: "hoplita", titulo: "Hoplita", anio: "1982", imagen: hoplita.url, width: 614, height: 870, medidas: undefined },
];

export const entradasObra = {
  escultura: { imagen: cabezaRoja.url, id: "cabeza-roja" },
  "joyas-de-autor": { imagen: alViento.url, id: "al-viento" },
  "obra-grafica": { imagen: oca.url, id: "juego-de-la-oca" },
  pintura: { imagen: irene.url, id: "a-irene" },
} as const;

// Public works and commissions (facts from the reviewed biography in src/data/trayectoria.ts).
// Images live in public/img/obra-publica so they travel with the repository.
export const obraPublica = [
  { id: "busto-navasfrias", anio: "2025", imagen: "/img/obra-publica/busto-homenaje-navasfrias.jpg", width: 1200, height: 1600, bronce: true },
  { id: "placa-navasfrias", anio: "2025", imagen: "/img/obra-publica/placa-conmemorativa-navasfrias.jpg", width: 1054, height: 1406, bronce: false },
  { id: "cabeza-alcala", anio: "1993", imagen: "/img/obra-publica/cabeza-de-mujer-alcala.jpg", width: 1025, height: 1366, bronce: false },
  { id: "santo-domingo", anio: "1982", imagen: "/img/obra-publica/santo-domingo-palencia.jpg", width: 271, height: 375, bronce: false },
  { id: "panteon-navasfrias", anio: undefined, imagen: "/img/obra-publica/panteon-familiar-navasfrias.jpg", width: 275, height: 283, bronce: false },
] as const;
