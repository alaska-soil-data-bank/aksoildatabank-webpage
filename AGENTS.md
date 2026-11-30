## Project status

The homepage is designed, deployed, and looks good in production at
`https://aksoildatabank.org`. Deployment is automatic: Cloudflare Pages
builds and publishes on every push to `main`, so no separate deploy step
is needed. Full design history and architecture decisions live in
`HANDOFF.md` — consult it before large structural changes.

Site architecture (from `_drafts/landing-page-setup-guide.md`, since
extended) is a flat 6-tab nav: Home `/`, Database `/database`, Maps `/maps`,
Projects `/projects` (+ `/projects/<slug>`), Versions `/versions`, Policies
`/policies`. Built so far (all in `src/pages/`): `index.astro`,
`database.md`, `maps.md`, `contact.astro`, `versions.md`, `ai-policy.md`, `policies/index.md`,
`projects/index.md`, `projects/lower-kenai.md`, `projects/bonanza-creek.md`.
Markdown pages use `src/layouts/PageLayout.astro` and support
`## Heading {#id}` anchors (enabled in `astro.config.mjs`). Callout boxes use
`<aside class="callout">` (Starlight `:::note` syntax is NOT supported and
silently drops content). Not yet built (will 404): other `/projects/*`,
`/about`, `/drafts/*.pdf`. Nav stacks under the logo below 880px.
`src/pages/database/schema-reference.md` is GENERATED from the schema
report by `python3 scripts/import_schema_reference.py` (see its docstring);
never edit it by hand. It also copies the ERD to `public/images/schema/`.
Email addresses go through `src/components/EmailLink.astro` (assembled by JS
so no raw `user@domain` appears in the HTML).
The "Explore Maps" hero button links externally to
`https://maps.aksoildatabank.org`.

We are adding links, dropdowns, and destination pages incrementally,
one small step at a time, rather than building out full nav/route
structure in one pass.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
