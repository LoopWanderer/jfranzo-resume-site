---
title: "CollovAI"
subtitle: "AI-powered virtual staging and spatial design platform"
slug: "collov-ai"
summary: "Built the scene understanding, automated quality checks, FLUX generation and style-LoRA pipelines, Qwen2.5-VL agent planner and GPU model serving for CollovAI, a virtual staging platform that edits property photos without changing the property."
url: "https://collov.ai/"
role: "AI Engineer"
company: "Collov"
domain: "Real estate visualization / PropTech"
cover: "/images/projects/collov-ai/1-cover.webp"
gallery:
  - src: "/images/projects/collov-ai/1-cover.webp"
    caption: "CollovAI: AI virtual staging and spatial design for property photos"
  - src: "/images/projects/collov-ai/2-journey.webp"
    caption: "User journey: from an uploaded room photo to ranked staged designs"
  - src: "/images/projects/collov-ai/3-staging.webp"
    caption: "Virtual staging: new furniture while walls, windows and doors stay intact"
  - src: "/images/projects/collov-ai/4-agent.webp"
    caption: "AI Design Agent: natural-language room edits planned as structured actions"
  - src: "/images/projects/collov-ai/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "FLUX.1 Fill / Depth / Canny"
  - "Style LoRAs (Diffusers)"
  - "Grounding DINO + SAM 2.1"
  - "Depth Anything V2"
  - "Qwen2.5-VL on vLLM"
  - "ComfyUI"
  - "Python / FastAPI"
  - "Celery + Redis"
  - "PostgreSQL + Qdrant"
  - "Nuxt (Vue 3)"
  - "AWS EKS + Karpenter (L40S)"
  - "KEDA"
metrics:
  - value: "15–30 s"
    label: "p50 staging request on one L40S"
  - value: "60–70%"
    label: "Lower GPU cost per request"
  - value: "70–90%"
    label: "Accepted in blind designer review"
  - value: "85–95%"
    label: "Correct agent plans"
industries:
  - "Offices of Real Estate Agents and Brokers"
  - "Interior Design Services"
skillAreas:
  - "Generative AI"
  - "Computer Vision"
  - "MLOps"
skills:
  - "Computer Vision"
  - "AI Image Generation"
  - "Image Segmentation"
  - "AI Image Editing"
  - "Hugging Face"
  - "ComfyUI"
  - "PyTorch"
  - "MLOps"
  - "FastAPI"
  - "Nuxt.js"
---

## Overview

CollovAI is an AI-powered real estate visualization and spatial design platform that turns ordinary property photos into staged, edited and presentation-ready images. It helps real estate teams, interior designers, property marketers and agencies stage empty rooms, remove existing furniture, change materials, improve listing photos, generate twilight scenes, edit rooms through natural language and keep designs consistent across multiple camera angles.

Instead of treating a room photo as a simple image-generation prompt, CollovAI first understands the scene: furniture, walls, floors, architectural boundaries, depth, perspective, materials and spatial relationships. Its core loop is perceive → represent → plan → edit → validate → update, which lets the platform preserve the actual property while changing only what the user asks for.

> **The central idea:** understand the room first, plan the change second, and generate only after the system knows what must remain unchanged.

## The problem

Traditional property staging is expensive and slow; basic AI image generators reduce that cost but can change the property itself, which a listing must represent accurately.

- **Altered architecture:** generators move windows or doors and change wall geometry.
- **Unrealistic furniture:** pieces appear at the wrong scale, with broken perspective or inconsistent lighting.
- **Unrequested changes:** areas the user never asked to modify are regenerated anyway.

## My role

I worked at Collov as an AI engineer and built three parts of the platform: scene understanding and the automated quality checks, the FLUX generation pipelines and style-LoRA training, and the Qwen2.5-VL agent planner with GPU model serving. Product direction and customer relationships stayed with Collov's team, and Collov's interior designers labeled data and authored the ComfyUI presets using tools I built.

## What I built

### Scene understanding and automated checks

- A scene-understanding pipeline that turns every photo into a reusable `SceneState`: Grounding DINO detection, SAM 2.1 masks and Depth Anything V2 depth.
- Depth-ordered compositing that keeps protected architecture (windows, doors, structural walls) pixel-for-pixel from the original photo.
- Runtime validators for architecture preservation, prompt compliance and mask leakage, plus candidate ranking and regeneration of failed outputs.

### Generation and LoRA training

- Self-hosted FLUX pipelines: FLUX.1 Fill [dev] for masked edits, and FLUX.1 [dev] with Depth and Canny control LoRAs for staging and redesign.
- A style-LoRA training pipeline with the loss weighted toward furniture-and-decor masks and checkpoints selected on golden rooms rather than training loss.
- Multi-angle staging (SuperPoint, LightGlue and COLMAP), 360° panorama stitching and 3D property tours with COLMAP and Gaussian Splatting.

### Agent planner and GPU serving

- The AI Design Agent planner on Qwen2.5-VL-7B served by vLLM, with guided decoding against the action-plan schema and session memory for follow-ups like "make the sofa darker".
- Model deployment on EKS with Karpenter-provisioned L40S nodes, spot-first pools, FP8 only for workflows that pass the eval gate, and canary releases.

## Results

- **Staging time:** a full staging request (several candidates, automated checks and ranking) finished in 15–30 seconds at p50 and 30–60 seconds at p95 on one L40S.
- **GPU cost:** about $0.005–0.03 per request, 60–70% lower after FP8 weights and spot GPUs.
- **Regenerations:** users regenerated 15–35% of results, and the rate fell by 10–30% after a style-LoRA release.
- **Designer review:** Collov's designers accepted 70–90% of results in blind review.
- **Planner accuracy:** the Qwen2.5-VL planner produced the correct plan for 85–95% of instructions.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Nuxt (Vue 3) |
| Backend | Python, FastAPI, Pydantic, Celery, Redis, Server-Sent Events |
| Computer vision | Grounding DINO, SAM 2.1, Depth Anything V2, OpenCV, DINOv2, CLIP, COLMAP, Gaussian Splatting |
| Generative AI | FLUX.1 Fill [dev], FLUX.1 [dev] with Depth and Canny control LoRAs, style LoRAs, Hugging Face Diffusers, ComfyUI, Qwen2.5-VL-7B on vLLM, Real-ESRGAN |
| Data | PostgreSQL, Qdrant, Amazon S3, CloudFront |
| Infrastructure | AWS EKS, Karpenter (L40S), KEDA, Helm, SkyPilot, Weights & Biases, GitHub Actions |
| Integrations | RESO Web API (MLS), Stripe, Auth0, signed webhooks |
