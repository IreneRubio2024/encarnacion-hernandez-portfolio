import { describe, expect, it } from "vitest";
import { browserLang, langFromPath, pathInLang } from "@/i18n/lang";
import { contentFor } from "@/i18n";
import { series } from "@/data/obra";
import { trayectoria } from "@/data/trayectoria";

describe("language versions", () => {
  it("serves Spanish at / and English under /en/", () => {
    expect(langFromPath("/obra")).toBe("es");
    expect(langFromPath("/en/obra")).toBe("en");
    expect(langFromPath("/en")).toBe("en");
  });
  it("keeps the visitor on the same page when switching", () => {
    expect(pathInLang("/obra/escultura", "en")).toBe("/en/obra/escultura");
    expect(pathInLang("/en/textos", "es")).toBe("/textos");
    expect(pathInLang("/", "en")).toBe("/en/");
    expect(pathInLang("/en/", "es")).toBe("/");
  });
  it("uses English on first visit unless the browser language is Spanish", () => {
    expect(browserLang(["es-ES"])).toBe("es");
    expect(browserLang(["en-GB", "es"])).toBe("en");
    expect(browserLang(["sv"])).toBe("en");
  });
  it("translates every artwork's alt text but keeps titles in Spanish", () => {
    const en = contentFor("en").series.flatMap((s) => s.piezas);
    const es = series.flatMap((s) => s.piezas);
    en.forEach((p, i) => {
      expect(p.titulo).toBe(es[i]!.titulo);
      if (es[i]!.alt) expect(p.alt).not.toBe(es[i]!.alt);
    });
  });
  it("has the same career structure in both languages", () => {
    const en = contentFor("en").trayectoria;
    expect(en.map((s) => s.filas.length)).toEqual(trayectoria.map((s) => s.filas.length));
    expect(en.map((s) => s.etapas.map((e) => e.filas.length))).toEqual(trayectoria.map((s) => s.etapas.map((e) => e.filas.length)));
  });
});
