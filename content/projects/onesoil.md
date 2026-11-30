---
title: "OneSoil"
subtitle: "AI-powered precision agriculture and field intelligence platform"
slug: "onesoil"
summary: "Built the satellite data pipelines, field-boundary and crop models with their MLOps, and the LangChain AI Agronomist with agronomy RAG behind OneSoil, a precision-agriculture platform for farmers and agronomists."
url: "https://onesoil.ai/"
role: "AI Engineer"
company: "OneSoil"
domain: "Precision agriculture / remote sensing"
cover: "/images/projects/onesoil/1-cover.webp"
gallery:
  - src: "/images/projects/onesoil/1-cover.webp"
    caption: "OneSoil: AI-powered precision agriculture and field intelligence"
  - src: "/images/projects/onesoil/2-journey.webp"
    caption: "User journey: from adding a field to acting on its daily review"
  - src: "/images/projects/onesoil/3-ai-agronomist.webp"
    caption: "AI Agronomist: a daily ranked field review with evidence"
  - src: "/images/projects/onesoil/4-apps.webp"
    caption: "Web and mobile apps: field maps, zones and offline scouting"
  - src: "/images/projects/onesoil/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "PyTorch (SegFormer)"
  - "Temporal Transformers / LightGBM"
  - "Ray Serve on GKE"
  - "Google Earth Engine"
  - "GDAL / Rasterio"
  - "PostgreSQL / PostGIS"
  - "BigQuery"
  - "LangChain + OpenAI GPT-5.1"
  - "pgvector"
  - "Vue / Nuxt + MapLibre"
  - "Flutter"
  - "Django + FastAPI"
metrics:
  - value: "0.75–0.85"
    label: "Field-boundary interior IoU"
  - value: "70–90%"
    label: "Detected fields accepted without edits"
  - value: "85–95%"
    label: "Crop classification accuracy"
  - value: "99% or more"
    label: "Farms with daily review before 06:00"
industries:
  - "Corn Farming"
  - "Soybean Farming"
  - "Wheat Farming"
skillAreas:
  - "Computer Vision"
  - "Data Engineering"
  - "AI Agent Development"
skills:
  - "Remote Sensing"
  - "Image Segmentation"
  - "Geospatial Data"
  - "PyTorch"
  - "AI Agent Development"
  - "LangChain"
  - "PostGIS"
  - "Vue.js"
  - "Flutter"
  - "Django"
---

## Overview

OneSoil is a precision-agriculture platform for farmers, agronomists and agribusinesses. It turns satellite, weather, soil, machinery and crop data into practical field decisions: it builds a digital history for every field, detects changes and anomalies, identifies productivity patterns, generates variable-rate application (VRA) maps, supports soil sampling and field trials, ranks the fields that need attention each day, and answers natural-language follow-up questions about the farm.

Users add fields by drawing them, selecting detected boundaries, importing GIS files or importing from John Deere Operations Center. Once a field is activated, OneSoil collects its satellite history, calculates vegetation and moisture indices, loads weather, analyzes past seasons and builds long-term productivity zones, then keeps monitoring it as new imagery and weather arrive. Different techniques handle different problems: computer vision for boundaries, time-series models for crops, deterministic analytics for zones and anomalies, and an LLM agent for explanation.

> **The central idea:** Facts come from analytics services, agricultural constraints from a rules engine, and reasoning and explanation from the LLM.

## The problem

Farmers generate large amounts of data, from satellite imagery to yield maps, but it is fragmented across systems and hard to analyze together.

- **Unexplained symptoms:** a low-vegetation patch alone does not say what caused it or what to do.
- **From insight to action:** NDVI maps do not become prescriptions a machine can execute on their own.
- **Scale:** at regional or national scale, field datasets can reach millions of polygons.

## My role

I worked at OneSoil as an AI engineer and built the engineering in three main areas: the satellite and geospatial pipelines that feed the models, the field ML models and their MLOps, and the AI Agronomist. Product direction and partner relationships belong to OneSoil's product and business teams. OneSoil's GIS annotators and agronomists label the training data and write the reference answers for evaluation, using the tools and pipelines I built.

## What I built

### Satellite and geospatial pipelines

- STAC-based ingestion of Sentinel-1, Sentinel-2, Landsat and PlanetScope, with history filtered in Google Earth Engine and cached.
- Processing from cloud and shadow masking through vegetation indices, field statistics, time series and anomaly detection.

### Field ML models and MLOps

- Two-stage field-boundary detection: a fine-tuned SegFormer predicts interiors and boundaries, then a refinement network draws edges on a 2.5 m grid.
- Crop classification with a temporal Transformer over optical, radar and weather features, and LightGBM as baseline and fallback.
- Serving on Ray Serve on GKE L4 Spot GPUs, with a per-region IoU gate, canary rollout and automatic rollback.

### AI Agronomist

- A LangChain tool-calling agent over a pinned GPT-5.1 snapshot whose typed tools run under the user's tenant scope, so it cannot invent farm statistics.
- A daily ranked field review, a detailed field analysis every 7 days, and a chat mode for follow-up questions.
- An agronomy RAG layer in pgvector with metadata filters by crop, geography, date and source, plus LangSmith tracing and evals.

## Results

- **Field boundaries:** interior IoU of 0.75–0.85 on held-out regions with large fields.
- **Accepted detections:** 70–90% of detected fields accepted without edits.
- **Crop classification:** 85–95% accuracy.
- **On-demand detection:** 1–5 seconds per field when the imagery is already cached.
- **Daily review:** ready before 06:00 local time for 99% or more of farms.
- **AI Agronomist quality:** faithfulness and tool-call accuracy of about 0.9 or higher on the evaluation set.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend and mobile | Vue 3, Nuxt, TypeScript, MapLibre GL JS, deck.gl, Flutter, Drift (SQLite) |
| Backend | Python, Django, Django REST Framework, FastAPI, Celery, RabbitMQ, Redis |
| Data | PostgreSQL + PostGIS, pgvector, BigQuery, Cloud Storage (COG, Zarr, GeoParquet) |
| ML | PyTorch, Hugging Face Transformers (SegFormer), PyTorch Lightning, LightGBM, Ray Serve, Weights & Biases, Label Studio |
| Geospatial | Google Earth Engine, GDAL, Rasterio, GeoPandas, TiTiler, Martin, PMTiles, STAC / pgSTAC |
| Generative AI | OpenAI GPT-5.1, text-embedding-3-small, LangChain, LangSmith |
| Infrastructure | GKE, Terraform, Helm, Argo CD, Argo Workflows, Cloud Build, Pub/Sub |
