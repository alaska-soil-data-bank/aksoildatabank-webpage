---
layout: ../layouts/PageLayout.astro
title: AI & Computational Assistance Policy | AK Soil Databank
description: How the Alaska Soil Data Bank project uses, and does not use, generative AI.
---

# Artificial Intelligence & Computational Assistance Policy

**Alaska Soil Data Bank (AKSDB) Project**  
*Effective Date: November 2026 | Version 1.0*

---

## Policy Overview & Core Philosophy

The Alaska Soil Data Bank (AKSDB) is committed to scientific transparency, open science, and peer trust. As computational tools and Large Language Models (LLMs) become integrated into scientific workflows, establishing clear, auditable boundaries for their use is essential to maintain public confidence.

This policy outlines where AI assistance is transparently integrated into computational workflows and where it is strictly prohibited.

---

## 1. Permitted Uses of Generative AI & LLMs

Generative AI and LLM tools are utilized as software development accelerators, brainstorming partners, and technical documentation assistants. Permitted uses include:

* 💻 **Code & Scripting Infrastructure:** Writing and optimizing Python, R, SQL, and Bash scripts for data ingestion, schema validation, geospatial transformations, and automated GitHub Actions workflows.
* 🏗️ **Technical Schema & Data Modeling:** Brainstorming table relational structures, drafting JSON schemas for 2D pedon vector models, and constructing initial crosswalk dictionaries (e.g., WoSIS to AKSDB method alignments).
* 🌐 **Web Infrastructure & Layout Templating:** Drafting website layouts, Astro component structures, Markdown pages (`.md`), and standard operational documentation that requires continuous automated updating.
* 📝 **Summarization & Material Consolidation:** Consolidating extensive technical specifications, summarizing multi-document software release notes, and refining developer handoff guides (`CLAUDE.md`, `README.md`).

---

## 2. Prohibited Uses & Strict Human-Only Directives

To guarantee that scientific conclusions, pedological interpretations, and prose remain 100% authentic and accountable, the following strict boundaries are enforced:

* 🚫 **No AI-Generated Scientific Manuscripts:** Generative AI is **strictly prohibited** from writing prose, drafting sections, or generating content for peer-reviewed journal manuscripts (e.g., submissions to *Computers & Geosciences*, *Earth System Science Data*, or *Environmental Research Letters*).
* 🧠 **Outlining & Brainstorming Only:** LLMs may be used during the initial conceptual phase to brainstorm section headings or review outline completeness. Once manuscript writing begins, all prose, synthesis, and discussion are authored entirely by human researchers.
* 🔍 **Auditable Writing Trail:** All working manuscript drafts are developed in public Overleaf projects synced directly to public GitHub repositories. Line-by-line Git commit logs provide an immutable, timestamped audit trail proving human authorship, thought evolution, and editing history.
* 📊 **No Synthetic Data Generation:** Generative AI tools are strictly forbidden from fabricating, imputing, or synthesizing soil profile observations, laboratory properties, spatial prediction rasters, or validation statistics. All data products are strictly grounded in empirical observations and transparent mathematical models.

---

## 3. Webpages & Operational Documentation vs. Manuscripts

We distinguish between **operational web documentation** and **peer-reviewed scientific manuscripts**:

| Dimension | Webpages & Technical Documentation | Scientific Manuscripts & Preprints |
| :--- | :--- | :--- |
| **Primary Role** | Operational user guidance, layout navigation, dynamic build tables. | Rigorous scientific synthesis, empirical evaluation, pedological theory. |
| **AI Engagement** | High (Templating, layout drafting, automated pipeline reporting). | **Zero prose generation** (Human-authored; AI limited to outline brainstorming). |
| **Auditability** | Public GitHub repo (`aksoildatabank-webpage`). | Public Git commit log, live Overleaf read-only link, and Obsidian scratchpad. |
| **Update Mechanism** | Semi-automated builds (Astro, GitHub Actions). | Fully manual human revisions with tagged release DOIs. |

---

## 4. Citation & Transparency Statement

Every peer-reviewed publication originating from the AKSDB project includes a formal transparency statement acknowledging this policy:

> *"**Human Authorship & Auditability Statement:** This manuscript was authored transparently in the open. The live working draft, unedited commit history, and complete audit trail demonstrating 100% human writing, thought evolution, and scratch analyses are publicly accessible via our Open Science hub."*
