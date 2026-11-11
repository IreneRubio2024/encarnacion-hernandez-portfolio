import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logo from "@/assets/isotipo.png.asset.json";

const nav = [
  { to: "/", label: "Inicio" },
  { to: "/obra", label: "Obra" },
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
    <button onClick={toggle} className="btn-ghost-sm" aria-label="Cambiar tema">
      {dark ? "Modo claro" : "Modo oscuro"}
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const isHome = useRouterState({ select: (r) => r.location.pathname }) === "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.85);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const floating = isHome && !scrolled && !open;
  return (
    <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${floating ? "header-floating border-transparent bg-transparent" : "border-border bg-background/85 backdrop-blur-md"}`}>
      <div className="container-site grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="Isotipo de Encarnación Hernández" className="logo-mark h-8 w-auto shrink-0" />
          <span className="truncate font-display text-xl">Encarnación Hernández</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="nav-link" activeOptions={{ exact: n.to === "/" }}>{n.label}</Link>
          ))}
          <ThemeToggle />
        </nav>
        <button className="btn-ghost-sm lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>
      {open && (
        <nav className="container-site flex flex-col gap-4 border-t border-border py-6 lg:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="font-display text-3xl" activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-primary" }} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
          <div><ThemeToggle /></div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border">
      <div className="container-site flex flex-col gap-4 py-10 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>© Encarnación Hernández · Majadahonda, Madrid</p>
        <div className="flex gap-6">
          <a className="nav-link" href="mailto:ehrozas@gmail.com">ehrozas@gmail.com</a>
          <a className="nav-link" href="https://www.linkedin.com/encarnacion-hernandez-rozas" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="nav-link" href="https://www.facebook.com/encarnacion.hernandezrozas" target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
