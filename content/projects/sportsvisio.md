---
title: "SportsVisio"
subtitle: "AI-powered sports video analytics platform"
slug: "sportsvisio"
summary: "Built the computer-vision models and their training pipelines, the GPU processing and model deployment pipeline, and the Claude recap and coaching features behind SportsVisio's sports video analytics platform."
url: "https://www.sportsvisio.com/"
role: "AI Engineer"
company: "SportsVisio"
domain: "Sports analytics and video intelligence"
cover: "/images/projects/sportsvisio/1-cover.webp"
gallery:
  - src: "/images/projects/sportsvisio/1-cover.webp"
    caption: "SportsVisio: AI that turns basketball game video into stats and highlights"
  - src: "/images/projects/sportsvisio/2-journey.webp"
    caption: "User journey: from game upload to stats, recap and every play on video"
  - src: "/images/projects/sportsvisio/3-ai-coach.webp"
    caption: "AI Assistant Coach on Claude, with every number checked against the data"
  - src: "/images/projects/sportsvisio/4-mobile-app.webp"
    caption: "Mobile app for scores and highlights, with resumable background upload"
  - src: "/images/projects/sportsvisio/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "PyTorch"
  - "Ultralytics YOLO / RT-DETR"
  - "BoT-SORT · OSNet · PARSeq"
  - "VideoMAE"
  - "TensorRT FP16"
  - "AWS Batch GPU / Step Functions"
  - "Metaflow · CVAT · DVC"
  - "Claude Sonnet 4.6 (Amazon Bedrock)"
  - "FastAPI / NestJS"
  - "Next.js"
  - "Flutter"
  - "Aurora PostgreSQL / ClickHouse"
metrics:
  - value: "97–99%"
    label: "Points credited correctly"
  - value: "90–97%"
    label: "Visible jersey numbers read correctly"
  - value: "6–12 h"
    label: "Median time from upload to stats"
  - value: "$0.30–0.80"
    label: "GPU cost per game, down from $2–5"
industries:
  - "Sports Teams and Clubs"
  - "Sports and Recreation Instruction"
skillAreas:
  - "Computer Vision"
  - "MLOps"
skills:
  - "Computer Vision"
  - "Object Detection"
  - "YOLO"
  - "PyTorch"
  - "TensorRT"
  - "Video Processing"
  - "MLOps"
  - "Next.js"
  - "Flutter"
  - "Model Context Protocol (MCP)"
---

## Overview

SportsVisio is an AI-powered sports video intelligence platform that turns ordinary game footage into structured statistics, player analytics, searchable events, shot charts, highlight clips and AI-generated insights. It serves leagues, academies, schools, tournaments and clubs: administrators who upload games, coaches and analysts who study them, and players who want their stats and highlights.

It needs no specialized tracking hardware. From standard basketball footage recorded on phones, fixed cameras or sports camera systems, the platform detects the court, players, teams, jersey numbers, the ball, possessions and game events, and turns them into a structured game timeline: who did what, when, where on the court, with what result, linked to the exact video segment. Box scores, shot charts, Film Room, highlights, recaps and the AI Assistant Coach all read from that one structure.

> **The central idea:** video is the input, but structured game intelligence is the real product.

## The problem

Amateur, academy, school and semi-professional organizations record plenty of game video but extract very little useful information from it.

- **Costly analytics:** traditional sports analytics rely on expensive cameras, wearable sensors, manual tagging or dedicated statisticians.
- **Hours of manual review:** coaches scrub through full games, and players struggle to find their important moments.
- **Hand-made statistics:** league administrators need people to create stats by hand.

## My role

I worked at SportsVisio as an AI engineer and built the engineering behind three areas of the product: the vision models and their training, GPU processing and deployment, and the generative-AI features on Claude. SportsVisio's own teams handled footage licensing and league partnerships, the annotators who label training data, and the trained statisticians who hand-chart reference games; I built the tooling and pipelines that use their work.

## What I built

### Vision models and training

- Specialized models rather than one video-to-stats model: YOLO detection, BoT-SORT tracking, OSNet re-identification, PARSeq jersey-number OCR and SegFormer court mapping.
- VideoMAE event recognition, pre-trained self-supervised on licensed footage and fine-tuned on labeled event clips.
- Training flows that evaluate every model against hand-charted games and feed reviewer and coach corrections back as labels.

### GPU processing and deployment

- An AWS Step Functions pipeline taking each game from detection and tracking to events, stats and clips.
- TensorRT FP16 engines in AWS Batch jobs on spot GPUs, scaling to zero between game days.
- A release pipeline with a GPU smoke test, eval gate, canaries on a subset of games and automatic rollback.

### Generative AI and MCP

- Claude recaps with a numeric validator that checks every number and player reference against the Game Graph, the vision pipeline's structured game data.
- The AI Assistant Coach on Claude Sonnet 4.6 (Amazon Bedrock).
- A remote MCP server giving external AI agents read-only, tenant-scoped access to game data.

## Results

- **Stat accuracy** (against hand-charted reference games): 97–99% of points, 88–94% of rebounds, and 80–90% of assists credited correctly.
- **Jersey numbers:** 90–97% read correctly where the number is visible.
- **Turnaround:** stats ready a median of 6–12 hours after the upload finishes, and within 24 hours at p95.
- **GPU cost:** from $2–5 per game down to $0.30–0.80 after the move to TensorRT engines and spot GPUs.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Computer vision | PyTorch, PyTorch Lightning, Ultralytics YOLO11, RT-DETR, SegFormer, BoT-SORT, OSNet, PARSeq, VideoMAE, ONNX, TensorRT FP16 |
| Generative AI | Claude Sonnet 4.6 on Amazon Bedrock, remote MCP server |
| MLOps | Metaflow, CVAT, DVC, FiftyOne, Weights & Biases, Docker |
| Frontend & mobile | Next.js, React, TypeScript, Tailwind CSS, Flutter, Dart, Riverpod |
| Backend & data | NestJS, FastAPI, Amazon Aurora PostgreSQL, ClickHouse, Redis, pgvector |
| Media & cloud | Amazon S3, CloudFront, MediaConvert, FFmpeg, AWS Batch GPU, Step Functions, SQS, EventBridge, Cognito |
| Infrastructure | Terraform, GitHub Actions, OpenTelemetry, CloudWatch, Grafana, Sentry |
