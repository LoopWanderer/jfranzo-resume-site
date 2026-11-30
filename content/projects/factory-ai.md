---
title: "Factory AI"
subtitle: "AI-powered predictive maintenance and industrial reliability platform"
slug: "factory-ai"
summary: "Built the sensor data pipeline for the models, vibration signal processing, anomaly-detection and failure-mode models, the training and release pipeline, and the RAG maintenance assistant behind Factory AI's predictive maintenance product."
url: "https://f7i.ai/"
role: "AI Engineer"
company: "Factory AI"
domain: "Industrial IoT, predictive maintenance and CMMS"
cover: "/images/projects/factory-ai/1-cover.webp"
gallery:
  - src: "/images/projects/factory-ai/1-cover.webp"
    caption: "Factory AI: predictive maintenance and industrial reliability platform"
  - src: "/images/projects/factory-ai/2-journey.webp"
    caption: "User journey: from abnormal sensor data to a verified maintenance outcome"
  - src: "/images/projects/factory-ai/3-anomaly-ai.webp"
    caption: "Anomaly detection with explained evidence and ranked failure modes"
  - src: "/images/projects/factory-ai/4-ai-assistant.webp"
    caption: "AI assistant: manual-grounded answers and work instructions for approval"
  - src: "/images/projects/factory-ai/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Python / FastAPI"
  - "Go (edge gateway)"
  - "AWS IoT Core / Greengrass"
  - "Amazon Kinesis"
  - "PostgreSQL + TimescaleDB"
  - "SciPy + scikit-learn"
  - "TensorFlow + XGBoost"
  - "Prefect + MLflow"
  - "LlamaIndex + OpenAI API"
  - "Ollama (Qwen3-8B)"
  - "React + Vite"
  - "AWS ECS Fargate / Terraform"
metrics:
  - value: "2–6 weeks"
    label: "Warning before bearing failures"
  - value: "60–80%"
    label: "Alert precision (7-day window)"
  - value: "75–90%"
    label: "Failure-mode classification accuracy"
  - value: "90–95%+"
    label: "Assistant faithfulness"
industries:
  - "Commercial Bakeries"
skillAreas:
  - "Machine Learning"
  - "Data Engineering"
  - "Retrieval Augmented Generation"
skills:
  - "Anomaly Detection"
  - "Predictive Analytics"
  - "Internet of Things"
  - "TensorFlow"
  - "Python Scikit-Learn"
  - "MLflow"
  - "Retrieval Augmented Generation"
  - "LlamaIndex"
  - "Golang"
  - "FastAPI"
---

## Overview

Factory AI is a multi-tenant industrial reliability platform for manufacturers. It connects equipment telemetry, predictive analytics, AI-assisted maintenance knowledge and day-to-day maintenance execution in one system, helping plants move from reactive maintenance — repairing equipment after it fails — to a proactive model: monitor condition, identify abnormal behavior, investigate causes, plan the intervention, execute the work and feed the result back.

The platform has two connected products. **Predict** covers industrial data ingestion, equipment health monitoring, signal analysis, anomaly detection and AI-assisted diagnosis. **Prevent** is a CMMS covering assets, reliability strategies, procedures, work orders, technician workflows, inventory and maintenance analytics. Both share one asset registry, so a prediction connects directly to the maintenance record.

> **The central idea:** an alert starts a workflow. It becomes evidence for a human decision, a maintenance action and eventually a verified outcome that improves future analysis.

## The problem

Industrial equipment rarely fails without warning; the difficulty is turning changes in vibration, temperature or load into a reliable maintenance decision.

- **Reactive maintenance:** problems are found after production is affected, causing unplanned downtime.
- **Static thresholds and noisy alerts:** normal vibration varies with load, so fixed rules raise false alarms or miss gradual change.
- **Lost engineering knowledge:** manuals, troubleshooting guides and failure histories are scattered, so investigations are slow.

## My role

I worked at Factory AI as an AI engineer and built three main parts of its platform: the sensor data pipeline that feeds the models; the signal-processing and machine-learning pipeline; and the retrieval-augmented maintenance assistant. Product direction stayed with Factory AI.

## What I built

### Sensor data pipeline for the models

- The waveform path: the Go edge gateway uploads high-rate (25.6 kHz) vibration captures to Amazon S3 so the signal-processing service can analyze them.
- Telemetry ingestion from AWS IoT Core through Kinesis into TimescaleDB, with every measurement linked to its asset and sensor.

### Signal processing and machine learning

- A vibration signal-processing service that computes FFT and envelope spectra, running-speed orders, bearing defect frequencies and time-domain features from raw waveforms.
- Staged, context-aware anomaly detection: statistical baselines, EWMA/CUSUM, and an ensemble of an LSTM autoencoder, Isolation Forest and spectral thresholds, with speed, load and production state as inputs.
- XGBoost failure-mode classifiers for centrifugal pumps and electric motors. Training and release run on a Prefect and MLflow pipeline with backtests on historical failures.

### AI maintenance assistant

- A LlamaIndex retrieval-augmented assistant over equipment manuals on the OpenAI API, with Anthropic failover, permission-filtered retrieval and source references.
- A plant assistant on Ollama (Qwen3-8B) on customer-owned servers, for restricted plants that cannot send manuals to external AI providers.

## Results

- **Alert precision:** 60–80% at a 7-day warning window.
- **Warning time:** 2–6 weeks before bearing failures.
- **Failure-mode classification:** 75–90% accuracy for the XGBoost classifiers.
- **Assistant faithfulness:** 90–95% or more.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Edge and IoT | Go, AWS IoT Greengrass v2, OPC UA, Modbus TCP, MQTT, SQLite, AWS IoT Core, Amazon Kinesis |
| Data | PostgreSQL + pgvector (Amazon RDS), TimescaleDB, Amazon S3, Redis |
| Machine learning | SciPy, scikit-learn, TensorFlow/Keras, XGBoost, TensorFlow Serving, Prefect, MLflow |
| Generative AI | LlamaIndex, OpenAI API, Anthropic API, Ollama (Qwen3-8B) |
| Application | Python FastAPI, React + Vite, TypeScript, Apache ECharts, PWA |
| Infrastructure | AWS ECS Fargate, Terraform, GitHub Actions, Prometheus, Grafana, Sentry |
