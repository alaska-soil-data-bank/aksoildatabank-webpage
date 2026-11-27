---
layout: ../layouts/PageLayout.astro
title: Database | AK Soil Databank
description: AKSDB-Point profile database and AKSDB-Schema relational data model.
---

# AKSDB Database & Relational Schema Hub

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

## 1. AKSDB-Point Overview (`v0.1.1`)

The **Alaska Soil Data Bank Point Database (`AKSDB-Point`)** is an open compilation of harmonized soil, permafrost, and peatland profile observations spanning boreal, Subarctic, and Arctic Alaska.

* **Dataset Scope:** 8,000+ pedon locations compiled across 14 historic and active data packages (`ds_iid`).
* **Provenance Gating:** Every record maintains full relational traceability back to its original raw source delivery file via deterministic UUIDv5 identifiers.
* **7-Stage Curation Lifecycle:** Datasets move through inventory, triage, annotation, vocabulary reconciliation, schema transformation, validation, and product export stages before public release.
* **Open Access:** Distributed under Creative Commons Attribution 4.0 (CC-BY 4.0) with complete metadata cataloging.

---

## 2. AKSDB-Schema Architecture (`v0.2.1`)

`AKSDB-Schema` is a normalized, 16-table relational domain model designed specifically to handle the physical complexity of high-latitude soil morphology, permafrost cryostructures, and peatland stratigraphy.

### Key Structural Innovations:
1. **Decoupled Horizon Component Model:** Replaces single-horizon assumptions with a relational `horizon_component` table that captures cryoturbated organic inclusions, interbedded sand/silt lenses, and volumetric ice fractions within the same depth interval.
2. **Orthogonal 4-Facet Method Coding:** 1,703 analytical method terms mapped across 208 active method families, specifying preparation state, analytical basis, dispersion/pretreatment, and laboratory procedures.
3. **SKOS Domain Vocabularies:** 143 standardized lookup dictionaries aligning USDA Field Book, Keys to Soil Taxonomy (13th ed.), and specialized Arctic cryostratigraphy terms.

---

## 3. Technical Documentation & Developer Resources

* 📜 **Schema Specification:** Download the full field-by-field AKSDB Schema v0.2.1 Data Dictionary.
* 📑 **Zenodo Technical Report:** Read the v0.2.1 Schema & Vocabulary Manual.
* 💻 **GitHub Repository:** Access ingestion scripts, validation tools, and vocabularies.

---

## 4. AI & Computational Assistance Policy

To ensure scientific transparency and maintain public trust, the Alaska Soil Data Bank project operates under an explicit policy regarding the use of Large Language Models and AI tools across our codebases, website, and scientific manuscripts.

* **Allowed Uses:** Technical schema design, boilerplate code and scripting, documentation templating, data consolidation, and brainstorming.
* **Prohibited Uses:** Generative AI is strictly prohibited from writing or producing peer-reviewed scientific manuscripts (beyond initial outline brainstorming). All manuscript writing is 100% human-authored, auditable, and traceable via public Git commit logs.
* **Web Operational Materials:** Webpages and standard documentation rely on semi-automated builds and templates, while scientific manuscripts undergo full human editorial auditability.
