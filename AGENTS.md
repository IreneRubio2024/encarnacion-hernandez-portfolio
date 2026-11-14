<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep the reviewed career content in a browser-safe data module and derive exhibition decades from entry years; this preserves the source text while keeping chronology consistent.
- Use Radix dialog primitives for gallery focus trapping and explicit opener restoration; multiple artwork triggers must return focus to the exact activated artwork.
- Centralize motion and reduced-motion overrides in the global stylesheet, and keep reveal content visible before hydration; keyboard and no-script access must not depend on animation.
- Keep illustrated exhibition entries and remaining list entries in a browser-safe data module so dates and duplicate prevention can be tested independently of presentation.
- Keep home-only poster presentation independent of the exhibitions page so homepage revisions do not alter exhibition entries.
- Keep each language's visitor-facing text in `src/i18n/es.ts` / `src/i18n/en.ts` and mirror every Spanish route under `src/routes/en.*` with the same slugs; one translations file per language stays reviewable and the switch maps pages by prefix.

- Build every canonical, og:url and og:image from `SITE_URL` in `src/lib/site.ts`; the site will move to its own domain and only that constant should change.
- Keep award and work-entry presentation assets separate from catalogue records; use shared bilingual award details in sculpture and career views to avoid duplicated entries or altered artwork metadata.
