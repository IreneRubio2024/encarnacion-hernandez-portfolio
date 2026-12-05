# Encarnación Hernández – Artist portfolio

A bilingual (Spanish/English) portfolio website for Encarnación Hernández, a Spanish sculptor, goldsmith and painter. The site presents her sculpture, author jewellery, painting and printmaking, together with her exhibitions, critical texts, career, news and contact details.

**Live site:** https://screenshot-to-soul-5377.lovable.app

![Home page](docs/screenshot-home.png)

## Features

- **Bilingual site.** Spanish and English versions of every page, each with its own URL (`/obra`, `/en/obra`), plus a language switch.
- **Work catalogue** grouped by series (sculpture, jewellery, painting, printmaking), with a lightbox gallery.
- **Exhibitions, texts and career pages**, with critical texts in their Spanish originals and English translations.
- **Light and dark themes.**
- **Accessibility:** semantic landmarks and headings, skip navigation, alternative text for artworks, keyboard support, visible focus, checked contrast, and full support for reduced motion.
- **SEO:** generated `sitemap.xml`, structured data (JSON-LD) and share images per language.
- **Responsive** layout for desktop and mobile.

## Tech stack

| Area | Technology |
|---|---|
| Framework | React 19, TanStack Start, TanStack Router |
| Language | TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui (Radix UI) |
| Build | Vite |
| Tests | Vitest, Testing Library |
| Code quality | ESLint, Prettier |
| Hosting | Lovable |

## Getting started

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/IreneRubio2024/encarnacion-hernandez-portfolio.git
cd encarnacion-hernandez-portfolio
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site for production |
| `npm test` | Runs the test suite |
| `npm run lint` | Checks the code with ESLint |

## Tests

The test suite covers routing, both languages, the English texts, exhibitions, the work presentation, the career page, the sitemap, sharing and reduced-motion behaviour.

```bash
npm test
```

## Project structure

```
src/
├── routes/        # One file per page, Spanish and English (en.*)
├── components/    # Page components and site components (header, gallery, lightbox)
├── data/          # Content: works, exhibitions, texts, career, news
├── i18n/          # English and Spanish interface strings and translations
├── lib/           # Sitemap, structured data and helpers
└── test/          # Vitest tests
public/img/        # Images for public works and prizes
```

## How it was built

The project started in [Lovable](https://lovable.dev), an AI-assisted development tool, and is synced with this GitHub repository. I work on it both in Lovable and locally in VS Code: changes pushed to `main` sync back to Lovable, where the site is published.

**My role:** working with the client to define her needs, planning the structure and content, selecting and preparing the photographs, editing the Spanish and English texts, directing the design, and reviewing and editing the code.

## Next steps

- Custom domain for the site
- Square posters for the featured exhibitions on the home page

## Author

Irene Rubio Hernández – [irene-rubio.com](https://irene-rubio.com) · [LinkedIn](https://www.linkedin.com/in/irene-rubio-hernandez)

Artwork, photographs and texts © Encarnación Hernández. All rights reserved.
