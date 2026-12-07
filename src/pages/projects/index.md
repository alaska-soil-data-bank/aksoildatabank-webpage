---
layout: ../../layouts/PageLayout.astro
title: Projects | AK Soil Databank
description: Statewide and regional projects of the Alaska Soil Data Bank.
---

# Projects Directory — Alaska Soil Data Bank (AKSDB)

The **Alaska Soil Data Bank (AKSDB)** portfolio spans both **Statewide Flagship Infrastructure Projects** that deliver harmonized point databases and high-resolution spatial prediction grids across the entire state of Alaska, as well as **Focal Regional Projects** developed in partnership with regional long-term research programs, field stations, and indigenous land management entities.

---

## Summary Matrix

| Project Identifier | Project Name | Scope & Extent | Profile / Sample Count | Primary Product & Link | Access Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`aksdb-point`** | **Statewide Soil Profile Database** | Statewide Alaska | 8,000+ Profiles / 35,000+ Samples | **[Explore Database & Schema →](/database)** | Public (CC-BY 4.0) |
| **`aksdb-grids-10m`** | **Statewide 10 m Digital Soil Mapping** | Statewide Alaska (1.5M km²) | 10 m Spatial Grids (COG) | **[Explore Spatial Maps →](/maps)** | Public (CC-BY 4.0) |
| **`lower-kenai-peatlands`** | **Lower Kenai Peatland Synthesis** | Kenai Lowlands, AK | *TBD* | **[View Regional Project → *Forthcoming*] <!-- (/projects/lower-kenai)** --> | Public (CC-BY 4.0) |
| **`bonanza-creek-lter`** | **Bonanza Creek LTER Profile DB** | Interior Alaska Boreal Forest | *TBD* | **[View Regional Project → *Forthcoming*] <!-- (/projects/bonanza-creek)** --> | Public (CC-BY 4.0) |

---

## 1. Statewide Flagship Projects

Statewide initiatives establish the foundational data architecture, standardized relational schemas, and baseline 10 m spatial predictions across all Alaska ecoregions.

### aksdb-point: Statewide Harmonized Soil Profile Database (`v0.1.1`)
* **Project Scope:** Statewide Alaska
* **Core Contribution:** > 35,000+ rescued and harmonized soil profile and permafrost observation locations, 16-table relational schema (`v0.2.1`), 1,703 analytical method terms mapped to 5 orthogonal use-time facets, and deterministic UUIDv5 lineage.
* **Crosslinks:** **[Explore Database, Schema ERDs, & Method Facets →](/database)**

### aksdb-grids-10m: Statewide Digital Soil Predictions (`v0.1.7`)
* **Project Scope:** Statewide Alaska continuous 10 m raster grids.
* **Core Contribution:** 10 m resolution predictions for near-surface permafrost presence, shallow and deep peat presence, US Soil Taxonomy suborders, as well as a project-specific non-soil mask (`v5`).
* **Crosslinks:** **[Explore Interactive Web Map & Cloud Optimized GeoTIFFs →](/maps)**

---

## 2. Focal Regional Projects

Regional projects focus on high-density data rescue, local partnerships, specific applications, specialized sampling, and targeted high-resolution mapping.

### Lower Kenai Peatland Synthesis and Carbon Mapping (`lower-kenai-peatlands`)
* **Location:** Lower Kenai Peninsula, Southcentral Alaska.
* **Focus:** Peatland distribution, peat depth, and peatland carbon stocks.
* **Crosslinks:** **[Read Lower Kenai Peatland Project Documentation → *Forthcoming*] <!-- (/projects/lower-kenai)** -->

### Bonanza Creek LTER Dynamic Soil Properties (DSP) Project (`bonanza-creek-lter`)
* **Location:** Interior Alaska Boreal Forest (Tanana Flats, Caribou-Poker Creeks Research Watershed).
* **Focus:** Long-term data rescue and harmonization, integration of dynamic temperature and moisture datasets.
* **Corsslinks:** **[Read Bonanza Creek LTER DSP Project Documentation → *Forthcoming*] <!-- (/projects/bonanza-creek)** -->

---

## 3. Adding New Regional Projects

To maintain a standardized, low-friction directory structure, each new regional project added to the Alaska Soil Data Bank must include:
1. A registered AKSDB Project IID (`project_iid`) in `03-registry/aksdb--projects.csv`.
2. A single Markdown page created at `src/pages/projects/<project_iid>.md` following the standard 5-section project layout (Metadata, Background, Lineage, Downloads, Citation).
3. An updated entry in the summary matrix on this page and the master **[Versions & Deliverables matrix](/versions#regional-projects)**.
