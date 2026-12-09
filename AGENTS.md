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

## Migrated application
- Keep the imported storefront views in `src/features/vexa`, with TanStack file routes composing them; this preserves the source experience without its browser-only router.
- Preserve source JavaScript views with `allowJs` and keep new server boundaries in TypeScript; this avoids weakening the target's strict TypeScript configuration.
- Store catalog changes in Cloud over the bundled, filtered public baseline; reset removes overrides without erasing the source catalog.
- Layer recovered public product descriptions and FAQs onto the bundled catalog before applying Cloud overrides; this keeps reference copy current without replacing admin edits or transaction prices.
- Keep product presentation metadata in the catalog baseline and product-selection helpers browser-safe; shared detail pages stay reference-faithful without changing transaction prices or server boundaries.
- Read public catalog overrides only through the fixed, read-only storefront projection; direct table reads and writes stay admin-scoped so editor identities never reach visitors.
- Use Cloud RLS for member data and hashed high-entropy guest capabilities for guest invoices; invoice numbers alone must never expose private order details.
- Keep the source payment and deposit simulation distinct from live payments; the archive has no live gateway or fulfillment integration.
- Link imported identities only through verified email ownership and the protected identity mapping; roles must remain server controlled.
- Resolve imported image paths through the asset-pointer registry by exact source filename, including CSS image backgrounds; this preserves listing identity without substituting unrelated screenshots.
- Apply recovered account copy through a presentation-only baseline and share account cards/FAQs between catalogs and details; this keeps reference content consistent without changing prices, stock, or checkout behavior.
