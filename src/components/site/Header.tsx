import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/isotipo.png.asset.json";
import { Button } from "@/components/ui/button";
import { series } from "@/data/obra";

const nav = [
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
    <Button variant="site" className="h-auto px-0" onClick={toggle} aria-label={dark ? "Modo claro — desactivar modo oscuro" : "Modo oscuro — activar modo oscuro"} aria-pressed={dark}>
      {dark ? "Modo claro" : "Modo oscuro"}
    </Button>
  );
}

function Menu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul className="flex flex-col">
      <li>
        <Link to="/obra" className="nav-link" onClick={onNavigate}>Obra</Link>
        <ul className="pl-4">
          {series.map((s) => (
            <li key={s.slug}>
              <Link to="/obra/$serie" params={{ serie: s.slug }} className="nav-link text-muted-foreground" onClick={onNavigate}>{s.nombre}</Link>
            </li>
          ))}
        </ul>
      </li>
      {nav.map((n) => (
        <li key={n.to}><Link to={n.to} className="nav-link" onClick={onNavigate}>{n.label}</Link></li>
      ))}
      <li className="mt-4"><ThemeToggle /></li>
    </ul>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <header className="sticky top-0 z-40 bg-background lg:fixed lg:inset-y-0 lg:left-0 lg:w-72 lg:overflow-y-auto">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:block lg:px-10 lg:py-12">
        <Link to="/" aria-label="Encarnación Hernández – Inicio" className="flex min-h-11 min-w-0 items-center gap-3 lg:flex-col lg:items-start lg:gap-5" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="" className="logo-mark h-8 w-auto shrink-0 lg:h-auto lg:w-44" />
          <span className="flex min-w-0 flex-col leading-tight"><span className="motto text-lg sm:text-xl lg:text-[1.375rem]">clásica modernidad</span><span className="mt-1 text-xs text-muted-foreground">Encarnación Hernández</span></span>
        </Link>
        <nav aria-label="Navegación principal" className="mt-12 hidden lg:block"><Menu /></nav>
        <Button ref={menuButton} variant="site" className="h-auto px-0 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menú principal" aria-controls="menu-movil" aria-expanded={open}>
          {open ? "Cerrar" : "Menú"}
        </Button>
      </div>
      <nav id="menu-movil" hidden={!open} aria-label="Navegación móvil" className={`px-5 pb-6 lg:hidden ${open ? "block" : "hidden"}`}>
        <Menu onNavigate={() => setOpen(false)} />
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="container-site mt-32 pb-10">
      <p className="flex flex-wrap items-center gap-x-5 text-sm text-muted-foreground">
        <a className="nav-link text-muted-foreground" href="mailto:ehrozas@gmail.com">ehrozas@gmail.com</a>
        <span>Majadahonda, Madrid</span>
        <a className="nav-link text-muted-foreground" href="https://www.linkedin.com/encarnacion-hernandez-rozas" target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="nav-link text-muted-foreground" href="https://www.facebook.com/encarnacion.hernandezrozas" target="_blank" rel="noreferrer">Facebook</a>
        <span>© Encarnación Hernández</span>
      </p>
    </footer>
  );
}
