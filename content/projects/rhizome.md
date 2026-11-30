---
title: "Rhizome"
subtitle: "AI grid climate-risk and resilience planning platform for electric utilities"
slug: "rhizome"
summary: "Built the asset-risk models and their Databricks model lifecycle, the climate and geospatial pipelines that feed them, and the investment optimization behind Aspen, Rhizome's grid climate-risk and resilience planning platform for electric utilities."
url: "https://www.rhizomedata.com/"
role: "AI Engineer"
company: "Rhizome"
domain: "Electric-utility climate risk and grid resilience"
cover: "/images/projects/rhizome/1-cover.webp"
gallery:
  - src: "/images/projects/rhizome/1-cover.webp"
    caption: "Rhizome: AI climate-risk and resilience planning for electric utilities"
  - src: "/images/projects/rhizome/2-journey.webp"
    caption: "User journey: from grid data to a budgeted investment plan"
  - src: "/images/projects/rhizome/3-asset-risk-ai.webp"
    caption: "Asset-risk AI: expected annual loss per feeder, shown on the map"
  - src: "/images/projects/rhizome/4-investment-planning.webp"
    caption: "Investment planning: an optimized project list within budget"
  - src: "/images/projects/rhizome/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Python / FastAPI"
  - "React + Vite"
  - "MapLibre GL JS / deck.gl"
  - "PostgreSQL / PostGIS"
  - "Azure Databricks (Spark, Delta Lake)"
  - "XGBoost"
  - "MLflow / Unity Catalog"
  - "Pyomo / HiGHS"
  - "xarray / Dask"
  - "Power BI Embedded"
  - "Azure AKS / Terraform"
metrics:
  - value: "30–50%"
    label: "Storm-day failures in riskiest 10%"
  - value: "10–40%"
    label: "Higher PR-AUC than logistic baseline"
  - value: "< 1 s"
    label: "Scenario rescoring at p95"
  - value: "About 3M"
    label: "Assets batch-scored in 10–30 minutes"
industries:
  - "Electric Power Distribution"
skillAreas:
  - "Machine Learning"
  - "Data Engineering"
skills:
  - "Machine Learning"
  - "Predictive Analytics"
  - "Geospatial Data"
  - "Databricks"
  - "Apache Spark"
  - "MLflow"
  - "PostGIS"
  - "FastAPI"
  - "React"
  - "Microsoft Azure"
---

## Overview

Rhizome builds Aspen, an AI-powered grid intelligence platform that helps electric utilities understand how extreme weather and long-term climate change can affect their infrastructure, and decide where resilience investments will have the greatest impact. Three products run on Aspen: Climate Vulnerability Assessment (gridCAVA), Resilience Investment Planning (gridADAPT) and Wildfire Risk Mitigation (gridFIRM). They serve utility planners, distribution engineers, GIS analysts, climate-risk analysts, asset managers, finance teams and executives.

The platform ingests utility infrastructure, asset and outage data, standardizes it into a consistent utility data model, and enriches every asset with historical weather, future climate projections, terrain and vegetation. Machine learning estimates asset failure probability, a network engine connects those predictions to customer consequences, and an optimizer selects investment portfolios against budgets, risk, reliability and community impact. Rhizome is a decision-support system: it gives engineers evidence they can inspect, and does not replace engineering approval.

> **The central idea:** turn disconnected infrastructure and environmental data into explainable, actionable investment decisions.

## The problem

Utilities plan investments over asset lifecycles of decades, while the weather those assets face keeps changing.

- **History is not the future:** outage records alone can underestimate future hazard frequency and severity.
- **Exposure is not failure risk:** a hazard map cannot say which assets will fail; age, condition and vegetation matter.
- **Limited, scrutinized budgets:** utilities must compare projects and defend every capital decision with data, assumptions and model versions.

## My role

I worked at Rhizome as an AI engineer and built the engineering in three areas of Aspen and the utility planning products that run on it: asset-risk machine learning, the climate and geospatial data pipelines that feed the models, and the decision intelligence that turns model output into investment plans. Product direction, customer relationships and utility data agreements stayed with Rhizome. I worked on the National Grid, Vermont Electric Cooperative and Seattle City Light deployments.

## What I built

### Asset-risk machine learning

- Monotone-constrained XGBoost failure and ignition models, so risk never drops as wind gust or fire-weather severity rises, with a PyMC hierarchical fallback for asset classes with few failures.
- Event-based and spatial backtests against historical storms and fires, probability calibration and SHAP explanations in each asset's detail view.
- The model lifecycle on Databricks: MLflow tracking, release gates, batch scoring and live scenario rescoring through Model Serving.

### Climate and geospatial data pipelines

- Utility data ingestion from GIS, asset-management and outage exports, mapped into a canonical asset and network model.
- Hazard pipelines on Azure Databricks: ERA5 reanalysis and CMIP6 projections, LiDAR vegetation features for the models, and ELMFIRE wildfire-spread runs.

### Decision intelligence

- Network impact analysis on the feeder graph, plus expected annual loss per asset and hazard.
- Budget-constrained investment optimization in Pyomo/HiGHS, with user-visible objective weights and Pareto views from multiple ε-constraint solves.
- Scenario workflows in which every result can be traced to its data, model versions and assumptions.

## Results

- **Risk ranking:** 30–50% of storm-day failures fell in the 10% of assets the model ranked riskiest.
- **Model quality:** PR-AUC 10–40% higher than the logistic-regression baseline.
- **Scenario rescoring:** under 1 second at p95.
- **Batch scoring:** about 3 million assets scored in 10–30 minutes.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React + Vite, TypeScript, MapLibre GL JS, deck.gl, Tailwind CSS, Power BI Embedded |
| Backend | Python, FastAPI, Pydantic, SQLAlchemy, pg_tileserv, TiTiler |
| Data | PostgreSQL/PostGIS, ADLS Gen2, Azure Databricks (Spark, Delta Lake, Unity Catalog), Lakeflow Jobs |
| AI / ML | XGBoost, PyMC, scikit-learn, SHAP, MLflow, Databricks Model Serving, Lakehouse Monitoring |
| Climate & geospatial | ERA5, CMIP6, LiDAR, xarray, Dask, GDAL, Rasterio, GeoPandas, ELMFIRE |
| Optimization | Pyomo, HiGHS |
| Cloud & DevOps | Azure AKS, Durable Functions, Service Bus, Terraform, GitHub Actions, Azure Monitor |
