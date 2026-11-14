import { describe, expect, it } from "vitest";
import { entradasObra, obraPublica, premiosEscultura } from "@/data/obra-presentacion";
import { series } from "@/data/obra";
import oca from "@/assets/entrada-juego-de-la-oca.jpg.asset.json";
import irene from "@/assets/entrada-a-irene.jpg.asset.json";

describe("work-entry image selection", () => {
  it("uses the catalogue photograph of Cabeza roja for sculpture", () => {
    const pieza = series.find((s) => s.slug === "escultura")?.piezas.find((p) => p.titulo === "Cabeza roja");
    expect(pieza?.imagen).toBeTruthy();
    expect(entradasObra.escultura.imagen).toBe(pieza?.imagen);
  });
  it("uses the uploaded Al viento image for jewellery", () => {
    expect(entradasObra["joyas-de-autor"].id).toBe("al-viento");
    expect(entradasObra["joyas-de-autor"].imagen).toBe("/img/boton-joyas-al-viento.jpg");
  });
  it("keeps the new El juego de la oca image", () => {
    expect(entradasObra["obra-grafica"].imagen).toBe(oca.url);
  });
  it("keeps the new A Irene image", () => {
    expect(entradasObra.pintura.imagen).toBe(irene.url);
  });
});

describe("award facts", () => {
  it("orders the five awards newest first", () => {
    expect(premiosEscultura.map((p) => [p.titulo, p.anio])).toEqual([
      ["Niebla", "1990"], ["Cabeza africana", "1989"], ["Máscara III", "1988"], ["Máscara I", "1984"], ["Hoplita", "1982"],
    ]);
  });
  it.each([
    ["niebla", "50 × 30 × 20 cm"],
    ["cabeza-africana", "35 × 25 × 25 cm"],
    ["mascara-iii", "30 × 20 × 15 cm"],
    ["mascara-i", "30 × 20 × 15 cm"],
    ["hoplita", undefined],
  ])("keeps supplied dimensions for %s", (id, medidas) => {
    expect(premiosEscultura.find((p) => p.id === id)?.medidas).toBe(medidas);
  });
  it("uses the clean award photographs from public/img/premios", () => {
    expect(premiosEscultura.filter((p) => p.id !== "hoplita").map((p) => p.imagen)).toEqual(["/img/premios/niebla.jpg", "/img/premios/cabeza-africana.jpg", "/img/premios/mascara-iii.jpg", "/img/premios/mascara-i.jpg"]);
  });
});
describe("public works", () => {
  it("lists the six public works with the years from the biography", () => {
    expect(obraPublica.map((p) => [p.id, p.anio])).toEqual([
      ["busto-navasfrias", "2025"], ["placa-navasfrias", "2025"], ["zambrano-velez", "2007"], ["cabeza-alcala", "1993"], ["santo-domingo", "1982"], ["panteon-navasfrias", undefined],
    ]);
  });
  it("serves every image from public/img/obra-publica", () => {
    for (const p of obraPublica) expect(p.imagen.startsWith("/img/obra-publica/")).toBe(true);
  });
});
