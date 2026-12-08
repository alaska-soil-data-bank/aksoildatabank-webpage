# Alaska Soil Data Bank website

Source for [aksoildatabank.org](https://aksoildatabank.org), the web portal of the
Alaska Soil Data Bank (AKSDB). It is a static [Astro](https://astro.build) site,
deployed automatically by Cloudflare Pages on every push to `main`.

## Site structure

| Route | Source (`src/pages/`) |
| :--- | :--- |
| `/` | `index.astro` (hero, map slider, overview) |
| `/database` | `database.md` |
| `/database/schema-reference` | `database/schema-reference.md` (generated, see below) |
| `/maps` | `maps.md` (interactive viewer: [maps.aksoildatabank.org](https://maps.aksoildatabank.org)) |
| `/projects` | `projects/index.md`, plus one page per project |
| `/versions` | `versions.md` |
| `/policies` | `policies/index.md` |
| `/ai-policy` | `ai-policy.md` |
| `/contact` | `contact.astro` |

Interior pages share `src/layouts/PageLayout.astro` (navbar, footer, prose and
table styles). Markdown pages select it in their frontmatter:

```markdown
---
layout: ../layouts/PageLayout.astro
title: Page Title | AK Soil Databank
description: One-sentence summary for search results.
---
```

Headings can set their own anchors (`## Schema {#schema}`), so links like
`/versions#schema` stay stable when headings are reworded.

## Schema reference

`src/pages/database/schema-reference.md` is generated from the AKSDB schema
report. Do not edit it by hand. After rebuilding the report, run:

```sh
python3 scripts/import_schema_reference.py [path/to/aksdb-schema-reference.md]
```

## Development

```sh
npm install
npm run dev      # local server at http://localhost:4321
npm run build    # production build into ./dist/
npm run preview  # serve the production build locally
```
