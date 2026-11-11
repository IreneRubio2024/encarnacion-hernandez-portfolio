import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Reveal } from "@/components/site/Reveal";

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("Reduced motion", () => {
  it("bypasses viewport animation when prefers-reduced-motion is reduce", () => {
    const media = vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addListener: vi.fn(), removeListener: vi.fn(),
      addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
    });
    const observer = vi.fn();
    vi.stubGlobal("IntersectionObserver", observer);
    render(<Reveal><p>Contenido</p></Reveal>);
    expect(media).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
    expect(observer).not.toHaveBeenCalled();
  });
});