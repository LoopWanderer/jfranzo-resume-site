---
title: "Hover"
subtitle: "AI property digital twin and construction intelligence platform"
slug: "hover"
summary: "Built the 3D reconstruction and measurement pipeline, building segmentation and HDR fusion models, GAN-based design previews, damage AI, the retraining loop and GPU model serving behind Hover's property digital twin platform."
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
  - "TensorFlow"
  - "COLMAP + MiDaS"
  - "DeepLabv3+"
  - "GANs (SPADE)"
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
  - value: "15–45 min"
    label: "Upload to finished model (p50)"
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
  - "Generative Adversarial Network"
  - "MLOps"
  - "ARKit"
  - "Three.js"
  - "FastAPI"
  - "Golang"
featured: true
order: 4
---

## Overview

Hover is an AI-powered property intelligence platform for construction, roofing, remodeling and insurance workflows. Smartphone photos and interior scans go through computer vision and 3D reconstruction to produce a structured Property Digital Twin that measurements, design, estimates and material orders all reference.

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

- Improved the COLMAP structure-from-motion and multi-view stereo reconstruction with learned monocular depth (MiDaS, DPT) on low-texture surfaces, with metric scale from ARKit/ARCore poses.
- An HDR fusion model that merges bracketed smartphone exposures, so facades in harsh sun and deep shadow keep the detail that segmentation and reconstruction need.
- A fine-tuned DeepLabv3+ model that segments roof facets, edges, walls, windows, doors and trim, with labels projected into 3D.
- A measurement engine (RANSAC plane fitting) that turns noisy geometry into surfaces with area, pitch and edges, routing uncertain results to QA review.

### Generative design and damage AI

- Design previews built on GAN image translation (SPADE), conditioned on the segmentation masks so only materials change, with structural QA that rejects any image that changes the house.
- Research into diffusion models (SR3- and Palette-style image-to-image) for enhancing low-quality smartphone captures.
- Damage-detection suggestions, such as hail damage, that the inspector confirms or rejects.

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
- **GPU cost:** $0.02–0.15 per property.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS, Three.js, React Three Fiber |
| Mobile | Swift, SwiftUI, ARKit, Kotlin, Jetpack Compose, ARCore |
| Backend and data | Python / FastAPI, Go, gRPC, PostgreSQL / PostGIS, Redis, BigQuery, Temporal, Pub/Sub |
| Computer vision | PyTorch, TensorFlow, OpenCV, COLMAP, MiDaS, DPT, DeepLabv3+ (Detectron2), M-LSD, Open3D |
| Generative AI | SPADE (GAN image translation), diffusion research (SR3, Palette) |
| ML platform | NVIDIA Triton, ONNX, TensorRT, Kubeflow Pipelines, Weights & Biases, lakeFS, Labelbox |
| Infrastructure | GKE, Cloud Storage, Helm, Argo CD, Argo Rollouts, Terraform, GitHub Actions, Prometheus, Grafana |
