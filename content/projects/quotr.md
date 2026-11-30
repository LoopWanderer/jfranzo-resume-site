---
title: "Quotr"
subtitle: "AI-powered construction takeoff, estimating and bid management"
slug: "quotr"
summary: "Built the drawing-AI pipeline, the vision model lifecycle on SageMaker, and the Quotr AI Agent with spec-book retrieval behind Quotr, a construction platform that turns drawing sets into reviewed takeoffs, estimates and proposals."
url: "https://quotr.ai/"
role: "AI Engineer"
company: "Quotr"
domain: "ConstructionTech, document AI, computer vision"
cover: "/images/projects/quotr/1-cover.webp"
gallery:
  - src: "/images/projects/quotr/1-cover.webp"
    caption: "Quotr: AI-powered construction takeoff, estimating and bid management"
  - src: "/images/projects/quotr/2-journey.webp"
    caption: "User journey: from a PDF drawing set to a priced estimate"
  - src: "/images/projects/quotr/3-ai-agent.webp"
    caption: "Quotr AI Agent: project-aware answers from drawings, takeoffs and specs"
  - src: "/images/projects/quotr/4-takeoff-app.webp"
    caption: "Takeoff app: count, line and area tools on a calibrated drawing canvas"
  - src: "/images/projects/quotr/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Ultralytics YOLO11"
  - "Florence-2 / Donut"
  - "Amazon SageMaker"
  - "PyTorch"
  - "Python / FastAPI"
  - "React + Vite"
  - "PDF.js + Konva"
  - "PostgreSQL (PostGIS, pgvector)"
  - "Temporal"
  - "LlamaIndex"
  - "OpenAI GPT-4.1"
  - "AWS CDK"
metrics:
  - value: "0.85–0.95"
    label: "Symbol mAP50 on clean vector plans"
  - value: "95–99%"
    label: "Sheet number and title accuracy"
  - value: "85–95%"
    label: "AI Agent answer accuracy on the golden set"
  - value: "70–90%"
    label: "Less time than a manual takeoff"
industries:
  - "Commercial and Institutional Building Construction"
  - "Residential Electrical Contractors"
  - "Residential Plumbing and HVAC Contractors"
skillAreas:
  - "Computer Vision"
  - "MLOps"
skills:
  - "Computer Vision"
  - "Object Detection"
  - "YOLO"
  - "PyTorch"
  - "Amazon SageMaker"
  - "MLOps"
  - "Optical Character Recognition"
  - "LlamaIndex"
  - "FastAPI"
  - "React"
---

## Overview

Quotr is an AI-powered construction preconstruction platform that connects drawing analysis, quantity takeoff, cost estimating and proposal preparation in one workspace. It serves general contractors, subcontractors (electrical, framing, drywall, plumbing, roofing), estimating teams, developers and small construction businesses.

Users upload a drawing package, review AI-extracted information, perform or correct takeoffs, connect quantities to cost items and assemblies, calculate and audit an estimate, and generate a proposal while keeping links to the original drawings. Computer vision and language models interpret unstructured construction documents, while the application keeps control over measurements, pricing, permissions and approvals.

> **The central idea:** every important estimate value is explainable and traceable to its source drawing, measurement, cost assumption or user decision.

## The problem

Before submitting a bid, estimators must identify relevant sheets, count symbols, measure lengths and areas and apply prices, often across PDF viewers and spreadsheets.

- **Manual drawing review:** time spent locating relevant information across disciplines and document types.
- **Repetitive symbol counting:** slow and inconsistent quantities.
- **Unclear provenance:** it is difficult to verify where an estimate number came from.

## My role

I worked at Quotr as an AI engineer and built three AI parts of the platform: the drawing AI pipeline, its model lifecycle, and the Quotr AI Agent with its spec-book retrieval. Quotr's in-house estimators review AI takeoffs for its managed estimating service and check the labeled data used for training and evaluation; I built the tools and pipelines they work with.

## What I built

### Drawing AI pipeline

- Drawing processing as Temporal workflows: PyMuPDF rendering, PaddleOCR, Florence-2 title-block reading, a LightGBM sheet classifier and Donut schedule parsing.
- A fine-tuned YOLO11 symbol detector on overlapping plan tiles, and geometry from CAD vector paths, with SAM 2 only as a fallback on raster scans.
- Serving on SageMaker asynchronous inference endpoints that keep one warm instance during working hours and scale to zero outside them.

### Model lifecycle

- Label Studio review of estimator corrections, versioned datasets and SageMaker Pipelines retraining, with an RT-DETR challenger trained on every dataset version.
- Slice-level evaluation gates, drift checks and blue/green endpoint updates with automatic rollback.

### Quotr AI Agent and spec-book retrieval

- The Quotr AI Agent on GPT-4.1, working only through typed tools over sheets, reviewed detections, takeoffs and estimates, each with authorization and input validation.
- LlamaIndex spec-book retrieval chunked by CSI MasterFormat section, fused with PostgreSQL full-text search, with tenant and project filters applied in SQL.

## Results

- **Symbol detection:** mAP50 of about 0.85–0.95 on clean vector plans and 0.70–0.85 on scans; per-class recall of at least 0.90 and precision of 0.85–0.95 on common symbols such as outlets and fixtures.
- **Title-block fields:** 95–99% accuracy on sheet number and title, and 90–97% on revision, date and scale, before the GPT-4.1 fallback.
- **Sheet classification:** macro-F1 of 0.93–0.98 for discipline and 0.85–0.93 for sheet type.
- **Upload to detections ready:** 5–20 seconds per page with a warm endpoint, and about 5–15 minutes for a 100-sheet set.
- **Takeoff time:** 70–90% less time than a manual takeoff.
- **Estimator corrections:** 5–15% of detections corrected or rejected in the review tool.
- **Quotr AI Agent:** 85–95% answer accuracy on the golden set, at least 95% of answers citing a valid source, and about 90% tool-selection accuracy.
- **Cost per sheet:** $0.01–0.05 in GPU cost, plus $0.001–0.01 when the GPT-4.1 fallback runs.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, TypeScript, PDF.js, Konva.js, TanStack Query, Zustand, Tailwind CSS |
| Backend | Python, FastAPI, Pydantic, SQLAlchemy 2, Temporal, Redis, WebSockets |
| Vision and documents | PyTorch, Ultralytics YOLO11, RT-DETR, SAM 2, Florence-2, Donut, LightGBM, PaddleOCR, PyMuPDF, Shapely |
| LLM and retrieval | OpenAI API (GPT-4.1, text-embedding-3-small), LlamaIndex |
| Data | PostgreSQL with PostGIS and pgvector, Amazon S3 |
| MLOps | Amazon SageMaker (Training Jobs, Pipelines, Model Registry, async inference, Model Monitor), Label Studio, DVC, MLflow |
| Infrastructure | AWS CDK (TypeScript), ECS on Fargate, CloudFront, GitHub Actions, pytest, Cypress |
