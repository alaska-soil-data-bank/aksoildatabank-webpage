---
layout: ../layouts/PageLayout.astro
title: Versions & Deliverables | AK Soil Databank
description: Version lineage, DOIs, code repositories, data endpoints, and manuscript drafts across the Alaska Soil Data Bank ecosystem.
---

# Versions & Deliverables

This page documents the complete version lineage, persistent digital object identifiers (DOIs), code repositories, data distribution endpoints, and living manuscript drafts across the Alaska Soil Data Bank (AKSDB) ecosystem.

Following open-science standards, components evolve on decoupled semantic versioning cycles (v0.X.Y pre-release phase prior to formal peer-reviewed publication at v1.0.0).

---

## 1. Schema & Data Model (**`aksdb-schema`**) {#schema}

The relational data model, orthogonal method-facet taxonomy, SKOS domain vocabularies, and 2D pedon vector specifications.

| Component / Target | Current Version | Release Status | Primary Code & Spec Endpoints | Associated Documents & Draft Deliverables |
| :--- | :--- | :--- | :--- | :--- |
| **`aksdb-schema`**<br>*(Relational Data Model)* | **v0.2.1** | Active Dev | • GitHub Schema Repo<br>• Zenodo Archive Placeholder | • **Draft Outline:** [Data Model](/drafts/paper-1-schema.pdf)<br>• **Live Paper:** Overleaf Read-Only Link<br>• **Schema Specification:** Zenodo Tech Report PDF |

* **Key Innovations:** 16 normalized relational tables, `horizon_component` sub-horizon facies decoupling, 5-facet analytical method encoding, and JSON 2D pedon morphology models.

---

## 2. Point Database (**`aksdb-point` & `aksdb-point-public`**) {#point-data}

The harmonized compilation of harmonized historical, thesis, agency, and research soil profile observations across Alaska.

| Component / Target | Current Version | Release Status | Primary Data & Code Endpoints | Associated Documents & Draft Deliverables |
| :--- | :--- | :--- | :--- | :--- |
| **`aksdb-point`**<br> | **v0.1.1** | Candidate Build | • GitHub Ingest Repo<br>• Box GeoPackage Download (for `aksdb-point-public` br>• NSF Arctic Data Center Vault (for `aksdb-point-public`) | • **Draft Outline:** [Point Data Descriptor](/drafts/paper-2-point-data.pdf)<br>• **Live Paper:** Overleaf Read-Only Link<br>• **Journal Target:** *Earth System Science Data (ESSD)* |

* **Database Coverage:** > 35,000+ profiles harmonized through a 7-stage curation pipeline with deterministic UUIDv5 record provenance and CRediT curator attribution.

---

## 3. Spatial Products (**`aksdb-grids-10m`**) {#spatial-products}

Statewide 10 m resolution spatial predictions of near-surface permafrost, peatland extent and depth, USDA Soil Taxonomy orders, and non-soil masks.

| Component / Target | Current Version | Release Status | Primary Data & Code Endpoints | Associated Documents & Draft Deliverables |
| :--- | :--- | :--- | :--- | :--- |
| **`aksdb-grids-10m`**<br>*(Statewide Grids)* | **v0.1.7** | Candidate Build | • GitHub ML Modeling Repo<br>• Box COG Raster Mirror<br>• Map Explorer | • **Draft Outline:** [Alaska-DSM 10m Spatial Product Suite](/drafts/paper-3-spatial-dsm.pdf)<br>• **Live Paper:** [Overleaf Read-Only Link](https://www.overleaf.com/project/6b09e908d00fdaea4b1dd928/share#16bbe9065196c924e3cfd5d167c69aa054e754dd0c70a298), [Git Audit Log](https://github.com/alaska-soil-data-bank/manuscript-M084-aksdb-alaska-dsm-10m/commits/main/main.tex)<br>• **Changelog:** View CHANGELOG.md |

* **Modeling Stack:** 3-model machine learning ensemble (CatBoost + Random Forest + GBM) trained on 175 terrain, Dynamic World, and disturbance covariates under non-soil mask v5.

---

## 4. Regional Projects & Focal Studies {#regional-projects}

High-resolution regional data rescue and harmonization, targeted local mapping, and community-partnered soil and permafrost syntheses integrated into the AKSDB ecosystem.

| Regional Project | Current Version | Access Level | Primary Data & Map Endpoints | Associated Documentation & Scratchpad |
| :--- | :--- | :--- | :--- | :--- |
| **Lower Kenai Peatlands** | **v0.1.0** | **Public** (CC-BY 4.0) | • Box Data Package<br>• GEE Layer | • **Project Page:** [Lower Kenai Overview] <!-- (/projects/lower-kenai)<br> --> • **Scratchpad:** Lower Kenai Project Notes |
| **Bonanza Creek LTER DSP Project** | **v0.1.0** | **Public** (CC-BY 4.0) | • Box Data Package<br>• LTER Portal | • **Project Page:** [Bonanza Creek Overview] <!-- (/projects/bonanza-creek)<br> --> • **Scratchpad:** Bonanza Creek LTER DSP Project Notes |
