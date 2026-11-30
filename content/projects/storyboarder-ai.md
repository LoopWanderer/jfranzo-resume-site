---
title: "Storyboarder.ai"
subtitle: "AI-powered storyboarding and film pre-production platform"
slug: "storyboarder-ai"
summary: "Built the AI pipeline behind Storyboarder.ai that turns a screenplay into a shot list, consistent storyboard frames and an animatic, from agent-based shot planning to FLUX generation with per-character LoRAs, identity QA, and AI video and audio."
url: "https://www.storyboarder.ai/"
role: "AI Engineer"
company: "Storyboarder.ai"
domain: "AI storyboarding / film pre-production"
cover: "/images/projects/storyboarder-ai/1-cover.webp"
gallery:
  - src: "/images/projects/storyboarder-ai/1-cover.webp"
    caption: "Storyboarder.ai: AI storyboarding and film pre-production in one workspace"
  - src: "/images/projects/storyboarder-ai/2-journey.webp"
    caption: "User journey: from screenplay to shot list, storyboard and animatic"
  - src: "/images/projects/storyboarder-ai/3-consistent-characters.webp"
    caption: "Consistent characters: one identity kept across every storyboard frame"
  - src: "/images/projects/storyboarder-ai/4-edit-suite.webp"
    caption: "Edit Suite: animatic timeline with video, dialogue, music and effects"
  - src: "/images/projects/storyboarder-ai/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "FLUX.1 on fal.ai (LoRA)"
  - "CrewAI"
  - "OpenAI GPT-4.1 + Claude Sonnet 4"
  - "ComfyUI on RunPod"
  - "Kling · Veo · Seedance"
  - "SvelteKit"
  - "Django / DRF"
  - "Celery + Redis"
  - "PostgreSQL + Qdrant"
  - "FFmpeg"
  - "Railway + Cloudflare R2"
metrics:
  - value: "15–25%"
    label: "Final-frame regenerate rate with LoRAs"
  - value: "60–80%"
    label: "Planned shots kept without edits"
  - value: "3–5 s"
    label: "p50 time for a Preview frame"
  - value: "$2–8"
    label: "Generation cost per 30-shot board"
industries:
  - "Independent Artists, Writers, and Performers"
  - "Media Streaming Distribution Services, Social Networks, and Other Media Networks and Content Providers"
  - "Marketing Consulting Services"
skillAreas:
  - "Generative AI"
  - "AI Agent Development"
skills:
  - "Generative AI"
  - "AI Image Generation"
  - "Stable Diffusion"
  - "ComfyUI"
  - "CrewAI"
  - "Large Language Model"
  - "AI-Generated Video"
  - "Computer Vision"
  - "Django"
  - "Svelte"
---

## Overview

Storyboarder is an AI-powered pre-production platform, run by The FilmAI GmbH in Dortmund, Germany. It turns an idea, screenplay or shot list into structured scenes, cinematic shot plans, consistent storyboard images, animated sequences and production-ready assets. It is built for film, advertising, animation and video pre-production: instead of separately writing shot lists, creating character references, drawing frames, keeping continuity, building animatics and preparing pitch materials, creators manage the whole workflow in one system.

The flow runs from screenplay to scene analysis, character and location extraction, shot planning, AI storyboards, image editing, AI video, an animatic timeline and production export. Underneath, a persistent project layer tracks characters, locations, props, camera and continuity across scenes. AI models act as specialized rendering and reasoning engines around that project state, so the image, video and language models can be replaced without rebuilding the workflow.

> **The central idea:** project state, rather than an individual prompt, is the source of truth.

## The problem

Traditional storyboarding needs several separate tools and specialists, and basic image generators add a new problem: each generation is isolated.

- **Inconsistent characters and sets:** a character may look different in every shot, and props disappear.
- **Manual pre-production:** shot lists, reference material and frames are prepared by hand across separate tools.
- **Fast-moving models:** tying the product to one generative model provider is a risk.

## My role

I worked at Storyboarder.ai as an AI engineer. I built the AI pipeline that turns a script into a shot list, consistent storyboard frames and an animatic: screenplay import and shot planning, image generation and character consistency, and video and audio generation, along with the evaluation harness.

## What I built

### Script and shot planning

- Screenplay import (FDX, Fountain, PDF) with LLM scene and entity extraction on GPT-4.1 Structured Outputs.
- A CrewAI crew of writer, director and cinematographer agents on Claude Sonnet 4 and GPT-4.1 that returns a validated shot list per scene.
- The Prompt Compiler, which combines character identity, location, camera, continuity state and reference images into a provider-specific request.

### Image generation and character consistency

- Frame generation on fal.ai behind a provider-independent router: FLUX.1 [dev] with per-character LoRA, and FLUX.1 Kontext [pro] for reference-based frames and edits.
- Per-character LoRA training, versioned per project.
- ComfyUI workers on RunPod serverless (SDXL with ControlNet and IP-Adapter) for Sketch-to-Image and depth-based camera reframing, refined by a FLUX.1 [dev] pass so every frame keeps the project's look.
- Identity QA: a vision worker scores each candidate frame with face embeddings and OpenCLIP similarity, rejecting or regenerating low-confidence frames.

### Video and audio generation

- An image-to-video router on fal.ai: Seedance 1.0 Lite for quick previews, Kling 2.1 Pro for character action and dialogue, and Veo 3 for Final-quality shots.
- Dialogue with ElevenLabs voices and lip-sync, plus Stable Audio 2.5 music and sound effects, each kept as a separate timeline asset.

## Results

- **Final-frame regenerate rate:** 30–50% before per-character LoRAs and 15–25% with them.
- **Identity QA:** 5–15% of candidate frames auto-rejected.
- **Frame time:** p50 of 3–5 seconds for Preview frames and 15–25 seconds for Final frames.
- **Generation cost:** about $0.035 per Preview frame and $0.42 per Final frame (four candidates), or $2–8 per 30-shot board.
- **LoRA training:** about $2 and 3–10 minutes per character.
- **Shot planning:** 60–80% of planned shots kept without edits.
- **Video generation:** 95–99% of jobs succeed.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | SvelteKit, Svelte 5, TypeScript, Tailwind CSS, Konva.js, Three.js (Threlte), WaveSurfer.js |
| Backend | Python, Django, Django REST Framework, Django Channels, Pydantic, Celery, Redis |
| Language AI | CrewAI, OpenAI GPT-4.1 (Structured Outputs), Claude Sonnet 4 |
| Image and vision AI | FLUX.1 [dev] with LoRA, FLUX.1 Kontext [pro], FLUX.1 Fill [pro] on fal.ai; ComfyUI (SDXL, ControlNet, IP-Adapter); ArcFace-type face embeddings, OpenCLIP |
| Video and audio AI | Seedance 1.0 Lite, Kling 2.1 Pro, Veo 3, ElevenLabs, Sync Lipsync 2.0, LatentSync, Stable Audio 2.5, FFmpeg |
| Data | PostgreSQL 16, Qdrant, Cloudflare R2 |
| Infrastructure | Railway, RunPod serverless, Cloudflare CDN / WAF, Terraform, GitHub Actions |
