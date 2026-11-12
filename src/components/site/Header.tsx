import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import logo from "@/assets/isotipo.png.asset.json";

const nav = [
  { to: "/obra", label: "obra" },
  { to: "/exposiciones", label: "exposiciones" },
  { to: "/textos", label: "textos" },
  { to: "/actualidad", label: "actualidad" },
  { to: "/la-artista", label: "la artista" },
  { to: "/contacto", label: "contacto" },
] as const;

function Menu({ onNavigate, className = "" }: { onNavigate?: () => void; className?: string }) {
  return (
    <ul className={className}>
      {nav.map((n) => (
        <li key={n.to}><Link to={n.to} className="nav-link" activeOptions={{ exact: false, includeHash: false, includeSearch: false }} activeProps={{ "aria-current": "page" }} inactiveProps={{ "aria-current": undefined }} onClick={onNavigate}>{n.label}</Link></li>
      ))}
    </ul>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.classList.contains("dark")); }, []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("tema", next ? "oscuro" : "claro"); } catch { /* sin almacenamiento */ }
    setDark(next);
  };
  return (
    <button type="button" onClick={toggle} className="nav-link inline-flex min-h-11 min-w-11 items-center justify-center" aria-label={dark ? "modo claro" : "modo oscuro"}>
      {dark ? <Sun aria-hidden="true" size={18} strokeWidth={1.75} /> : <Moon aria-hidden="true" size={18} strokeWidth={1.75} />}
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); menuButton.current?.focus(); } };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="mx-auto flex max-w-[96rem] items-center justify-between gap-4 min-[1440px]:gap-12 px-5 py-5 md:px-16 md:py-8">
        <Link to="/" aria-label="Encarnación Hernández – Inicio" className="flex min-w-0 items-center gap-3 sm:gap-4 min-[1440px]:shrink-0" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="" className="intro logo-mark h-7 w-auto shrink-0 min-[480px]:h-10 sm:h-[52px]" />
          <span className="brand-name min-w-0">Encarnación Hernández</span>
        </Link>
        <div className="flex shrink-0 items-center gap-2 min-[1440px]:gap-4">
        <nav aria-label="Navegación principal" className="hidden min-[1440px]:block"><Menu className="flex gap-5 whitespace-nowrap" /></nav>
        <ThemeToggle />
        <button ref={menuButton} type="button" className="nav-link min-[1440px]:hidden" onClick={() => setOpen(!open)} aria-label="Menú principal" aria-controls="menu-movil" aria-expanded={open}>
          {open ? "cerrar" : "menú"}
        </button>
        </div>
      </div>
      <nav id="menu-movil" hidden={!open} aria-label="Navegación móvil" className="w-full px-5 pb-6 md:px-16 min-[1440px]:hidden">
        <Menu className="flex flex-col" onNavigate={() => setOpen(false)} />
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="container-site mx-auto mt-32 pb-10">
      <p className="flex flex-wrap items-center gap-x-5 text-sm text-muted-foreground">
        <a className="nav-link text-muted-foreground" href="mailto:ehrozas@gmail.com">ehrozas@gmail.com</a>
        <span>majadahonda, madrid</span>
        <a className="nav-link text-muted-foreground" href="https://www.linkedin.com/encarnacion-hernandez-rozas" target="_blank" rel="noreferrer">linkedin</a>
        <a className="nav-link text-muted-foreground" href="https://www.facebook.com/encarnacion.hernandezrozas" target="_blank" rel="noreferrer">facebook</a>
        <span>© encarnación hernández</span>
      </p>
    </footer>
  );
}
