---
title: "VetRec"
subtitle: "Veterinary AI practice platform"
slug: "vetrec"
summary: "Built the AI Scribe speech and note-generation pipeline, Records Recap, the DAVID agent, the AI Receptionist voice agent and the evaluation and AI monitoring behind VetRec's veterinary AI practice platform."
url: "https://vetrec.io/"
role: "AI Engineer"
company: "VetRec"
domain: "Veterinary HealthTech (vertical SaaS)"
cover: "/images/projects/vetrec/1-cover.webp"
gallery:
  - src: "/images/projects/vetrec/1-cover.webp"
    caption: "VetRec: AI practice platform for veterinary teams"
  - src: "/images/projects/vetrec/2-journey.webp"
    caption: "User journey: from consult recording to an approved note in the PIMS"
  - src: "/images/projects/vetrec/3-ai-scribe.webp"
    caption: "AI Scribe: a recorded consult turned into a structured SOAP note"
  - src: "/images/projects/vetrec/4-ai-receptionist.webp"
    caption: "AI Receptionist: routine clinic calls handled through backend tools"
  - src: "/images/projects/vetrec/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Vue 3 / Nuxt"
  - "React Native (Expo)"
  - "NestJS"
  - "Python / FastAPI + LangChain"
  - "Deepgram Nova-3 Medical"
  - "OpenAI GPT-4.1"
  - "OpenAI Realtime API + Twilio"
  - "Amazon Textract"
  - "PostgreSQL + pgvector"
  - "BullMQ + Redis"
  - "AWS ECS Fargate"
metrics:
  - value: "15–40 s"
    label: "p50 from recording stop to draft note"
  - value: "60–80%"
    label: "Notes approved with light edits"
  - value: "40–70%"
    label: "Routine calls handled without staff"
  - value: "5–10%"
    label: "Word error rate on exam-room audio"
industries:
  - "Veterinary Services"
skillAreas:
  - "Natural Language Processing"
  - "AI Voice Agent Development"
skills:
  - "Natural Language Processing"
  - "Automatic Speech Recognition"
  - "Large Language Model"
  - "LangChain"
  - "Retrieval Augmented Generation"
  - "AI Voice Agent Development"
  - "Twilio"
  - "Vue.js"
  - "Nuxt.js"
  - "NestJS"
---

## Overview

VetRec is an AI-powered workspace for veterinary practices, animal hospitals and multi-location veterinary groups, built by a Y Combinator (S23) company. It helps veterinary teams document consultations, understand patient histories, manage clinical information and automate selected administrative work. Its product areas include the AI Scribe, the clinical workspace, Records Recap, the DAVID assistant, an AI Receptionist and website widgets.

The workflow is: capture clinical information, understand it with AI, organize it into structured records, let a veterinarian review it, and synchronize approved information with the practice's existing Practice Management Information System (PIMS). VetRec does not try to replace the PIMS or make autonomous medical decisions; AI is embedded in the steps where veterinary teams already work.

> **The central idea:** a fluent note is not necessarily an accurate note, so clinical information stays traceable to its source and every generated document is reviewed by a veterinary professional.

## The problem

A veterinary appointment produces information in many forms, much of it unstructured and spread across systems.

- **Documentation takes time:** writing notes competes with time spent on the patient and client.
- **Fragmented history:** a patient's history is spread across the PIMS, referral letters, lab reports and previous notes.
- **Repetitive front-desk work:** calls about appointments, opening hours, new patients, refills and messages take staff time.

## My role

I worked at VetRec as an AI engineer and built three main areas: the AI Scribe pipeline from consult audio to a validated SOAP note; Records Recap, the DAVID assistant and the AI Receptionist; and the model selection, evaluation and AI monitoring behind them. VetRec's veterinary advisors reviewed the clinical content and evaluation cases; I built the evaluation and triage tooling they used.

## What I built

### AI Scribe pipeline

- Deepgram Nova-3 Medical transcription with formulary, species and breed keyterms so drug and breed names are recognized.
- Typed clinical fact extraction with source attribution, so an owner's statement is never presented as a confirmed exam result.
- Template-aware SOAP generation with GPT-4.1 against a validated schema, with deterministic validators and veterinarian approval before export.

### Records Recap, DAVID and AI Receptionist

- Records Recap: Textract OCR, chronological event extraction, patient- and tenant-filtered retrieval in pgvector, and citation validation to the source page.
- DAVID, the case-aware assistant: a LangChain tool-calling agent on the backend's permission-checked Agent Tool API, with deterministic dose calculation tools.
- AI Receptionist: Twilio voice calls bridged to the OpenAI Realtime API, executing bookings and refill requests only through backend tools.

### Model selection, evaluation and monitoring

- Model selection on veterinary evaluation sets (Deepgram Nova-3 Medical vs. Whisper for speech, GPT-4.1 vs. Claude for notes) with defined fallbacks.
- Per-template promptfoo suites and AI monitoring of edit rate, missing sections and cost per visit.

## Results

- **Recording stop → draft note:** p50 15–40 s, p95 60–90 s (15–30 minute consults).
- **Speech recognition:** WER 5–10% on exam-room audio; keyword error rate on drug and breed names 10% or lower.
- **Note quality:** 60–80% of notes approved with light edits; missing-section rate under 5%.
- **Unsupported facts:** about 1–2% of sentences.
- **Time saved:** 2–8 minutes per consult, 1–2+ hours per clinician per day.
- **Cost per visit (speech-to-text + LLM):** $0.10–0.30.
- **AI Receptionist:** 40–70% of routine calls handled without staff; 60–85% booking completion.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Nuxt, Vue 3, TypeScript, Tailwind CSS, shadcn-vue, TanStack Query, Pinia, TipTap |
| Mobile and extensions | React Native (Expo), Chrome Manifest V3 extension, Vue 3 website widgets |
| Backend | NestJS, TypeScript, REST, WebSockets, BullMQ, Auth0, Stripe Billing, n8n |
| AI | Python, FastAPI, LangChain, Deepgram Nova-3 Medical, Whisper (fallback), OpenAI GPT-4.1, Claude Sonnet 4 (fallback), OpenAI Realtime API, text-embedding-3-small, Amazon Textract |
| Data | PostgreSQL + pgvector, Redis, Amazon S3 |
| Integrations | ezyVet, Cornerstone, AVImark, Shepherd, Twilio Programmable Voice and Media Streams |
| Infrastructure and quality | AWS ECS Fargate, Terraform, GitHub Actions, New Relic, OpenTelemetry, promptfoo |
