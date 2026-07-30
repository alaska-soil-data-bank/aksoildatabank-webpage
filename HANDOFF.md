# AK Soil Databank Website — Project Handoff

## Project Overview

**Project:** AK Soil Databank website
**Repository:** `aksoildatabank-webpage`
**Domain:** `https://aksoildatabank.org`
**Framework:** Astro
**Hosting plan:** GitHub → Astro → GitHub Actions → Cloudflare Pages
**Status:** Initial Astro setup complete; homepage development underway

---

# Current Architecture Decision

The site will be built as a modern static scientific data portal.

Primary goals:

* Fast loading
* Easy maintenance
* Version-controlled content
* Long-term sustainability
* Scientific/resource-oriented design
* Similar visual feel to the AKVEG website, but with original branding and content

Planned technology stack:

* Astro
* TypeScript
* Tailwind CSS (planned)
* GitHub repository
* Cloudflare Pages deployment
* Markdown/content collections for future data pages

---

# Current GitHub Status

Repository created:

```
aksoildatabank-webpage
```

Local development is working.

Astro development server successfully runs:

```
npm run dev
```

Local URL:

```
http://localhost:4321/
```

---

# Astro Setup

Created using:

```
npm create astro@latest .
```

Selected:

* Basic starter project
* TypeScript enabled
* Dependencies installed

GitHub repository is connected.

---

# Current File Organization

Target structure:

```
aksoildatabank-webpage/

src/
├── components/
│   ├── Navbar.astro
│   ├── Hero.astro
│   ├── FeatureCard.astro
│   └── Footer.astro
│
├── layouts/
│   └── BaseLayout.astro
│
└── pages/
    └── index.astro

public/
└── images/
    ├── logo/
    │   └── aksdb-logo.png
    │
    └── hero/
        ├── aksdb-hero-peat-nsp.webp
        └── aksdb-hero-satellite.webp
```

---

# Branding Assets

## Logo

File:

```
public/images/logo/aksdb-logo.png
```

Dimensions:

```
1024 × 235 px
```

Format:

PNG

Notes:

* Horizontal wordmark
* Suitable for navigation header
* Planned display height approximately 55–70 px

---

# Hero Images

Two hero assets have been selected.

## Background image

File:

```
public/images/hero/aksdb-hero-satellite.webp
```

Purpose:

* Main hero background
* Represents remote sensing / spatial data

## Overlay image

File:

```
public/images/hero/aksdb-hero-peat-nsp.webp
```

Purpose:

* Mapping/product visualization layer
* Demonstrates AK Soil Databank outputs

Dimensions:

Both images:

```
1200 × 676 px
```

Aspect ratio:

Approximately 16:9

Current decision:

Do not make a normal image carousel. Instead create a layered hero:

```
Satellite background
        +
Mapping overlay
        +
Text/buttons
```

This better communicates the purpose of the project.

---

# Current Homepage Design Goal

The homepage should have a similar feel to AKVEG:

Structure:

```
Header
    Logo
    Navigation

Hero
    Background imagery
    Mapping overlay
    Mission statement
    Buttons

Feature cards

News/updates

Footer
```

---

# Navigation Plan

Initial navigation:

```
Home
About
Soils
Maps
Publications
Contact
```

Future additions may include:

```
Vegetation
Downloads
Methods
Data Dictionary
```

---

# Components Started

## BaseLayout.astro

Purpose:

* Global HTML wrapper
* Page title
* Metadata
* Shared structure

Planned location:

```
src/layouts/BaseLayout.astro
```

---

## Navbar.astro

Purpose:

* Site header
* Logo
* Main navigation

Planned location:

```
src/components/Navbar.astro
```

Logo reference:

```
/images/logo/aksdb-logo.png
```

---

## Hero.astro

Purpose:

* Layered homepage hero

Planned behavior:

```
Satellite image
    ↓
Peat mapping overlay
    ↓
Text and buttons
```

Planned buttons:

```
Explore Soils
View Maps
```

---

# Current Issues / Open Questions

## 1. Hero image resolution

Current:

```
1200 × 676 px
```

This is acceptable for initial development.

Possible future improvement:

Create larger versions:

```
1920 × 1080
or
2400 × 1350
```

Convert photography to:

* WebP preferred
* JPG acceptable

Avoid PNG for photographs.

---

## 2. Hero overlay tuning

Need to adjust:

* opacity of peat mapping layer
* contrast
* text readability
* possible gradient overlay

Current concept:

```
background image
+
semi-transparent mapping layer
+
white text
```

---

## 3. Responsive design

Not implemented yet.

Need to handle:

* desktop navigation
* mobile menu
* hero height changes
* image cropping

---

## 4. Styling system

Tailwind CSS has not yet been added.

Decision:

Use Tailwind after the initial component structure is working.

---

# Recommended Next Steps

## Immediate

1. Finish BaseLayout
2. Finish Navbar
3. Build Hero component
4. Verify:

   * logo displays
   * both hero images load
   * overlay appearance is correct

---

## After homepage shell

Build:

1. Feature cards
2. Footer
3. Responsive navigation
4. Cloudflare Pages deployment

---

## Future Content Architecture

Planned Astro content collections:

```
content/

├── soils/
├── vegetation/
├── publications/
├── projects/
├── people/
├── news/
```

Example future pages:

* Soil series descriptions
* Ecological site information
* GIS downloads
* Publications database
* Maps
* Field observations

---

# Development Notes

Editor:

Currently using BBEdit.

Recommendation:

Switch to VS Code for Astro development.

Recommended extensions:

* Astro
* Prettier

---

# Last Known Working State

At handoff:

* GitHub repository created
* Astro running locally
* Assets added
* Homepage architecture planned
* Hero concept defined

Next session should continue with implementing and styling:

```
BaseLayout.astro
Navbar.astro
Hero.astro
index.astro
```

Then compare the visual result against the desired AKVEG-inspired layout.
