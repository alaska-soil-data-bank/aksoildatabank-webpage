# AK Soil Databank Website — Project Handoff

> **Update, December 2026: parts of this document are out of date.** It
> records the original July 2026 build and design decisions, which still
> apply (stack, Cloudflare Pages deployment, typography, logo, hero slider).
> The site structure has since changed:
>
> - **Nav** is now Home · Database · Maps · Projects · Versions · Policies
>   (not Home · Map · Database · Resources). There is no `/map` or
>   `/resources` page; ignore the sections below that plan them.
> - **Built pages:** `/database`, `/database/schema-reference` (generated),
>   `/maps`, `/projects` (+ `lower-kenai`, `bonanza-creek`), `/versions`,
>   `/policies`, `/ai-policy`, `/contact`. Interior pages use
>   `src/layouts/PageLayout.astro`.
> - **Contacts** are the Working Group Co-Chairs (Nic Jelinski, Megan
>   Andersen), listed on `/contact`.
> - The nav stacks under the logo below **880px** (was 760px).
>
> For current routes, conventions, and known 404s, see `AGENTS.md`
> (also read as `CLAUDE.md`).


**Last updated:** 2026-07-30  
**Project:** AK Soil Databank website  
**Repository:** `aksoildatabank-webpage`  
**Production domain:** `https://aksoildatabank.org`  
**Framework:** Astro + TypeScript  
**Hosting:** GitHub-connected Cloudflare Pages deployment  
**Current status:** Homepage design completed, repository pushed to GitHub, Cloudflare Pages deployment completed, and custom domain connected.

---

# 1. Executive Summary

The AK Soil Databank website is now implemented as a lightweight, static Astro website modeled visually after the AKVEG website while retaining original AKSDB branding, colors, content, imagery, and scientific focus.

The site began as a conventional full-width promotional hero with overlaid text and imagery. That design was functional but visually unlike AKVEG. The homepage was substantially restructured into a centered scientific portal layout with:

- a compact horizontal header;
- a large AKSDB logo aligned with the page grid;
- navigation positioned near the lower header border;
- a centered page title and subtitle;
- dark call-to-action buttons;
- an interactive before/after comparison slider;
- descriptive overview text with true HTML bullet lists;
- separate AKSDB Map and AKSDB Database content sections;
- figures and captions;
- a light-gray footer with contact and disclaimer text;
- responsive behavior for narrower screens.

The website is now deployed through Cloudflare Pages using direct GitHub integration. A push to the production branch triggers a new Astro build and deployment automatically.

---

# 2. Final Architecture Decision

The website is a modern static scientific data portal.

## Primary goals

- Fast loading
- Minimal infrastructure
- Easy maintenance
- Version-controlled source and content
- Long-term sustainability
- Scientific and documentation-oriented presentation
- Visual similarity to AKVEG without copying its branding
- Straightforward future expansion into map, database, and resource pages

## Final technology stack

- Astro
- TypeScript
- Component-scoped CSS
- One shared global stylesheet
- Open Sans web font
- Git and GitHub
- Cloudflare Pages
- Cloudflare DNS and HTTPS for `aksoildatabank.org`

## Important architecture decisions

### Static Astro site

The current site is statically generated. No server-side rendering adapter is required.

The interactive image comparison slider runs in the browser using a small script inside `Hero.astro`. It does not require a backend or Cloudflare Worker.

### No Tailwind at this stage

Tailwind was originally considered, but it was not needed for the current design. The site uses:

- `src/styles/global.css` for global reset, typography, and shared defaults;
- component-scoped `<style>` blocks inside `.astro` components.

This keeps the implementation small and transparent.

### Cloudflare Pages rather than Workers

Cloudflare initially presented a Workers-oriented setup containing:

```text
Build command: npm run build
Deploy command: npx wrangler deploy
Non-production deploy command: npx wrangler versions upload
```

That was the wrong product flow for this static site.

The setup was restarted under **Cloudflare Pages**, where the correct settings were:

```text
Framework preset: Astro
Build command: npm run build
Build output directory: dist
Production branch: main
Root directory: blank
```

No Wrangler deploy command is needed for the current Pages deployment.

---

# 3. Current Project Structure

The current working structure should resemble:

```text
aksoildatabank-webpage/
├── public/
│   └── images/
│       ├── logo/
│       │   └── aksdb-logo.png
│       ├── hero/
│       │   ├── aksdb-hero-satellite.webp
│       │   └── aksdb-hero-peat-nsp.webp
│       └── aksdb-map-prelim-figure.jpg
│
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── AKSDBMap.astro
│   │   ├── AKSDBDatabase.astro
│   │   └── Footer.astro
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro
│   │
│   ├── pages/
│   │   └── index.astro
│   │
│   └── styles/
│       └── global.css
│
├── astro.config.*
├── package.json
├── package-lock.json
├── tsconfig.json
└── HANDOFF.md
```

Additional route files may be added later:

```text
src/pages/map.astro
src/pages/database.astro
src/pages/resources.astro
```

The exact route filenames should correspond to the navigation URLs.

---

# 4. Local Development Workflow

## Install dependencies

From the repository root:

```bash
npm install
```

## Start the Astro development server

```bash
npm run dev
```

Typical local address:

```text
http://localhost:4321/
```

Astro normally hot-reloads when a saved file changes.

If a change does not appear:

1. Save the file.
2. Refresh the browser.
3. Try a hard refresh:

```text
Command + Shift + R
```

4. Check the terminal for an Astro import or syntax error.
5. If necessary, stop and restart the server:

```text
Control + C
npm run dev
```

## Test the production build locally

Before pushing major changes:

```bash
npm run build
```

Astro should generate:

```text
dist/
```

Then preview it:

```bash
npm run preview
```

This is the closest local check of what Cloudflare Pages will deploy.

---

# 5. Git and Deployment Workflow

## Normal update cycle

After editing and testing locally:

```bash
git status
git add .
git commit -m "Describe the website update"
git push origin main
```

Cloudflare Pages is connected directly to the GitHub repository.

A push to `main` triggers:

1. repository checkout;
2. dependency installation;
3. `npm run build`;
4. publication of the `dist` directory;
5. update of the production site.

A separate GitHub Actions deployment workflow is not required for the current configuration.

## Useful pre-push check

```bash
npm run build
git status
```

Do not commit `dist/` unless the repository has intentionally been configured to do so. Cloudflare builds `dist/` from source.

---

# 6. Cloudflare Pages Configuration

The final deployment uses Cloudflare Pages rather than a Worker.

## Build settings

```text
Production branch: main
Framework preset: Astro
Build command: npm run build
Build output directory: dist
Root directory: blank
Environment variables: none currently required
```

## Temporary deployment address

Cloudflare creates a project URL similar to:

```text
https://<project-name>.pages.dev
```

This address is useful for testing the deployment before or independently of the custom domain.

## Custom domain

The production domain is:

```text
https://aksoildatabank.org
```

The domain was attached through:

```text
Cloudflare dashboard
→ Workers & Pages
→ Pages project
→ Custom domains
→ Set up a custom domain
```

Cloudflare manages HTTPS certificates for the active domain.

## `www` handling

A canonical domain decision should be maintained.

Recommended canonical URL:

```text
https://aksoildatabank.org
```

If `www.aksoildatabank.org` is used, redirect it permanently to the apex domain rather than maintaining two independent versions.

---

# 7. Design Direction

The final design intentionally follows the visual logic of AKVEG:

- restrained scientific portal rather than commercial landing page;
- centered content column;
- generous white space;
- compact header;
- title and descriptive text above the main image;
- dark rectangular buttons;
- figure captions on light-gray backgrounds;
- thin divider lines;
- simple sans-serif typography;
- long-form explanatory sections below the primary figure.

The site remains original through:

- AKSDB name and branding;
- brown/copper and permafrost-blue logo palette;
- AKSDB soil and permafrost imagery;
- AKSDB-specific scientific descriptions;
- original component implementation.

---

# 8. Global Typography and CSS

## Global stylesheet

A separate global stylesheet was created at:

```text
src/styles/global.css
```

This resolved several browser-default issues that were present initially:

- body margin around the page;
- default serif font;
- inconsistent sizing;
- unnormalized image and form behavior.

Core global setup:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  margin: 0;
  padding: 0;
  min-height: 100%;
}

body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  background: #ffffff;
  color: #2e2e2e;

  font-family:
    "Open Sans",
    Arial,
    Helvetica,
    sans-serif;

  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;

  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

img {
  display: block;
  max-width: 100%;
}

a {
  color: inherit;
}

button,
input,
textarea,
select {
  font: inherit;
}
```

## Open Sans

Open Sans was selected because it gives a cleaner, lighter, more AKVEG-like appearance than the original system font treatment.

`BaseLayout.astro` loads it through Google Fonts:

```astro
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />

<link
  href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap"
  rel="stylesheet"
/>
```

The body and key component text use:

```css
font-family:
  "Open Sans",
  Arial,
  Helvetica,
  sans-serif;
```

## Typography choices

The final styling uses lighter weights than the first draft:

- headings generally use `font-weight: 400`;
- navigation uses `font-weight: 400`;
- buttons use `font-weight: 400`;
- subtitle uses italic Open Sans;
- body copy remains at approximately `1rem` with `line-height` near `1.5–1.55`.

This was important because the original title and buttons looked much heavier than AKVEG.

---

# 9. `BaseLayout.astro`

Location:

```text
src/layouts/BaseLayout.astro
```

Responsibilities:

- document shell;
- page title;
- page description;
- viewport metadata;
- global CSS import;
- Google Fonts;
- shared `<slot />`.

Representative structure:

```astro
---
import "../styles/global.css";

const {
  title = "AK Soil Databank",
  description = "Alaska soil information, mapping, and ecological data resources.",
} = Astro.props;
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <meta name="description" content={description} />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />

    <link
      href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap"
      rel="stylesheet"
    />

    <title>{title}</title>
  </head>

  <body>
    <slot />
  </body>
</html>
```

An older Astro starter file named `Layout.astro` existed earlier. It was not used by `index.astro`; therefore, its CSS was not being applied. The active layout is `BaseLayout.astro`.

If the unused starter `Layout.astro` still exists, it can be removed after confirming no page imports it.

---

# 10. Header and Navigation

Component:

```text
src/components/Navbar.astro
```

## Current navigation categories

The navigation was simplified to match AKVEG:

```text
Home
Map
Database
Resources
```

Representative URLs:

```text
/
 /map
 /database
 /resources
```

Actual code should not include a leading space; the intended paths are:

```astro
const links = [
  { href: "/", label: "Home" },
  { href: "/map", label: "Map" },
  { href: "/database", label: "Database" },
  { href: "/resources", label: "Resources" },
];
```

## Active link behavior

The component uses `Astro.url.pathname` to determine the current route and assign an active class and `aria-current="page"`.

## Header positioning

To resemble AKVEG:

- the content is constrained to approximately `900px`;
- the navigation is aligned near the bottom border rather than vertically centered;
- the link font is slightly larger;
- the logo is on the left;
- the navigation is on the right;
- a thin dark line sits below the header.

Important layout rule:

```css
.nav-container {
  width: min(calc(100% - 2rem), 900px);
  min-height: 102px;
  margin-inline: auto;
  padding-bottom: 0.65rem;

  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
}
```

Navigation typography:

```css
.links a {
  font-family:
    "Open Sans",
    Arial,
    Helvetica,
    sans-serif;

  font-size: 1.1rem;
  font-weight: 400;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
}
```

## Responsive behavior

At narrower widths, the header switches to a vertical layout:

- logo centered above;
- navigation wraps below;
- link size slightly reduced;
- spacing remains usable on mobile.

---

# 11. Logo

Asset path:

```text
public/images/logo/aksdb-logo.png
```

Browser path:

```text
/images/logo/aksdb-logo.png
```

## Design direction

The logo was redesigned to better parallel AKVEG while preserving AKSDB identity:

- circular soil/permafrost emblem on the left;
- `AKSOIL` wordmark on the right;
- subtitle below;
- long horizontal rule;
- brown/copper wordmark;
- blue permafrost element;
- flatter and cleaner visual treatment;
- lighter geometric sans-serif feel;
- transparent background.

## Important lesson: checkerboard transparency

The initial logo visibly showed a gray checkerboard. That was not a browser transparency indicator; it was embedded in the PNG image itself.

CSS cannot remove an embedded checkerboard. The image must be exported with:

- genuine transparency; or
- a deliberate white background.

## Display size

The navbar currently displays the logo at approximately:

```css
.logo img {
  width: 345px;
  height: auto;
}
```

The HTML may still include intrinsic dimensions such as:

```astro
width="1024"
height="235"
```

These intrinsic values help the browser reserve space, while CSS controls the actual display width.

If the final logo file was replaced with dimensions different from `1024 × 235`, update the intrinsic HTML dimensions to match the real asset. The CSS width may remain `345px`.

---

# 12. Hero Section

Component:

```text
src/components/Hero.astro
```

## Original concept that was abandoned

The first implementation used:

- a 650px full-width hero;
- satellite image filling the viewport;
- semi-transparent mapped overlay;
- text and white buttons placed over the imagery.

This worked technically but did not resemble AKVEG.

The old design had rules similar to:

```css
.hero {
  position: relative;
  height: 650px;
  overflow: hidden;
}
```

and:

```css
.background,
.overlay {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

Those rules were removed.

## Final hero structure

The final hero follows a centered portal design:

```text
Centered title
Italic subtitle
Dark buttons
Interactive comparison figure
Caption
Overview text
Bullets
Closing paragraph
```

The content width is approximately:

```css
.hero-container {
  width: min(100%, 900px);
  margin-inline: auto;
}
```

## Hero title and subtitle

The heading is intentionally lighter and smaller than the original:

```css
h1 {
  font-size: clamp(1.7rem, 3vw, 1.95rem);
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: -0.01em;
}
```

The tagline uses italic Open Sans.

## Buttons

The buttons use dark charcoal backgrounds on white:

```text
Explore Soils
View Maps
Read Documentation
```

These labels may be changed as the final route structure develops.

If the associated routes do not exist, the links will lead to 404 pages. Update the button URLs to match actual route files.

---

# 13. Interactive Image Comparison Slider

The hero compares two files:

```text
public/images/hero/aksdb-hero-satellite.webp
public/images/hero/aksdb-hero-peat-nsp.webp
```

Browser URLs:

```text
/images/hero/aksdb-hero-satellite.webp
/images/hero/aksdb-hero-peat-nsp.webp
```

Both source images were approximately:

```text
1200 × 676 px
```

## Slider implementation

The images are layered in one figure.

The overlay is revealed using:

```css
clip-path: inset(0 calc(100% - var(--position)) 0 0);
```

A transparent range input covers the full figure.

The range input updates the custom CSS property:

```javascript
comparison.style.setProperty("--position", `${control.value}%`);
```

The divider and circular handle move with the same value.

## Why this design was chosen

A draggable comparison is more useful than a static side-by-side layout because it directly communicates the relationship between:

- satellite or remotely sensed imagery;
- AKSDB mapped soil and near-surface permafrost products.

## Accessibility notes

The slider includes an `aria-label`.

The two images use descriptive `alt` text.

The center control remains operable as a native range input, although future keyboard and accessibility testing would still be useful.

---

# 14. Overview Text and Bullets

The overview text is contained in `Hero.astro`.

A key HTML correction was made when bullet points were initially typed as hyphens inside a `<p>` element.

This does not create semantic bullets:

```html
<p>
  - First item
  - Second item
</p>
```

Correct structure:

```astro
<div class="overview">
  <p>
    Introductory text.
  </p>

  <ul>
    <li>
      First feature.
    </li>

    <li>
      Second feature.
    </li>
  </ul>

  <p>
    Closing text.
  </p>
</div>
```

The `<ul>` must be outside the `<p>` because a paragraph cannot contain a block-level list.

Representative list styling:

```css
.overview ul {
  margin: 1rem 0 1.75rem;
  padding-left: 1.5rem;
}

.overview li {
  padding-left: 0.15rem;
  margin-bottom: 0.15rem;
  color: #333333;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
}
```

---

# 15. AKSDB Map Section

Component:

```text
src/components/AKSDBMap.astro
```

## Purpose

This section describes the AKSDB Map as a stack of digital soil map products for Alaska and adjacent Canada.

The content includes:

- heading;
- descriptive text;
- figure;
- figure caption;
- spacing and/or divider before the next section.

## Section heading

```text
AKSDB Map
```

Use a unique heading ID:

```astro
<section aria-labelledby="aksdb-map-heading">
  <h2 id="aksdb-map-heading">AKSDB Map</h2>
</section>
```

Do not reuse `id="framework-heading"` in multiple components. HTML IDs must be unique on the page.

## Final preliminary figure

Asset path:

```text
public/images/aksdb-map-prelim-figure.jpg
```

Browser path:

```text
/images/aksdb-map-prelim-figure.jpg
```

Important Astro/static-site rule:

Files under `public/` are referenced from the site root.

Correct:

```astro
<img
  src="/images/aksdb-map-prelim-figure.jpg"
  alt="Preliminary framework for Alaska Soil Databank map products"
  loading="lazy"
/>
```

Incorrect:

```text
/public/images/aksdb-map-prelim-figure.jpg
```

The `public` folder name is not included in browser URLs.

## Responsive figure styling

```css
.content-figure img {
  width: 100%;
  height: auto;
}
```

The figure caption uses a light-gray background consistent with the hero caption.

---

# 16. AKSDB Database Section

Component:

```text
src/components/AKSDBDatabase.astro
```

## Purpose

This section describes the database component, including:

- tabular soil observations;
- metadata from multiple sources;
- standardized data access;
- interpretation and mapping;
- development of statewide soil products.

The current figure may still be a placeholder until the database diagram is developed.

## Unique heading ID

Use:

```astro
<section aria-labelledby="aksdb-database-heading">
  <h2 id="aksdb-database-heading">AKSDB Database</h2>
</section>
```

## Component split issue that was resolved

The original `Framework.astro` contained both the map and database content.

When the content was first split:

- `AKSDBMap.astro` still contained the database paragraph and second figure;
- `AKSDBDatabase.astro` still contained the full original Framework component;
- both components reused `id="framework-heading"`;
- a filename/import mismatch temporarily prevented rendering.

The final intended separation is:

```text
AKSDBMap.astro
  → map heading
  → map description
  → map figure and caption

AKSDBDatabase.astro
  → database heading
  → database description
  → database figure and caption
```

The retired `Framework.astro` should not remain imported once the two sections are separate.

If an obsolete `Framework.astro` remains in `src/components/`, it can be removed after confirming nothing imports it.

---

# 17. `index.astro`

Location:

```text
src/pages/index.astro
```

The homepage composes the page in this order:

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import Navbar from "../components/Navbar.astro";
import Hero from "../components/Hero.astro";
import AKSDBMap from "../components/AKSDBMap.astro";
import AKSDBDatabase from "../components/AKSDBDatabase.astro";
import Footer from "../components/Footer.astro";
---

<BaseLayout>
  <Navbar />

  <main>
    <Hero />
    <AKSDBMap />
    <AKSDBDatabase />
  </main>

  <Footer />
</BaseLayout>
```

## Case-sensitive filenames

The component filenames and import paths should match exactly:

```text
AKSDBMap.astro
AKSDBDatabase.astro
```

This matters especially in Cloudflare’s Linux build environment, where filename case is significant even if a local macOS filesystem appears tolerant.

Examples of potentially problematic inconsistencies:

```text
Aksdbmap.astro
AKSDBmap.astro
aksdbmap.astro
```

Use the exact casing referenced by `index.astro`.

## ChatGPT upload filename note

Repeatedly uploading files with the same name caused the chat interface to display names such as:

```text
index(2).astro
index(3).astro
AKSDBDatabase(1).astro
```

Those suffixes were created by the upload interface and did not necessarily reflect the actual local project filenames.

---

# 18. Footer

Component:

```text
src/components/Footer.astro
```

The footer includes:

- a light-gray top border;
- light-gray or near-white background;
- current-year copyright;
- general website description;
- scientific data-use disclaimer;
- contact link.

Representative structure:

```astro
---
const year = new Date().getFullYear();
---

<footer class="site-footer">
  <div class="footer-container">
    <p>
      © {year} Alaska Soil Databank.
    </p>

    <p>
      Data and map products are provided for research, education, planning,
      and general informational use. Users should review documentation,
      limitations, and source information before applying products to
      management, regulatory, engineering, or site-specific decisions.
    </p>

    <p class="contact-link">
      <a href="/contact">Contact the Alaska Soil Databank team</a>
    </p>
  </div>
</footer>
```

If the final navigation no longer includes `/contact`, either:

- create `src/pages/contact.astro`;
- change this to an email link;
- point it to `/resources`;
- or link to an external contact page.

---

# 19. Image and Asset Conventions

## Public asset paths

Anything inside:

```text
public/
```

is referenced from `/`.

Examples:

```text
public/images/logo/aksdb-logo.png
→ /images/logo/aksdb-logo.png

public/images/hero/aksdb-hero-satellite.webp
→ /images/hero/aksdb-hero-satellite.webp

public/images/aksdb-map-prelim-figure.jpg
→ /images/aksdb-map-prelim-figure.jpg
```

## Recommended formats

- WebP for photographic or remote-sensing hero imagery
- JPG for complex figures when transparency is not required
- PNG for logos or graphics requiring transparency
- SVG for future logos and diagrams when available

## Future optimization

Potential future improvements:

- create larger hero versions if high-density monitors show softness;
- export responsive image variants;
- use Astro’s image optimization pipeline if desired;
- convert appropriate figures to WebP;
- use SVG for the AKSDB logo if a clean vector master becomes available;
- add explicit width and height attributes to figures to reduce layout shift.

---

# 20. Responsive Design

Responsive CSS was added during the redesign.

## Header

At narrower widths:

- navigation moves below the logo;
- links wrap;
- the logo width becomes relative to viewport width;
- spacing is reduced.

## Hero

At narrower widths:

- buttons may stack;
- labels inside the comparison image may be hidden;
- caption font decreases slightly;
- content remains inside the page margins.

## Figures

Figures use:

```css
width: 100%;
height: auto;
```

so they scale within the 900px content container.

## Future mobile checks

Still worth testing on:

- narrow phone widths;
- tablet portrait;
- tablet landscape;
- Safari on iOS;
- Chrome on Android.

Specific items to inspect:

- navigation wrapping;
- slider usability by touch;
- long captions;
- footer line length;
- logo legibility;
- button widths;
- layout at approximately 320–390px.

---

# 21. Accessibility and Semantic HTML

Accessibility-related improvements already incorporated:

- `<nav aria-label="Primary navigation">`;
- `aria-current="page"` for active navigation;
- descriptive image `alt` text;
- `aria-label` on comparison slider;
- semantic `<figure>` and `<figcaption>`;
- semantic `<ul>` and `<li>` for feature bullets;
- unique `aria-labelledby` heading IDs;
- keyboard-focus styles for links and buttons;
- descriptive contact link text.

Future accessibility work:

- verify color contrast;
- test keyboard-only navigation;
- test range slider with VoiceOver;
- ensure every meaningful figure has useful alternative text;
- use empty `alt=""` only for genuinely decorative images;
- add a “Skip to main content” link;
- check heading hierarchy across every page.

---

# 22. Important Troubleshooting History

## A. Global CSS did not initially appear to work

Cause:

- CSS existed only inside component `<style>` blocks;
- `Layout.astro` had a body reset, but the homepage imported `BaseLayout.astro`;
- therefore the starter layout CSS was never applied.

Fix:

- create `src/styles/global.css`;
- import it from `BaseLayout.astro`.

## B. Heading wrapped unexpectedly

After adding:

```css
box-sizing: border-box;
```

the original hero’s `max-width` included its large horizontal padding, reducing usable text width.

This exposed the deeper issue: the old full-width hero was not the intended final design.

Fix:

- replace the old hero rather than patching it.

## C. New markup rendered with old styling

At one point, new hero markup appeared but old component CSS remained:

- `h1` was still `4rem`;
- logo remained `240px`;
- buttons were white on white.

Cause:

- the old `<style>` block was not completely replaced.

Fix:

- replace the entire component file, not only the HTML portion;
- ensure each component has only one intended `<style>` block;
- restart the dev server and hard-refresh.

## D. Logo appeared too small

The old navbar set:

```css
.logo img {
  width: 240px;
}
```

Final direction:

```css
.logo img {
  width: 345px;
}
```

## E. Checkerboard visible behind logo

Cause:

- the checkerboard was embedded in the logo image.

Fix:

- generate/export a truly transparent asset.

## F. Framework split did not render

Multiple related causes occurred during editing:

- filename/import mismatch;
- old full Framework content remained duplicated in both new components;
- repeated heading IDs;
- likely file-casing inconsistency;
- component imported under a different filename.

Fix:

- use exact component names;
- split content cleanly;
- use unique heading IDs;
- verify terminal errors;
- restart Astro after correcting imports.

## G. Hyphens did not become bullets

Cause:

- plain hyphens were typed inside `<p>`.

Fix:

- use semantic `<ul>` and `<li>` elements.

## H. Public image path

Cause of potential image failure:

```text
/public/images/...
```

Correct browser reference:

```text
/images/...
```

## I. Wrong Cloudflare setup flow

The first Cloudflare form requested Wrangler deploy commands, indicating Workers Builds.

Fix:

- back out;
- select Cloudflare Pages;
- connect GitHub;
- use `npm run build` and `dist`.

---

# 23. Current Navigation and Route Planning

Current header labels:

```text
Home
Map
Database
Resources
```

Recommended Astro routes:

```text
src/pages/index.astro       → /
src/pages/map.astro         → /map
src/pages/database.astro    → /database
src/pages/resources.astro   → /resources
```

If a route does not exist, its link will return a 404.

## Near-term route content ideas

### `/map`

- interactive map application link or embedded map;
- available map products;
- map legends;
- product descriptions;
- version information;
- downloads;
- methods;
- limitations.

### `/database`

- database overview;
- registry structure;
- packages and entities;
- data standards;
- access methods;
- APIs or downloads;
- data contribution workflow;
- governance.

### `/resources`

- publications;
- technical documentation;
- metadata standards;
- data dictionary;
- glossary;
- GitHub repositories;
- methods;
- contacts;
- citation guidance.

---

# 24. Future Content Architecture

Astro content collections may still be useful as the project expands.

Possible structure:

```text
src/content/
├── datasets/
├── map-products/
├── publications/
├── projects/
├── people/
├── news/
├── methods/
└── resources/
```

Potential page types:

- dataset records;
- soil-series descriptions;
- ecological site information;
- GIS download pages;
- map-product documentation;
- publications database;
- project pages;
- working-group pages;
- field observations;
- methods and validation pages;
- versioned release notes.

Before implementing collections, define:

- frontmatter schema;
- required metadata;
- stable IDs;
- slug policy;
- release/version fields;
- citation format;
- status vocabulary;
- relationships to AKSDB registry records.

---

# 25. Recommended Next Steps

## Highest priority

1. Confirm all navigation routes exist or temporarily disable links that do not.
2. Confirm `www.aksoildatabank.org` redirects to the selected canonical domain.
3. Verify the live site on desktop and mobile.
4. Confirm Cloudflare deploys automatically after a small GitHub test commit.
5. Add a favicon based on the AKSDB emblem.
6. Add a social-sharing image and Open Graph metadata.
7. Add a contact method that does not lead to a missing route.
8. Review the final disclaimer with project leadership.

## Content development

1. Replace the AKSDB Database figure placeholder.
2. Finalize figure captions.
3. Finalize homepage overview and bullet wording.
4. Create Map, Database, and Resources pages.
5. Add project and partner acknowledgments.
6. Add citation guidance.
7. Add version and last-updated information.
8. Add data limitations and intended-use statements.

## Technical improvements

1. Add a custom 404 page:

```text
src/pages/404.astro
```

2. Add canonical metadata.
3. Add Open Graph and social-card metadata.
4. Add sitemap support.
5. Add `robots.txt`.
6. Add a skip link.
7. Add performance testing with Lighthouse.
8. Add image dimension attributes where missing.
9. Consider local hosting of Open Sans if avoiding third-party font requests becomes important.
10. Consider Cloudflare Web Analytics if project policy permits.

## Repository documentation

Recommended supporting files:

```text
README.md
HANDOFF.md
DEPLOYMENT.md
CONTENT_GUIDE.md
CONTRIBUTING.md
```

Suggested division:

- `README.md`: short project overview and local setup;
- `HANDOFF.md`: full project status and design/deployment history;
- `DEPLOYMENT.md`: Cloudflare-specific deployment procedures;
- `CONTENT_GUIDE.md`: instructions for adding pages, figures, and captions;
- `CONTRIBUTING.md`: code and contribution practices.

---

# 26. Suggested README Quick Start

A concise project README could include:

```markdown
## Local development

```bash
npm install
npm run dev
```

Open:

http://localhost:4321/

## Production build

```bash
npm run build
npm run preview
```

## Deployment

Push to `main`. Cloudflare Pages automatically builds with:

- Build command: `npm run build`
- Output directory: `dist`
```

---

# 27. Maintenance Checklist

Before each meaningful production update:

- [ ] Pull latest `main`
- [ ] Run `npm install` if dependencies changed
- [ ] Run `npm run dev`
- [ ] Check desktop layout
- [ ] Check mobile layout
- [ ] Test comparison slider
- [ ] Test every navigation link
- [ ] Check image paths
- [ ] Confirm alt text and captions
- [ ] Run `npm run build`
- [ ] Commit changes
- [ ] Push to `main`
- [ ] Confirm Cloudflare build succeeds
- [ ] Check `https://aksoildatabank.org`
- [ ] Check browser cache or hard-refresh if the old version appears

---

# 28. Last Known Working State

At this handoff:

- Astro project is configured and builds successfully.
- Local development runs at `http://localhost:4321/`.
- Global CSS is active.
- Open Sans typography is active.
- Header and navigation resemble AKVEG.
- Navigation categories are Home, Map, Database, and Resources.
- AKSDB logo is displayed prominently in the header.
- Homepage title and subtitle are centered.
- Dark call-to-action buttons are implemented.
- Interactive imagery slider is working.
- Overview text and semantic bullet list are implemented.
- AKSDB Map and AKSDB Database are separate components.
- The AKSDB Map preliminary figure is displayed from:
  `public/images/aksdb-map-prelim-figure.jpg`.
- Footer, contact information, and disclaimer are implemented.
- Changes are committed and pushed to GitHub.
- Cloudflare Pages is connected to the GitHub repository.
- Production deployment is complete.
- The custom domain `https://aksoildatabank.org` is connected.

---

# 29. Resume Point

The core homepage design and deployment work are complete.

The next development session should begin by:

1. checking the live production site;
2. confirming navigation route behavior;
3. creating the Map, Database, and Resources pages;
4. replacing any remaining placeholders;
5. adding metadata, favicon, sitemap, and a custom 404 page;
6. documenting content-editing conventions for future contributors.

The site should continue to be developed as a static Astro scientific portal unless a future requirement clearly needs server-side rendering, authentication, dynamic APIs, or Cloudflare Worker functionality.
