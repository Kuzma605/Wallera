<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Business config (phones, WhatsApp, legal, pricing) lives in src/config/site.ts; content in src/data/*. Why: replace placeholders in one place.
- Images are referenced only via src/data/images.ts registry. Why: swap concept renders for real photos without touching components.
- Leads go only through the `submitLead` server function → `src/lib/leads.server.ts` (Telegram + own Supabase with the admin client); the leads table has RLS and no anon/authenticated grants. Why: never expose private leads.
- Hosting is Cloudflare Workers (`wrangler.jsonc`, docs/DEPLOY.md); do not depend on Lovable-only services (ai.gateway.lovable.dev, Lovable Cloud). Why: the site must run without a Lovable subscription.
- SEO tags come from `seo()` in src/lib/seo.ts with absolute URLs; pages with FAQ also emit `faqSchema`. Why: canonical/og must point to https://wallera.company.
- Unverified prices are `null`; UI must show "Цена уточняется" and the calculator must not show costs. Why: no fabricated pricing.
- Confirmed supplier offers are separate catalog products referencing PANEL_MODELS for sheet dimensions and prices; concept cards keep null prices. Why: avoid pricing unverified textures as supplier stock.
