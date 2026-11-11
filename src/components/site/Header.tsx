import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/isotipo.png.asset.json";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/", label: "Inicio" },
  { to: "/obra", label: "Obra" },
  { to: "/exposiciones", label: "Exposiciones" },
  { to: "/la-artista", label: "La artista" },
  { to: "/trayectoria", label: "Trayectoria" },
  { to: "/contacto", label: "Contacto" },
] as const;

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("tema", next ? "oscuro" : "claro"); } catch {}
  };
  return (
    <Button variant="site" onClick={toggle} aria-label={dark ? "Modo claro — desactivar modo oscuro" : "Modo oscuro — activar modo oscuro"} aria-pressed={dark}>
      {dark ? "Modo claro" : "Modo oscuro"}
    </Button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const isHome = useRouterState({ select: (r) => r.location.pathname }) === "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => {
      const hero = document.getElementById("inicio-hero");
      setScrolled(!hero || hero.getBoundingClientRect().bottom <= 76);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [isHome]);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  const floating = isHome && !scrolled && !open;
  return (
    <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${floating ? "header-floating border-transparent bg-transparent" : "border-border bg-background/85 backdrop-blur-md"}`}>
      <div className="container-site grid min-h-[76px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3">
        <Link to="/" aria-label="Encarnación Hernández — Inicio" className="flex min-h-11 min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="" className="logo-mark h-6 w-auto shrink-0 sm:h-8 lg:h-12" />
          <span className="min-w-0 font-display text-lg leading-tight sm:text-2xl lg:truncate lg:text-3xl">Encarnación Hernández</span>
        </Link>
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 xl:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="nav-link" activeOptions={{ exact: n.to === "/" }}>{n.label}</Link>
          ))}
          <ThemeToggle />
        </nav>
        <Button ref={menuButton} variant="site" className="xl:hidden" onClick={() => setOpen(!open)} aria-label="Menú principal" aria-controls="menu-movil" aria-expanded={open}>
          {open ? "Cerrar" : "Menú"}
        </Button>
      </div>
        <nav id="menu-movil" hidden={!open} aria-label="Navegación móvil" className={`container-site flex-col gap-4 border-t border-border py-6 xl:hidden ${open ? "flex" : "hidden"}`}>
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="flex min-h-11 items-center font-display text-3xl" activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-primary" }} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
          <div><ThemeToggle /></div>
        </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border">
      <div className="container-site flex flex-col gap-4 py-10 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>© Encarnación Hernández · Majadahonda, Madrid</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a className="nav-link" href="mailto:ehrozas@gmail.com">ehrozas@gmail.com</a>
          <a className="nav-link" href="https://www.linkedin.com/encarnacion-hernandez-rozas" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="nav-link" href="https://www.facebook.com/encarnacion.hernandezrozas" target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
