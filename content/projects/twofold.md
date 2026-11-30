---
title: "Twofold"
subtitle: "AI clinical documentation platform"
slug: "twofold"
summary: "Built the speech recognition and diarization pipeline, LLM fact extraction and note generation, GPU model serving and evaluation harness behind Twofold, which turns clinical conversations into structured, reviewable notes."
url: "https://www.trytwofold.com/"
role: "AI Engineer"
company: "Twofold"
domain: "Healthcare AI / clinical documentation"
cover: "/images/projects/twofold/1-cover.webp"
gallery:
  - src: "/images/projects/twofold/1-cover.webp"
    caption: "Twofold: AI clinical documentation for clinicians"
  - src: "/images/projects/twofold/2-journey.webp"
    caption: "User journey: from recorded session to an approved note in the EHR"
  - src: "/images/projects/twofold/3-ai-notes.webp"
    caption: "AI notes: a structured, template-based draft linked to its sources"
  - src: "/images/projects/twofold/4-mobile.webp"
    caption: "Mobile capture: secure recording, dictation and note review"
  - src: "/images/projects/twofold/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "ASP.NET Core / C#"
  - "React + Vite"
  - "SwiftUI + Jetpack Compose"
  - "Python / FastAPI"
  - "faster-whisper (Whisper large-v3)"
  - "pyannote.audio"
  - "Azure OpenAI + Semantic Kernel"
  - "PostgreSQL + pgvector"
  - "Azure Service Bus"
  - "Azure Container Apps"
  - "AKS + KServe"
metrics:
  - value: "30–90 s"
    label: "Draft note after a 50-minute session"
  - value: "95–99%"
    label: "Medication details exactly right"
  - value: "80–92%"
    label: "Drafts approved with small or no edits"
  - value: "6–10%"
    label: "Word error rate on clinical role-play sessions"
industries:
  - "Offices of Mental Health Practitioners (except Physicians)"
  - "Offices of Physicians (except Mental Health Specialists)"
  - "Outpatient Mental Health and Substance Abuse Centers"
skillAreas:
  - "Natural Language Processing"
  - "MLOps"
skills:
  - "Natural Language Processing"
  - "Automatic Speech Recognition"
  - "Whisper AI"
  - "Azure OpenAI"
  - "Large Language Model"
  - "ASP.NET Core"
  - "React"
  - "SwiftUI"
  - "Kubernetes"
  - "Healthcare Software"
---

## Overview

Twofold is an AI-assisted clinical documentation platform: a multi-tenant healthcare SaaS for physicians, therapists, behavioral-health professionals and clinical teams. A clinician records a live consultation, uploads a recording, dictates a summary or types rough notes, and Twofold turns it into an editable clinical document using the selected template and relevant patient context.

Under the hood, speech recognition, speaker attribution, clinical fact extraction, context assembly and template-aware note generation run as separate stages, and every fact keeps its link back to the transcript. The clinician reviews the transcript and the note section by section, edits it or asks the AI assistant to propose changes, approves it, and copies it into the EHR. AI creates the draft; the clinician stays responsible for the record.

> **The central idea:** automate documentation work, not clinical responsibility.

## The problem

After each encounter, the clinician must turn the conversation into a structured, accurate record, often after working hours, and speech-to-text tools produce a transcript, not a clinical note.

- **Reconstruction from memory:** rebuilding the conversation and separating patient-reported information from clinician observations.
- **Clinical detail:** identifying symptoms, relevant negatives, medications, interventions and follow-up actions.
- **Format and re-entry:** organizing information into the clinic's note format and repeating it across EHR fields.

## My role

I worked on Twofold as an AI engineer, across the speech and LLM pipeline, model serving and evaluation. I built the Python AI service with its speech recognition, diarization, fact extraction and note generation stages, the GPU serving for the self-hosted models, and the AI engineering lifecycle that gates every model and prompt change.

## What I built

### Speech and AI pipeline

- A FastAPI AI service with in-memory audio intake, Whisper large-v3 on faster-whisper with encounter-level vocabulary prompting, pyannote.audio diarization and post-ASR medical-term checking.
- Clinical fact extraction and note generation on Azure OpenAI with a template-derived JSON schema, using context from previous notes and the treatment plan retrieved with BGE-M3 embeddings.
- Claim-level grounding validation that flags unsupported statements in the editor, plus Azure AI Content Safety Prompt Shields on Ask AI input.

### Model serving and AI lifecycle

- AKS with KServe for the self-hosted models: an A10 GPU node pool for speech and diarization, and CPU nodes for embeddings.
- An evaluation harness on synthetic and clinician role-play sessions (word error rate, clinical-term WER, diarization error rate, note quality, grounding) that gates every model or prompt change.

## Results

Speech, speaker, medication, risk-statement and grounding figures come from evaluation sets of synthetic and clinician role-play sessions (no patient data); speed and approval figures come from production metrics.

- **Speech recognition:** 6–10% word error rate on clinical role-play sessions recorded in the office, over telehealth and by phone (Whisper large-v3 with encounter-level vocabulary prompting).
- **Medical terms:** encounter-level vocabulary prompting and post-ASR term checking cut clinical-term errors by 25–40%.
- **Speaker attribution:** 8–12% diarization error rate on two-speaker sessions.
- **Medications:** 95–99% of medication details (drug, dose, route, frequency, unit) exactly right.
- **Risk statements:** 98–100% of statements about self-harm, harm to others or substance use reached the note accurately and with the right speaker.
- **Grounding:** 0.5–2% of note statements had no supporting source, and every one was flagged in the editor.
- **Draft speed:** the draft note was ready 30–90 seconds after a 50-minute session ended.
- **Clinician approval:** 80–92% of drafts were approved with small edits or none.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, Zustand, Tiptap |
| Mobile | SwiftUI, AVFoundation, Jetpack Compose, Kotlin coroutines, WorkManager |
| Backend | .NET / C#, ASP.NET Core, Entity Framework Core, OpenAPI, Azure Service Bus |
| AI | Python, FastAPI, faster-whisper (Whisper large-v3), pyannote.audio, Silero VAD, Azure OpenAI, Semantic Kernel, BGE-M3, Azure AI Content Safety, MLflow |
| Data | Azure Database for PostgreSQL, pgvector, Azure Cache for Redis, Azure Blob Storage, Azure Key Vault |
| Infrastructure | Azure Container Apps, AKS, KServe, KEDA, Azure Front Door, Bicep, Azure DevOps Pipelines, Application Insights |
