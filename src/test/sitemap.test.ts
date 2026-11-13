import { describe, expect, it } from "vitest";
import { buildSitemap, paginasPublicas } from "@/lib/sitemap";
import { SITE_URL } from "@/lib/site";
import { series } from "@/data/obra";

describe("sitemap", () => {
  const xml = buildSitemap();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  it("lists every public page in Spanish and English", () => {
    for (const p of ["/", "/obra", "/exposiciones", "/textos", "/actualidad", "/la-artista", "/trayectoria", "/contacto", ...series.map((s) => `/obra/${s.slug}`)]) {
      expect(locs).toContain(`${SITE_URL}${p}`);
      expect(locs).toContain(`${SITE_URL}${p === "/" ? "/en/" : `/en${p}`}`);
    }
    expect(locs).toHaveLength(paginasPublicas().length * 2);
  });
  it("adds es, en and x-default alternates to every entry", () => {
    expect(xml.match(/hreflang="x-default"/g)).toHaveLength(locs.length);
  });
});
