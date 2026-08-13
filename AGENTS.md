## Project status

The homepage is designed, deployed, and looks good in production at
`https://aksoildatabank.org`. Deployment is automatic: Cloudflare Pages
builds and publishes on every push to `main`, so no separate deploy step
is needed. Full design history and architecture decisions live in
`HANDOFF.md` — consult it before large structural changes.

Only `src/pages/index.astro` exists — there are no `/map`, `/database`,
`/resources`, `/soils`, `/maps`, `/about`, or `/contact` pages yet. Several
links in `Navbar.astro`, `Hero.astro`, and `Footer.astro` still point to
these not-yet-created routes and will 404 until those pages are built.
Known exception: the "Explore Maps" hero button links externally to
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
