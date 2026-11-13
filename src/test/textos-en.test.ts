import { describe, expect, it } from "vitest";
import { textoPalencia, textosCriticos } from "@/data/textos";
import { palencia, textos } from "@/i18n/textos.en";

describe("English translations of the critical texts", () => {
  it("translate every text with the same paragraphs", () => {
    expect(palencia.parrafos).toHaveLength(textoPalencia.parrafos.length);
    for (const t of textosCriticos) {
      expect(textos[t.titulo]?.parrafos.length, t.titulo).toBe(t.parrafos.length);
    }
  });
  it("keep every poem line break", () => {
    for (const t of textosCriticos.filter((x) => x.poema)) {
      t.parrafos.forEach((p, i) => expect(textos[t.titulo]?.parrafos[i]?.split("\n").length, t.titulo).toBe(p.split("\n").length));
    }
  });
});
