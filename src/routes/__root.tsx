import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { Header, Footer } from "@/components/site/Header";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { shareImages } from "@/lib/site";
import { LANG_KEY, browserLang, langFromPath, pathInLang, uiFor, type Lang } from "@/i18n";

function NotFoundComponent() {
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const lang = langFromPath(pathname);
  const t = uiFor(lang).noExiste;
  const obra = shareImages.serie(lang, "escultura");
  useEffect(() => { document.title = t.title; }, [t.title]);
  return (
    <section lang={lang} className="container-site mx-auto flex flex-col items-center py-16 text-center md:py-28">
      <meta name="robots" content="noindex" />
      <img src={obra.url} alt={obra.alt} className="w-full max-w-[360px] h-auto" />
      <h1 className="display-lg mt-12">{t.heading}</h1>
      <p className="mt-6 text-lg text-muted-foreground">{t.text}</p>
      <Link to={lang === "en" ? "/en" : "/"} className="nav-link mt-10 text-xl">{t.link}</Link>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl tracking-tight text-foreground">
          This page did not load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Encarnación Hernández — Escultora, orfebre y pintora" },
      { name: "description", content: "Escultura en bronce, vidrio, joyas de autor, pintura y obra gráfica de Encarnación Hernández." },
      { name: "author", content: "Encarnación Hernández" },
      { property: "og:title", content: "Encarnación Hernández" },
      { property: "og:description", content: "Escultura, joyas de autor, pintura y obra gráfica." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
          ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://api.fontshare.com" },
      { rel: "stylesheet", href: "https://api.fontshare.com/v2/css?f[]=chillax@400,500,600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const lang = langFromPath(useRouterState({ select: (s) => s.location.pathname }));
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("tema");if(t==="oscuro"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}` }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lang = langFromPath(pathname);
  // Arriving at the home page: use the remembered language, or English when the browser isn't Spanish.
  // Direct links to an inner page, and search engines, always get the language in the address.
  useEffect(() => {
    if (pathname !== "/" && pathname !== "/en" && pathname !== "/en/") return;
    if (/bot|crawl|spider|slurp/i.test(navigator.userAgent)) return;
    let pref: Lang;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      pref = saved === "es" || saved === "en" ? saved : browserLang(navigator.languages?.length ? navigator.languages : [navigator.language]);
    } catch { return; }
    if (pref === lang) return;
    // Wait until hydration has settled before changing page.
    const id = window.setTimeout(() => void router.navigate({ href: pathInLang(pathname, pref), replace: true }), 50);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <a href="#contenido" className="skip-link">{uiFor(lang).skip}</a>
      <Header />
      <div>
        <main id="contenido" tabIndex={-1} className="pt-8 lg:pt-12"><Outlet /></main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
