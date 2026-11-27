---
layout: ../../layouts/PageLayout.astro
title: Projects | AK Soil Databank
description: Statewide and regional projects of the Alaska Soil Data Bank.
---

# Projects Directory — Alaska Soil Data Bank (AKSDB)

The **Alaska Soil Data Bank (AKSDB)** portfolio spans both **Statewide Flagship Infrastructure Projects** that deliver harmonized point databases and high-resolution spatial prediction grids across the entire state of Alaska, as well as **Focal Regional Curation Projects** developed in partnership with regional long-term research programs, field stations, and indigenous land management entities.

---

## Portfolio Summary Matrix

| Project Identifier | Project Name | Scope & Extent | Profile / Sample Count | Primary Product & Link | Access Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`aksdb-point`** | **Statewide Soil Profile Database** | Statewide Alaska | 8,000+ Profiles / 35,000+ Samples | **[Explore Database & Schema →](/database)** | Public (CC-BY 4.0) |
| **`alaska-dsm-10m`** | **Statewide 10 m Digital Soil Mapping** | Statewide Alaska (1.5M km²) | 10 m Spatial Grids (COG) | **[Explore Spatial Maps →](/maps)** | Public (CC-BY 4.0) |
| **`lower-kenai-peatlands`** | **Lower Kenai Peatland Synthesis** | Kenai Lowlands, AK | 142 Profiles / 680 Samples | **[View Regional Project →](/projects/lower-kenai)** | Public (CC-BY 4.0) |
| **`bonanza-creek-lter`** | **Bonanza Creek LTER Profile DB** | Interior Alaska Boreal Forest | 315 Profiles / 1,420 Samples | **[View Regional Project →](/projects/bonanza-creek)** | Public (CC-BY 4.0) |
| **`tundra-sc-synthesis`** | **Tundra-SC Profile Compilation** | Arctic & Subarctic Tundra | 1,240 Profiles / 5,100 Samples | **[View Regional Project →](/projects/tundra-sc)** | Public (CC-BY 4.0) |
| **`nunapitchuk-cryo`** | **Nunapitchuk Permafrost & Cryo-Grids** | Yukon-Kuskokwim Delta | 48 Profiles / 210 Samples | *Metadata & Restricted Archive* | Restricted / Partner Access |

---

## 1. Statewide Flagship Projects

Statewide initiatives establish the foundational data architecture, standardized relational schemas, and baseline 10 m spatial predictions across all Alaska ecoregions.

### 🏛️ AKSDB-Point: Statewide Harmonized Soil Profile Database (`v0.1.1`)
* **Project Scope:** Statewide Alaska (Boreal, Maritime, Aleutian, Arctic, and Alpine ecozones).
* **Core Contribution:** 8,000+ rescued and harmonized soil profile locations, 16-table relational schema (`v0.2.1`), 1,703 analytical method terms mapped to 5 orthogonal use-time facets, and deterministic UUIDv5 lineage.
* **Primary Destination:** **[Explore Database, Schema ERDs, & Method Facets →](/database)**

### 🗺️ Alaska-DSM 10m: Statewide Digital Soil Predictions (`v0.1.7`)
* **Project Scope:** Statewide Alaska continuous 10 m raster grids.
* **Core Contribution:** 10 m resolution predictions for near-surface permafrost table depth, permafrost probability, peatland thickness, Soil Organic Carbon (SOC) stock density (0–30 cm, 0–100 cm, 0–200 cm), USDA Soil Taxonomy suborders, and non-soil mask v5.
* **Primary Destination:** **[Explore Interactive Web Map & Cloud Optimized GeoTIFFs →](/maps)**

---

## 2. Focal Regional Curation Projects

Regional projects focus on high-density data rescue, local ecological partnerships, specialized cryoturbation/peatland sampling, and targeted high-resolution mapping.

### 🌲 Lower Kenai Peatland Synthesis (`lower-kenai-peatlands`)
* **Location:** Kenai Lowlands, Southcentral Alaska.
* **Focus:** Deep peat accumulation, carbon stock dynamics, volumetric ice contents, and water table fluctuations across boreal peatland complexes.
* **Page Destination:** **[Read Lower Kenai Peatland Project Documentation →](/projects/lower-kenai)**

### 🌲 Bonanza Creek LTER Soil Profile Database (`bonanza-creek-lter`)
* **Location:** Interior Alaska Boreal Forest (Tanana Flats, Caribou-Poker Creeks Research Watershed).
* **Focus:** Long-term ecological research data rescue, succession dynamics following wildfire, moss/organic horizon thickness, and active layer thermal regimes.
* **Page Destination:** **[Read Bonanza Creek LTER Project Documentation →](/projects/bonanza-creek)**

### 🧊 Tundra-SC: Circumpolar Tundra Soil Carbon Synthesis (`tundra-sc-synthesis`)
* **Location:** Arctic Coastal Plain, Foothills, and Yukon-Kuskokwim Delta Tundra.
* **Focus:** Harmonization of tundra profile observations, cryoturbated organic pockets, permafrost ground ice structures, and high-latitude carbon accounting.
* **Page Destination:** **[Read Tundra-SC Synthesis Project Documentation →](/projects/tundra-sc)**

---

## 3. Adding New Regional Projects

To maintain a standardized, low-friction directory structure, each new regional project added to the Alaska Soil Data Bank must include:
1. A registered Dataset IID (`ds_iid`) in `03-registry/aksdb--projects.csv`.
2. A single Markdown page created at `src/pages/projects/<ds_iid>.md` following the standard 5-section project layout (Metadata, Background, Lineage, Downloads, Citation).
3. An updated entry in the summary matrix on this page and the master **[Versions & Deliverables matrix](/versions#regional-projects)**.
