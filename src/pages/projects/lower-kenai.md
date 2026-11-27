---
layout: ../../layouts/PageLayout.astro
title: Lower Kenai Peatland Synthesis | AK Soil Databank
description: Lower Kenai peatland synthesis and rescued soil profile database.
---

# Lower Kenai Peatland Synthesis & Soil Profile Rescue

**Dataset Identifier:** `lower-kenai-peatlands`  
**Geographic Scope:** Kenai Lowlands, Southcentral Alaska  
**Access Tier:** Public (CC-BY 4.0)  
**Primary Data Package:** Download GeoPackage on Box / NSF ADC Vault  

---

## 1. Project Background & Scientific Objectives

The Kenai Lowlands in Southcentral Alaska contain extensive, carbon-dense peatland complexes—including floating mat fens, raised bogs, and forested peat plateaus—sitting at the southern margin of discontinuous permafrost in North America. Rapid climate warming, altered precipitation regimes, and invasive species encroachment threaten these maritime boreal peatlands.

This regional study rescues, digitizes, and harmonizes legacy soil profile descriptions and peat depth coring campaigns conducted across the Lower Kenai Peninsula over the past three decades. The primary objectives are:
* **Quantify Peat Carbon Accumulation:** Map vertical soil organic carbon (SOC) density down to basal mineral substrate across diverse peatland hydrological classes.
* **Support Fine-Scale Peatland Mapping:** Provide ground-truth soil profiles for 10 m and 20 m digital soil mapping of organic horizon thickness (>40 cm Histosols).
* **Track Southern Margin Vulnerability:** Assess thermal and hydrologic status at the southern edge of permafrost distribution.

---

## 2. Data Rescue & Curation Lineage

Data for the Lower Kenai synthesis were compiled from field notebooks, agency reports (USFWS, NRCS), graduate theses, and ecological monitoring transects established by KBNERR.

* **Raw Data Ingestion:** 320 pedon descriptions containing 1,450 individual horizon and layer samples.
* **Depth Harmonization:** Standardized to ground surface (0 cm), tracking both surface moss (Oi) and underlying sapric/hemic peat layers.
* **Laboratory Method Crosswalk:** Organic carbon determined via loss-on-ignition (LOI at 400°C) and elemental combustion analysis, harmonized using AKSDB orthogonal method facets (basis: oven-dry, prep: 2mm-sieved).
* **Record Minting:** Each pedon and horizon record is assigned an immutable, deterministic UUIDv5 hash (`lower-kenai-peatlands::pedon::<src_id>`).

---

## 3. Pedological & Permafrost Highlights

* **Dominant Soil Taxa:** Terric Cryosaprists, Typic Sphagnofibrists, Fibric Historthels, and Typic Cryaquods.
* **Organic Layer Thickness:** Ranges from 35 cm on forested margins to >450 cm in central basin fens.
* **Volumetric Carbon Density:** Mean SOC density in hemic/sapric peat layers ranges from 45 to 82 kg C/m³.
* **Substrate Contact:** Basal transitions terminate in glaciomarine clays, volcanic ash (tephra) layers, or gravelly outburst deposits.

---

## 4. Data Package Downloads & Spatial Integration

| Resource Type | Description | Link / Access |
| :--- | :--- | :--- |
| **Point Database (GeoPackage)** | Complete 16-table relational sqlite/GeoPackage snapshot. | Box Mirror / NSF ADC |
| **Flat CSV Summary** | Simplified site, horizon depth, %SOC, and bulk density table. | Download CSV |
| **Spatial Raster Masks** | 10 m probability rasters of Histosol presence across Kenai Lowlands. | GEE Asset Mirror |

---

## 5. Recommended Citation

Jelinski, N.A., and Kachemak Bay NERR Working Group (2026). *Alaska Soil Data Bank: Lower Kenai Peatland Synthesis and Rescued Soil Profile Database (v0.1.0)*. NSF Arctic Data Center.
