---
title: "Hover"
subtitle: "AI property digital twin and construction intelligence platform"
slug: "hover"
summary: "Built the 3D reconstruction and measurement pipeline, building segmentation model, generative design previews, damage AI, the retraining loop and GPU model serving behind Hover's property digital twin platform."
url: "https://hover.to/"
role: "AI Engineer"
company: "Hover"
domain: "Construction tech and property digital twins"
cover: "/images/projects/hover/1-cover.webp"
gallery:
  - src: "/images/projects/hover/1-cover.webp"
    caption: "Hover: AI property digital twin and construction intelligence platform"
  - src: "/images/projects/hover/2-journey.webp"
    caption: "User journey: from a phone capture to an estimate and signed agreement"
  - src: "/images/projects/hover/3-3d-measurement.webp"
    caption: "3D measurement: the structured property model with measured surfaces"
  - src: "/images/projects/hover/4-design-damage.webp"
    caption: "AI design previews and damage-detection suggestions"
  - src: "/images/projects/hover/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "PyTorch"
  - "VGGT + COLMAP"
  - "Mask2Former"
  - "SDXL + ControlNet"
  - "Gemini 2.5 Flash"
  - "NVIDIA Triton"
  - "Python / FastAPI"
  - "Go / gRPC"
  - "Next.js + Three.js"
  - "Swift / Kotlin"
  - "PostgreSQL / PostGIS"
  - "Temporal on GKE"
metrics:
  - value: "1–2%"
    label: "Median roof-area error vs laser"
  - value: "3,000–10,000"
    label: "Captures processed per day"
  - value: "6–12 s"
    label: "Design preview time (p50)"
  - value: "60–85%"
    label: "Models that pass QA automatically"
industries:
  - "Residential Remodelers"
skillAreas:
  - "Computer Vision"
  - "MLOps"
skills:
  - "Computer Vision"
  - "PyTorch"
  - "Image Segmentation"
  - "Deep Learning"
  - "Stable Diffusion"
  - "MLOps"
  - "ARKit"
  - "Three.js"
  - "FastAPI"
  - "Golang"
featured: true
order: 4
---

## Overview

Hover is an AI-powered property intelligence platform that turns smartphone photos and interior scans into an accurate digital representation of a building. It serves construction, roofing, remodeling and insurance workflows, connecting property capture, 3D reconstruction, measurements, AI home visualization, material selection, takeoffs, estimates, proposals, agreements, material ordering and inspections.

A contractor or homeowner captures the property with a native phone app. The images go through computer vision processing, camera pose and depth estimation, 3D reconstruction and semantic building understanding to produce a structured Property Digital Twin. Measurements, 3D design, AI visualization, material takeoff, estimate, proposal, agreement and order all reference that same model.

> **The central idea:** capture a property once, build a structured digital twin from it, and reuse the same data for design, measurement, estimating, sales and construction. AI-generated images are not the product; the digital twin is the source of truth.

## The problem

Roofing, remodeling and insurance workflows are often fragmented: contractors measure by hand, take photos, then recreate material quantities for the estimate, proposal and order.

- **Uncertain homeowners:** homeowners struggle to understand what a project will look like before they sign.
- **Inconsistent photos:** lighting, occlusion, reflections, vegetation and complicated roofs make reconstruction from smartphone images difficult.
- **Structural hallucination:** a normal image model may remove windows, move doors or change the roof.

## My role

I worked at Hover as an AI engineer on its capture-to-estimate platform. Hover's phone-based capture-to-3D product already existed when I joined. My work covered three areas of it: 3D reconstruction and measurement, generative design previews and damage AI, and the ML platform and GPU serving behind these models. Work by other Hover teams, such as the field survey team and the Labelbox annotators, is team work.

## What I built

### 3D reconstruction and measurement

- Moved reconstruction initialization to VGGT, estimating camera poses, depth and point maps in one pass, with metric scale from ARKit/ARCore poses.
- A fine-tuned Mask2Former that segments roof facets, edges, walls, windows, doors and trim, with labels projected into 3D.
- A measurement engine (RANSAC plane fitting) that turns noisy geometry into surfaces with area, pitch and edges, routing uncertain results to QA review.

### Generative design and damage AI

- Design previews on Stable Diffusion XL with ControlNet, conditioned on Mask2Former masks and depth, with structural QA that regenerates any image that changes the house.
- Damage-detection suggestions, such as hail damage, that the inspector confirms or rejects.
- An AI Assistant on Gemini 2.5 Flash with schema-validated tool calls that creates records only after the user confirms.

### ML platform and GPU serving

- A retraining loop with slice-level release gates on laser-measured golden homes and lineage to each dataset commit.
- Model serving on NVIDIA Triton (TensorRT, A100 MIG partitioning) with canary releases and automatic rollback.

## Results

- **Roof area:** median error of 1–2% and p90 of 3–5% against laser-measured homes.
- **Edge lengths:** median error of 1–3%.
- **Wall area:** median error of 2–3%.
- **Upload to finished model:** p50 of 15–45 minutes.
- **Automatic QA pass rate:** 60–85% of models.
- **Reshoot rate:** 2–6% of captures.
- **Segmentation:** facet IoU of 0.85–0.92.
- **Volume:** 3,000–10,000 captures processed per day.
- **Design previews:** p50 of 6–12 seconds.
- **GPU cost:** $0.02–0.15 per property.
- **AI Assistant:** picks the correct tool 90–97% of the time.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS, Three.js, React Three Fiber |
| Mobile | Swift, SwiftUI, ARKit, RoomPlan, Kotlin, Jetpack Compose, ARCore |
| Backend and data | Python / FastAPI, Go, gRPC, PostgreSQL / PostGIS, Redis, BigQuery, Temporal, Pub/Sub |
| Computer vision | PyTorch, OpenCV, VGGT, COLMAP, Mask2Former (Detectron2), Metric3D v2, M-LSD, Open3D |
| Generative AI | Stable Diffusion XL, ControlNet Union SDXL, FLUX.1 Depth [dev], Gemini 2.5 Flash on Vertex AI |
| ML platform | NVIDIA Triton, ONNX, TensorRT, Kubeflow Pipelines, Weights & Biases, lakeFS, Labelbox |
| Infrastructure | GKE, Cloud Storage, Helm, Argo CD, Argo Rollouts, Terraform, GitHub Actions, Prometheus, Grafana |
