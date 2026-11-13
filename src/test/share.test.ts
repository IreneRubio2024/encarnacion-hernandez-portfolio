import { describe, expect, it } from "vitest";
import { seo } from "@/i18n";
import { SITE_URL, shareImages } from "@/lib/site";

const get = (h: ReturnType<typeof seo>, k: string) => h.meta.find((m) => ("property" in m ? m.property : "name" in m ? m.name : "") === k)?.content as string;

describe("link previews", () => {
  it("builds og:url and og:image as absolute URLs from SITE_URL", () => {
    const h = seo("en", "/exposiciones", { title: "t", description: "d", image: shareImages.catalogo("en") });
    expect(get(h, "og:url")).toBe(`${SITE_URL}/en/exposiciones`);
    expect(get(h, "og:image").startsWith(`${SITE_URL}/`)).toBe(true);
    expect(get(h, "og:locale")).toBe("en_GB");
  });
  it("uses the Baco sculpture for the sculpture series", () => {
    expect(shareImages.serie("es", "escultura").url).toMatch(/baco\.jpg$/);
  });
});

describe("share card", () => {
  it("uses a 1200x630 card per language", () => {
    const es = shareImages.tarjeta("es"), en = shareImages.tarjeta("en");
    expect([es.width, es.height]).toEqual([1200, 630]);
    expect(es.url).toMatch(/compartir-es\.jpg$/);
    expect(en.url).toMatch(/compartir-en\.jpg$/);
  });
});
