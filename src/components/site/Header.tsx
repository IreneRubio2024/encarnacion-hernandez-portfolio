import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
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
        <li key={n.to}><Link to={n.to} className="nav-link" onClick={onNavigate}>{n.label}</Link></li>
      ))}
    </ul>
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
      <div className="mx-auto flex max-w-[80rem] items-center justify-between gap-6 px-5 py-5 md:px-16 md:py-8">
        <Link to="/" aria-label="Encarnación Hernández – Inicio" className="flex min-w-0 items-center gap-4" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="" className="intro h-[52px] w-auto shrink-0" />
          <span className="brand-name hidden sm:inline">Encarnación Hernández</span>
        </Link>
        <nav aria-label="Navegación principal" className="hidden lg:block"><Menu className="flex gap-4 xl:gap-5 whitespace-nowrap" /></nav>
        <button ref={menuButton} type="button" className="nav-link lg:hidden" onClick={() => setOpen(!open)} aria-label="Menú principal" aria-controls="menu-movil" aria-expanded={open}>
          {open ? "cerrar" : "menú"}
        </button>
      </div>
      <nav id="menu-movil" hidden={!open} aria-label="Navegación móvil" className="px-5 pb-6 lg:hidden">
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
