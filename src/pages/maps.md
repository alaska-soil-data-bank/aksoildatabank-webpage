---
layout: ../layouts/PageLayout.astro
title: Maps | AK Soil Databank
description: Alaska-DSM 10m statewide digital soil maps and spatial products.
---

# Alaska-DSM 10m: Statewide Digital Soil Mapping & Spatial Products

Welcome to the spatial products portal for the **Alaska Soil Data Bank (AKSDB)**. This hub provides access to high-resolution (10 m) statewide predictions of permafrost dynamics, peatland extent, soil organic carbon (SOC) stocks, and USDA Soil Taxonomy classes across Alaska.

---

## 🚀 Quick Access & Interactive Tools

| Resource | Description | Endpoint Link |
| :--- | :--- | :--- |
| 🗺️ **Interactive Web GIS** | Explore 10m statewide prediction rasters online in Earth Engine. | **[Launch Web Map App](https://maps.aksoildatabank.org)** |
| 📦 **Download Raster COGs** | Access raw Cloud-Optimized GeoTIFFs (COGs) for GIS analysis. | **[Box Public COG Mirror](https://box.com)** \| **[Zenodo Archive](https://zenodo.org)** |
| 📜 **Model Code & Pipelines** | Machine learning ensemble code and non-soil mask v5 scripts. | **[GitHub Repository](https://github.com)** |
| 📄 **Manuscript Draft** | Read live working paper draft on 10m spatial modeling protocols. | **[View Overleaf Draft & Audit Log](/versions#spatial-products)** |

---

## 📊 Overview of Spatial Products (`Alaska-DSM 10m v0.1.7`)

The `Alaska-DSM 10m` framework produces high-latitude digital soil maps at **10-meter spatial resolution** projected in **Alaska Albers Equal Area (EPSG:3338)**. All raster products are served as Cloud-Optimized GeoTIFFs (COGs) for seamless web streaming and desktop GIS integration.

### Primary Predicted Variables:

1. **Permafrost Dynamics & Active Layer Thickness (ALT):**
   * Near-surface permafrost occurrence probability (0–100%).
   * Active Layer Thickness (cm) continuous predictions.
   * Ground ice content class distributions.

2. **Peatland & Soil Organic Carbon (SOC) Stocks:**
   * Organic soil layer thickness (cm) and peatland boundary extent.
   * Volumetric SOC stock density (kg C / m²) for standard depth intervals (0–30 cm, 0–100 cm, 0–200 cm).
   * Rockiness-corrected volumetric carbon stock accounting.

3. **USDA Soil Taxonomy Classification:**
   * Order-level spatial predictions (Gelisols, Histosols, Spodosols, Inceptisols, Entisols, Mollisols, Andisols).
   * Suborder probability surfaces (e.g., Turbels, Orthels, Histels, Cryods).

4. **Physical & Chemical Soil Properties:**
   * Fine-earth particle size fractions (Sand, Silt, Clay %).
   * Coarse fragment volumetric percentage (>2 mm).
   * Soil pH and volumetric water content regimes.

---

## 🛠️ Predictive Modeling Architecture

The `Alaska-DSM 10m` predictive modeling framework combines nationwide point data from `AKSDB-Point v0.1.1` with a multi-sensor environmental covariate stack.

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                           175 ENVIRONMENTAL COVARIATE STACK                             │
├───────────────────────────────┬───────────────────────────────┬─────────────────────────┤
│ Terrain & Geomorphology       │ Optical & SAR Remote Sensing  │ Climate & Hydrology     │
│ • GEDTM30 DEM (30m → 10m)     │ • Sentinel-1 C-band SAR       │ • CHELSA Climate v2.1   │
│ • Slope, Aspect, TWI, TPI     │ • Sentinel-2 MSI Multi-season │ • Snow Cover Duration   │
│ • Geomorphon landform classes │ • Landsat 8/9 Thermal (TIRS)  │ • Permafrost Zonation   │
└───────────────────────────────┴───────────────────────────────┴─────────────────────────┘
                                                │
                                                ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                    MACHINE LEARNING ENSEMBLE & MASKING PIPELINE                         │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│  1. Spatial Cross-Validation (Group K-Fold by HUC-8 Watershed)                          │
│  2. CatBoost / Random Forest / Gradient Boosting Ensemble                               │
│  3. Non-Soil Mask v5 Filter (Glaciers, Open Water, Exposed Bedrock, Urban Infrastructure)│
└─────────────────────────────────────────────────────────────────────────────────────────┘
                                                │
                                                ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                              10m CLOUD-OPTIMIZED GEOTIFFS                               │
│                (Hosted on Box, AWS S3, and maps.aksoildatabank.org)                     │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Versioning & Product Lineage

For detailed version tracking, checksums, and permanent DOIs across releases, visit the **[Master Versions & Deliverables Page](/versions#spatial-products)**.

| Release Version | Target Date | Spatial Resolution | CRS Projection | Data Access Endpoints | Associated Manuscripts & Specs |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`v0.1.7`** *(Current)* | Oct 2026 | 10 m | EPSG:3338 | • [Box COG Mirror](https://box.com)<br>• [GitHub Code](https://github.com) | • **Changelog:** `CHANGELOG.md`<br>• **Draft Paper:** [ESSD 10m Spatial Grids](/versions#spatial-products) |
| **`v0.2.0`** *(Beta)* | Dec 2026 | 10 m | EPSG:3338 | • [Zenodo Pre-Release](https://zenodo.org)<br>• [GEE Viewer](https://maps.aksoildatabank.org) | • **Data Descriptor:** *ESSD (In Prep)* |
| **`v1.0.0`** *(Public)* | Q2 2027 | 10 m | EPSG:3338 | • [NSF Arctic Data Center Vault](https://arcticdata.io)<br>• [Zenodo DOI](https://zenodo.org) | • **Journal Article:** *Earth System Science Data* |

---

## 📖 Recommended Citation

```bibtex
@dataset{aksdb_dsm_10m_2026,
  author       = {Jelinski, Nicolas A. and Contributors},
  title        = {Alaska Soil Data Bank (Alaska-DSM 10m): Statewide 10-meter Digital Soil Maps of Permafrost, Peatlands, and Carbon Stocks},
  publisher    = {Zenodo},
  version      = {v0.1.7},
  year         = {2026},
  doi          = {10.5281/zenodo.XXXXXXX},
  url          = {https://aksoildatabank.org/maps}
}
```

---

## 🤖 AI & Computational Governance Notice

All spatial prediction models, non-soil masking scripts, and covariate extraction pipelines are deterministically generated using open-source Python and R scripts. LLMs are used strictly for code debugging and workflow documentation; all predictive modeling decisions, validation protocols, and scientific manuscript writing are 100% human-directed and auditable. See our **[AI & Computational Assistance Policy](/ai-policy)** for full transparency standards.
