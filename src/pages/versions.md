---
layout: ../layouts/PageLayout.astro
title: Versions & Deliverables | AK Soil Databank
description: Version lineage, DOIs, code repositories, data endpoints, and manuscript drafts across the Alaska Soil Data Bank ecosystem.
---

# Versions & Deliverables

This page documents the complete version lineage, persistent digital object identifiers (DOIs), code repositories, data distribution endpoints, and living manuscript drafts across the Alaska Soil Data Bank (AKSDB) ecosystem.

Following open-science standards, components evolve on decoupled semantic versioning cycles (v0.X.Y pre-release phase prior to formal peer-reviewed publication at v1.0.0).

---

## 1. Schema & Data Model (AKSDB-Schema) {#schema}

The relational data model, orthogonal method-facet taxonomy, SKOS domain vocabularies, and 2D pedon vector specifications.

| Component / Target | Current Version | Release Status | Primary Code & Spec Endpoints | Associated Documents & Draft Deliverables |
| :--- | :--- | :--- | :--- | :--- |
| **AKSDB-Schema**<br>*(Relational Data Model)* | **v0.2.1** | Active Dev | • GitHub Schema Repo<br>• Zenodo Archive Placeholder | • **Draft Outline:** [2D Pedon & Volumetric Engine](/drafts/paper-1-schema.pdf)<br>• **Live Paper:** Overleaf Read-Only Link<br>• **Specification:** Zenodo Tech Report PDF |

* **Key Innovations:** 16 normalized relational tables, `horizon_component` sub-horizon facies decoupling, 5-facet analytical method encoding, and JSON 2D pedon morphology models.

---

## 2. Point Database (AKSDB-Point) {#point-data}

The harmonized compilation of rescued historical, thesis, agency, and research soil profile observations across boreal and Arctic Alaska.

| Component / Target | Current Version | Release Status | Primary Data & Code Endpoints | Associated Documents & Draft Deliverables |
| :--- | :--- | :--- | :--- | :--- |
| **AKSDB-Point**<br>*(Rescued Profile DB)* | **v0.1.1** | Candidate Build | • GitHub Ingest Repo<br>• Box GeoPackage Download<br>• NSF Arctic Data Center Vault | • **Draft Outline:** [Point Data Descriptor](/drafts/paper-2-point-data.pdf)<br>• **Live Paper:** Overleaf Read-Only Link<br>• **Journal Track:** *Earth System Science Data (ESSD)* |

* **Database Coverage:** 8,000+ profiles harmonized through a 7-stage curation pipeline with deterministic UUIDv5 record provenance and CRediT curator attribution.

---

## 3. Spatial Products (Alaska-DSM 10m) {#spatial-products}

Statewide 10 m resolution spatial predictions of near-surface permafrost, peatland extent and depth, USDA Soil Taxonomy orders, and non-soil masks.

| Component / Target | Current Version | Release Status | Primary Data & Code Endpoints | Associated Documents & Draft Deliverables |
| :--- | :--- | :--- | :--- | :--- |
| **Alaska-DSM 10m**<br>*(Statewide Grids)* | **v0.1.7** | Candidate Build | • GitHub ML Modeling Repo<br>• Box COG Raster Mirror<br>• GEE Map Explorer | • **Draft Outline:** [10m Spatial Product Suite](/drafts/paper-3-spatial-dsm.pdf)<br>• **Live Paper:** Overleaf Read-Only Link<br>• **Changelog:** View CHANGELOG.md |

* **Modeling Stack:** 3-model machine learning ensemble (CatBoost + Random Forest + GBM) trained on 175 terrain, Dynamic World, and disturbance covariates under non-soil mask v5.

---

## 4. Regional Projects & Focal Studies {#regional-projects}

High-resolution regional data rescue, local mapping, and community-partnered soil and cryosphere syntheses integrated into the AKSDB ecosystem.

| Regional Project | Current Version | Access Level | Primary Data & Map Endpoints | Associated Documentation & Scratchpad |
| :--- | :--- | :--- | :--- | :--- |
| **Lower Kenai Peatlands** | **v0.1.0** | **Public** (CC-BY 4.0) | • Box Data Package<br>• GEE Layer | • **Project Page:** [Lower Kenai Overview](/regional-projects/lower-kenai)<br>• **Scratchpad:** Obsidian Field Notes |
| **Bonanza Creek LTER** | **v0.1.0** | **Public** (CC-BY 4.0) | • Box Data Package<br>• LTER Portal | • **Project Page:** [Bonanza Creek Overview](/regional-projects/bonanza-creek)<br>• **Scratchpad:** Boreal Soil Matrix Notes |
| **Nunapitchuk Cryo-Grids** | **v0.1.0** | **Restricted** (Community Governance) | • Metadata Portal | • **Project Page:** [Nunapitchuk Metadata](/regional-projects/nunapitchuk)<br>• **Data Agreement:** Community Governance Policy |
| **Tundra-SC Synthesis** | **v0.1.0** | **Public** (CC-BY 4.0) | • Box Data Package<br>• Synthesis Repository | • **Project Page:** [Tundra-SC Overview](/regional-projects/tundra-sc)<br>• **Paper Draft:** Tundra-SC Synthesis Manuscript |
