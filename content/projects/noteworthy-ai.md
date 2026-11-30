---
title: "Noteworthy AI"
subtitle: "AI-powered utility infrastructure intelligence platform"
slug: "noteworthy-ai"
summary: "Built the YOLO11 detector training pipeline, its evaluation and release gates, and the INT8 Jetson release pipeline with TensorRT and AWS IoT Greengrass for Noteworthy AI's utility inspection platform."
url: "https://www.noteworthy.ai/"
role: "AI Engineer"
company: "Noteworthy AI"
domain: "Industrial AI for electric utility infrastructure"
cover: "/images/projects/noteworthy-ai/1-cover.webp"
gallery:
  - src: "/images/projects/noteworthy-ai/1-cover.webp"
    caption: "Noteworthy AI: computer vision for electric utility infrastructure"
  - src: "/images/projects/noteworthy-ai/2-journey.webp"
    caption: "User journey: from fleet capture to reviewed findings and work orders"
  - src: "/images/projects/noteworthy-ai/3-detectors.webp"
    caption: "Detectors: poles, components and defects found in vehicle imagery"
  - src: "/images/projects/noteworthy-ai/4-edge.webp"
    caption: "Edge AI: INT8 YOLO11 engines on Jetson computers in utility vehicles"
  - src: "/images/projects/noteworthy-ai/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "PyTorch"
  - "Ultralytics YOLO11"
  - "TensorRT (INT8)"
  - "NVIDIA Jetson Orin NX"
  - "AWS IoT Greengrass"
  - "DVC"
  - "Weights & Biases"
  - "AWS Batch (G5)"
  - "Java 21 / Spring Boot"
  - "PostgreSQL / PostGIS"
  - "SAP PM / IBM Maximo"
  - "GitLab CI"
metrics:
  - value: "20–40 FPS"
    label: "Jetson INT8 speed after heat soak"
  - value: "0.97 or higher"
    label: "Pole detector recall"
  - value: "At most 1 mAP"
    label: "Lost by INT8 vs FP16, overall"
  - value: "0.85–0.95"
    label: "Recall across critical defect classes"
industries:
  - "Electric Power Distribution"
  - "Power and Communication Line and Related Structures Construction"
skillAreas:
  - "Computer Vision"
  - "MLOps"
skills:
  - "Computer Vision"
  - "Object Detection"
  - "YOLO"
  - "PyTorch"
  - "NVIDIA Jetson"
  - "TensorRT"
  - "Edge Computing"
  - "MLOps"
  - "Spring Boot"
  - "SAP"
---

## Overview

Noteworthy Inspect is Noteworthy AI's end-to-end infrastructure intelligence platform for electric utilities: investor-owned and municipal utilities, rural electric cooperatives, utility contractors and inspection providers. It turns routine utility fleet journeys into structured, searchable and actionable information about distribution networks, so utilities can inventory assets, identify visible defects, monitor infrastructure condition and prioritize maintenance.

Stereo cameras, positioning sensors and an edge computer on an existing utility vehicle capture synchronized images while it follows normal routes. The edge computer runs initial computer vision and buffers data when offline. Cloud pipelines then detect assets, classify components, find visible defects, extract text and calculate spatial measurements, and attach every finding to a persistent asset record on a map. Reviewers validate important findings, and approved data flows to GIS and work-management systems.

> **The central idea:** AI output is never an isolated prediction; it is traceable evidence that can be understood, reviewed, and used in an operational decision.

## The problem

Electric distribution infrastructure is spread across large territories, and the hard part is converting a large volume of inconsistent field observations into a reliable, searchable asset record.

- **Manual field surveys:** inspections consume dedicated staff time and vehicle resources.
- **Manual defect identification:** large image collections are expensive to review.
- **Delayed post-storm assessment:** utilities get less timely information for restoration planning.

## My role

I worked on Noteworthy AI's inspection platform as an AI engineer. I personally built three things: the detector training pipeline (Ultralytics YOLO11, DVC, Weights & Biases), its evaluation and release gates, and the INT8 TensorRT build and AWS IoT Greengrass release pipeline for the Jetson fleet. I also worked with four other engineers on the edge capture software and the vehicle hardware. The team built the rest of the platform, including the web and field apps and the AWS backend and infrastructure.

## What I built

### Detector selection and training

- A head-to-head comparison of YOLO11 and RT-DETR-L on the same data and Jetson Orin NX; the team chose YOLO11 (YOLO11s on the Jetson).
- Fine-tuning on AWS Batch, with W&B Sweeps that optimize critical-defect recall.
- DVC-versioned datasets, hard-negative mining and leakage-safe splits by asset, route, region and season.

### Evaluation and release gates

- Golden sets from held-out regions and seasons, adjudicated by lineworkers, with metrics sliced by region, season, weather and lighting.
- Promotion only if critical-defect recall does not regress on any slice, INT8 stays within tolerance of FP16 and the engine sustains the capture rate after a thermal soak.

### INT8 Jetson release pipeline

- A Jetson-hosted CI runner builds the INT8 engine with a versioned calibration set, then benchmarks and evaluates it.
- Signed engines roll out in stages through Greengrass, with automatic rollback when a device fails its health check.
- The engine only triages frames; if it fails its self-test or the GPU throttles, cloud inference covers the frames in capture-only mode.

## Results

- **Edge speed:** the INT8 YOLO11s engine sustained 20–40 FPS end to end on the Jetson Orin NX after a heat soak, depending on conditions, against a 30 FPS camera; below that, capture-only mode and cloud inference covered the frames, so no frames were lost.
- **Pole detection:** recall of 0.97 or higher.
- **Critical defects:** recall of 0.85–0.95 and precision of 0.5–0.8 across critical defect classes.
- **INT8 accuracy:** compared with FP16, at most 1 mAP point lost overall and at most 2 mAP points per class.
- **Collection (shared edge work):** we imaged about 1,500–3,000 poles per vehicle per day, depending on the route.
- **Location (shared edge work):** our median pole location error was under 2 m.

## Tech stack

| Layer | Technologies |
| --- | --- |
| ML and computer vision | PyTorch, Ultralytics YOLO11, RT-DETR-L (benchmark), ONNX, OpenCV, Open3D, PaddleOCR, CVAT, DVC, Weights & Biases |
| Edge | NVIDIA Jetson Orin NX, JetPack 6, TensorRT, AWS IoT Greengrass, C++20, GStreamer |
| Backend | Java 21, Spring Boot, Spring Data JPA + Hibernate Spatial, Python FastAPI inference service |
| Data | PostgreSQL + PostGIS, OpenSearch, Redis, Amazon S3 |
| Apps | Angular, ArcGIS Maps SDK, Flutter, TensorFlow Lite |
| Cloud and DevOps | AWS Batch (G5), Step Functions, SQS, ECS on Fargate, Terraform, GitLab CI, Sigstore cosign |
| Integrations | SAP Plant Maintenance (OData), IBM Maximo REST API, Esri ArcGIS Feature Services |
