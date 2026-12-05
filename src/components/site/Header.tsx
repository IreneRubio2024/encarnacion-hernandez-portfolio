import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { LANG_KEY, pathInLang, rutas, useLang, useT } from "@/i18n";
import { useEffect, useRef, useState } from "react";
import { Menu as MenuIcon, Moon, Sun, X } from "lucide-react";
import { NombreFirma } from "@/components/NombreFirma";
import logo from "@/assets/isotipo.png.asset.json";

// Order agreed with the family: home first, then work, the scroll sections and contact.
const nav = ["inicio", "obra", "exposiciones", "actualidad", "artista", "textos", "contacto"] as const;

function Menu({ onNavigate, className = "" }: { onNavigate?: () => void; className?: string }) {
  const lang = useLang();
  const t = useT().nav;
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  // Trayectoria belongs to the "la artista" section, so that item stays current there.
  const enTrayectoria = pathname.replace(/\/$/, "") === rutas[lang].trayectoria;
  return (
    <ul className={className}>
      {nav.map((k) => ({ k, to: rutas[lang][k], label: t[k] })).map((n) => (
        <li key={n.to}><Link to={n.to} className="nav-link" activeOptions={{ exact: n.k === "inicio", includeHash: false, includeSearch: false }} activeProps={{ "aria-current": "page" }} inactiveProps={{ "aria-current": n.k === "artista" && enTrayectoria ? "page" : undefined }} onClick={onNavigate}>{n.label}</Link></li>
      ))}
    </ul>
  );
}

export function LangSwitch({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  const lang = useLang();
  const t = useT().header;
  const router = useRouter();
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const other = lang === "es" ? "en" : "es";
  const href = pathInLang(pathname, other);
  return (
    <a
      href={href}
      hrefLang={other}
      lang={other}
      aria-label={t.switchTo}
      className={`nav-link min-h-11 items-center ${className}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        try { localStorage.setItem(LANG_KEY, other); } catch { /* sin almacenamiento */ }
        onNavigate?.();
        void router.navigate({ href });
      }}
    >
      <span aria-hidden="true" className={lang === "es" ? "text-foreground" : "text-muted-foreground"}>es</span>
      <span aria-hidden="true" className="text-muted-foreground">&nbsp;/&nbsp;</span>
      <span aria-hidden="true" className={lang === "en" ? "text-foreground" : "text-muted-foreground"}>en</span>
    </a>
  );
}

function ThemeToggle() {
  const t = useT().header;
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.classList.contains("dark")); }, []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("tema", next ? "oscuro" : "claro"); } catch { /* sin almacenamiento */ }
    setDark(next);
  };
  return (
    <button type="button" onClick={toggle} className="nav-link inline-flex min-h-11 min-w-11 items-center justify-center" aria-label={dark ? t.light : t.dark}>
      {dark ? <Sun aria-hidden="true" size={18} strokeWidth={1.75} /> : <Moon aria-hidden="true" size={18} strokeWidth={1.75} />}
    </button>
  );
}

export function Header() {
  const lang = useLang();
  const t = useT().header;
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
      <div className="mx-auto flex max-w-[96rem] items-center justify-between gap-2 sm:gap-4 min-[1440px]:gap-12 px-5 py-5 md:px-16 md:py-8">
        <Link to={rutas[lang].inicio} activeOptions={{ exact: true }} aria-label={t.home} className="flex min-w-0 items-center gap-2 min-[400px]:gap-3 sm:gap-4 min-[1440px]:shrink-0" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="" className="intro logo-mark h-6 w-auto shrink-0 min-[400px]:h-7 min-[480px]:h-10 sm:h-[52px]" />
          <NombreFirma />
        </Link>
        <div className="flex shrink-0 items-center gap-1 min-[400px]:gap-2 min-[1440px]:gap-4">
        <nav aria-label={t.mainNav} className="hidden min-[1440px]:block"><Menu className="flex gap-5 whitespace-nowrap" /></nav>
        <LangSwitch className="hidden whitespace-nowrap min-[1440px]:inline-flex" />
        <ThemeToggle />
        <button ref={menuButton} type="button" className="nav-link min-w-11 justify-center min-[1440px]:hidden" onClick={() => setOpen(!open)} aria-label={open ? t.close : t.menu} aria-controls="menu-movil" aria-expanded={open}>
          <span aria-hidden="true" className="min-[400px]:hidden">{open ? <X size={22} strokeWidth={1.75} /> : <MenuIcon size={22} strokeWidth={1.75} />}</span>
          <span aria-hidden="true" className="hidden min-[400px]:inline">{open ? t.close : t.menu}</span>
        </button>
        </div>
      </div>
      <nav id="menu-movil" hidden={!open} aria-label={t.mobileNav} className="w-full px-5 pb-6 md:px-16 min-[1440px]:hidden">
        <Menu className="flex flex-col" onNavigate={() => setOpen(false)} />
        <LangSwitch className="mt-2 inline-flex" onNavigate={() => setOpen(false)} />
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
        <a className="nav-link text-muted-foreground" href="https://www.linkedin.com/in/encarnaci%C3%B3n-hern%C3%A1ndez-rozas-59632658/" target="_blank" rel="noreferrer">linkedin</a>
        <a className="nav-link text-muted-foreground" href="https://www.facebook.com/encarnacion.hernandezrozas" target="_blank" rel="noreferrer">facebook</a>
        <span>© encarnación hernández</span>
      </p>
    </footer>
  );
}
