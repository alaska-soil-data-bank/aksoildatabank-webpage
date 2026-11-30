---
layout: ../layouts/PageLayout.astro
title: Database | AK Soil Databank
description: AKSDB-Point profile database and AKSDB-Schema relational data model.
---

# AKSDB Database & Relational Schema

Welcome to the central technical hub for the **Alaska Soil Data Bank Profile Database (`AKSDB-Point`)** and **Relational Schema Engine (`AKSDB-Schema`)**.

<!--
---

<aside class="callout">

<p class="callout-title">Interactive Database Explorer Status</p>

🛠️ **Web Query Engine Under Construction:** The interactive online profile query builder (`explore.aksoildatabank.org`) is currently in active development. In the interim, complete harmonized dataset releases are available as static GeoPackage (`.gpkg`), SQLite (`.sqlite`), and Parquet snapshots.
* 📦 **Download Latest Point Database:** Box Data Mirror (AKSDB-Point v0.1.1) | Zenodo Archive Snapshot
* 🔄 **Track Schema & Data Versions:** View full line-item DOIs and changelogs on the [Master Versions Matrix](/versions#point-data).

</aside>

---
-->

## 1. AKSDB-Point Database (`v0.1.1`)

The **Alaska Soil Data Bank Point Database (`AKSDB-Point`)** is a harmonized, model-ready compilation of soil and permafrost observations across Alaska. Two versions exist in parallel - a complete version used for internal AKSDB Working Group modeling purposes that includes all curated and harmonized data (**`AKSDB-Point``**), and a public release which includes only those point data that are publicly available (i.e. on public lands, not governed by any private data sharing or non-disclosure agreement (**`AKSDB-Point-Public`**). This partitioning is achieved through scripts that filter observation records based on dataset-level governance flags (`access\_restriction`, `license\_type`) and land ownership overlays. The public compilation script generates **`AKSDB-Point-Public`** as a strict subset of the master database, ensuring all public releases strictly comply with CC-BY 4.0 open-data guidelines and non-disclosure agreements without altering the underlying schema or UUIDv5 persistent identifiers."

* **Dataset Scope:** 35,000+ pedon locations compiled across 14 historic and active data packages (`ds_iid`). The public dataset is approximately 8,000+ points.
* **Provenance Transparency:** Every record maintains full relational traceability back to its original raw source delivery file via deterministic UUIDv5 identifiers.
* **7-Stage Curation Lifecycle:** Datasets move through inventory, triage, annotation, vocabulary reconciliation, schema transformation, validation, and product export stages before public release.
* **Open Access:** Distributed under Creative Commons Attribution 4.0 (CC-BY 4.0) with complete metadata cataloging.

---

## 2. AKSDB-Schema Architecture (`v0.2.1`)

**`AKSDB-Schema`** is a normalized, 16-table relational data model designed specifically to handle the physical complexity of permafrost-affected soil morphology and permafrost characteristics.

### Key Structural Innovations:
1. **Decoupled Horizon Component Model:** Replaces single-horizon assumptions with a relational `horizon_component` table that captures cryoturbated materials, interbedded sand/silt lenses, and volumetric ice fractions within the same depth interval.
2. **4-Facet Method Coding:** 1,703 analytical method terms mapped across 208 active method families, specifying preparation state, analytical basis, dispersion/pretreatment, and laboratory procedures.
3. **SKOS Domain Vocabularies:** 143 standardized lookup dictionaries aligning USDA Field Book, Keys to Soil Taxonomy (13th ed.), and specialized terminology for permafrost-affected soils and cryostructures.

---

## 3. Technical Documentation & Developer Resources

* **Schema Specification:** [View the full field-by-field AKSDB Schema v0.2.1 Data Dictionary](/database/schema-reference). *In production as of 27NOV2026*
* **Zenodo Technical Report:** Read the v0.2.1 Schema & Vocabulary Manual. *In production as of 27NOV2026*
* **GitHub Repository:** Access ingestion scripts, validation tools, and vocabularies.

---
