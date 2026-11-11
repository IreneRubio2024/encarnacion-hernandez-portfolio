import { describe, expect, it } from "vitest";
import { agruparPorDecada } from "@/data/trayectoria";

describe("Exhibition chronology", () => {
  it("groups entries by decade with the most recent decades and years first", () => {
    const grupos = agruparPorDecada([
      { anio: "1984", texto: "a" },
      { anio: "2020", texto: "b" },
      { anio: "2010", texto: "c" },
      { anio: "2023", texto: "d" },
      { anio: "2019", texto: "e" },
      { anio: "2000", texto: "f" },
      { anio: "1999", texto: "g" },
    ]);
    expect(grupos.map((grupo) => grupo.decada)).toEqual([2020, 2010, 2000, 1990, 1980]);
    expect(grupos[0]?.filas.map((fila) => fila.anio)).toEqual(["2023", "2020"]);
    expect(grupos[1]?.filas.map((fila) => fila.anio)).toEqual(["2019", "2010"]);
    expect(grupos.flatMap((grupo) => grupo.filas)).toHaveLength(7);
  });
});