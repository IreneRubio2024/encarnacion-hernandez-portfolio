import { describe, expect, it } from "vitest";
import { exposicionesConImagenes, otrasExposiciones } from "@/data/exposiciones";

describe("Exhibition updates", () => {
  it("keeps the three supplied date ranges in newest-first order", () => {
    expect(exposicionesConImagenes.map((e) => e.fechas)).toEqual([
      "5 – 30 de octubre de 2023",
      "1 de julio – 22 de agosto de 2022",
      "4 de marzo – 2 de abril de 2016",
    ]);
  });

  it("updates Vuelvo a Málaga instead of retaining a duplicate entry", () => {
    const entries = [...exposicionesConImagenes, ...otrasExposiciones];
    expect(entries.filter((e) => e.titulo === "Vuelvo a Málaga")).toHaveLength(1);
    expect(new Set(entries.map((e) => e.titulo)).size).toBe(entries.length);
  });
});