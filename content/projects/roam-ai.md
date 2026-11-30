---
title: "ROAM-AI"
subtitle: "Industrial AI operations and ESP optimization platform for oil and gas"
slug: "roam-ai"
summary: "Built the ESP failure, production and forecasting models, the setpoint optimizer, the Virtual Engineer copilot and the edge model scoring behind ROAM-AI, an industrial AI platform for oil and gas operators."
url: "https://roam-ai.io/"
role: "AI Engineer"
company: "ROAM-AI"
domain: "Oil & gas, industrial AI, edge computing"
cover: "/images/projects/roam-ai/1-cover.webp"
gallery:
  - src: "/images/projects/roam-ai/1-cover.webp"
    caption: "ROAM-AI: industrial AI operations and ESP optimization for oil and gas"
  - src: "/images/projects/roam-ai/2-journey.webp"
    caption: "User journey: from live well signals to a signed, device-checked command"
  - src: "/images/projects/roam-ai/3-ai-work.webp"
    caption: "ESP models, optimizer and Virtual Engineer: AI that finds and explains risk"
  - src: "/images/projects/roam-ai/4-edge-console.webp"
    caption: "Edge AI to live console: camera video scored on a Jetson edge device"
  - src: "/images/projects/roam-ai/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Python / FastAPI"
  - "PyTorch + CatBoost"
  - "Databricks (Delta Lake, MLflow)"
  - "Rust edge agent"
  - "ONNX Runtime"
  - "AWS IoT Core / Greengrass"
  - "Claude Agent SDK"
  - "Amazon Bedrock (Claude)"
  - "PostgreSQL + TimescaleDB"
  - "Angular"
  - "Terraform + GitLab CI"
metrics:
  - value: "4–7 days"
    label: "Median warning before an ESP failure"
  - value: "2–8%"
    label: "Uplift on accepted recommendations"
  - value: "60–85%"
    label: "Recommendations accepted by engineers"
  - value: "60–80%"
    label: "Precision of the ESP risk model"
industries:
  - "Crude Petroleum Extraction"
  - "Natural Gas Extraction"
  - "Support Activities for Oil and Gas Operations"
skillAreas:
  - "Machine Learning"
  - "AI Agent Development"
  - "Data Engineering"
skills:
  - "Machine Learning"
  - "Predictive Analytics"
  - "Anomaly Detection"
  - "PyTorch"
  - "Databricks"
  - "MLflow"
  - "Edge Computing"
  - "Rust"
  - "Claude"
  - "Modbus"
---

## Overview

ROAM-AI is an Oklahoma City company that builds an industrial AI operations platform for oil and gas operators, the ROAM-AI Technology Platform. It helps operators monitor production assets, understand electric submersible pump (ESP) behavior, identify operational risks and improve production. Each customer runs its own deployment in its own AWS account, so its data and its private AI stay inside its own cloud.

The platform ingests data from field equipment and existing industrial systems, organizes it into a consistent asset model, applies machine learning, engineering calculations and constrained optimization, and presents the results through dashboards, recommendations, alerts and an AI engineering assistant, the Virtual Engineer.

> **The central idea:** AI can analyze and recommend, but deterministic local control systems retain authority over physical equipment.

## The problem

Production data is spread across SCADA platforms, historians, ESP drives, maintenance records and cameras, and comparing signals across hundreds of wells creates a bottleneck.

- **Reactive maintenance:** ESP failures can cause unplanned downtime.
- **Manual pump optimization:** opportunities can remain undiscovered or unimplemented.
- **Limited engineering capacity:** a small team must support many assets.

## My role

I worked at ROAM-AI as an AI engineer and built the software in three areas of the ROAM-AI Technology Platform: the ESP models and setpoint optimizer, the Virtual Engineer copilot, and the edge AI that scores pump signals and camera video on the field gateways. ROAM-AI's own teams build the patented valve controller (hardware and firmware) and handle the field installation.

## What I built

### ESP models and setpoint optimizer

- A CatBoost production model, an equipment-risk model (CatBoost plus a PyTorch temporal CNN on 1-second signals), a TCN forecasting model and anomaly detection.
- Databricks training pipelines with labels from ESP teardown and failure reports, and an MLflow champion/challenger release flow to cloud serving and gateway ONNX models.
- A derivative-free optimizer for pump frequency and backpressure setpoints: a physics-checked grid refined with Nelder–Mead, never relaxing hard constraints into penalty terms.

### Virtual Engineer copilot

- A Claude Agent SDK service on Claude Sonnet 4.6 (Amazon Bedrock), with built-in tools disabled and typed tools for telemetry, production, failure risk and optimization.
- A `PreToolUse` hook that checks every tool call against site and asset permissions and records it for audit.
- OpenSearch retrieval limited to documents the user can access, with source references.

### Edge AI

- Local ONNX scoring of 1-second ESP signal windows in the Rust edge agent on the field gateways.
- Video inference on the Jetson Orin NX (DeepStream, RT-DETR, ByteTrack) for camera sites.

## Results

- **Failure warning:** a median of 4–7 days' warning before an ESP failure.
- **Risk model:** 60–80% precision and 60–75% recall.
- **Production forecast:** 5–15% error.
- **Optimizer:** 2–8% production uplift on accepted recommendations, with 60–85% of recommendations accepted by engineers.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Angular, TypeScript, RxJS, WebSocket |
| Backend | Python, FastAPI, Pydantic, Step Functions |
| Data | PostgreSQL, TimescaleDB, Amazon S3, Delta Lake, Kinesis Data Streams, Data Firehose |
| ML | PyTorch (TCN, temporal CNN), CatBoost, SciPy, Databricks, MLflow, Databricks Model Serving, ONNX Runtime |
| Generative AI | Claude Agent SDK, Claude Sonnet 4.6 on Amazon Bedrock, OpenSearch vector search |
| Edge | Rust, AWS IoT Greengrass, OPC UA, Modbus TCP, AVEVA PI Web API, SQLite, Jetson Orin NX, DeepStream, RT-DETR |
| Infrastructure | AWS, Terraform, GitLab CI, CloudWatch, Grafana |
