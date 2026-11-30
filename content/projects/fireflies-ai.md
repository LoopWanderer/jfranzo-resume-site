---
title: "Fireflies.ai"
subtitle: "AI meeting intelligence and conversation automation platform"
slug: "fireflies-ai"
summary: "Built meeting audio streaming, the speech and diarization pipeline, and the LLM gateway, RAG search, MCP server and evaluation gates behind Fireflies.ai, an AI meeting assistant that records, transcribes, summarizes and analyzes meetings."
url: "https://fireflies.ai/"
role: "AI Engineer"
company: "Fireflies.ai"
domain: "Conversation intelligence & meeting automation"
cover: "/images/projects/fireflies-ai/1-cover.webp"
gallery:
  - src: "/images/projects/fireflies-ai/1-cover.webp"
    caption: "Fireflies.ai: AI meeting intelligence and conversation automation"
  - src: "/images/projects/fireflies-ai/2-journey.webp"
    caption: "User journey: from a captured meeting to notes, answers and automations"
  - src: "/images/projects/fireflies-ai/3-ai-notes-askfred.webp"
    caption: "AI meeting notes and AskFred answers with timestamped citations"
  - src: "/images/projects/fireflies-ai/4-crm-integrations.webp"
    caption: "CRM autofill: AI-filled Salesforce fields saved only after rep review"
  - src: "/images/projects/fireflies-ai/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Go (meeting bots)"
  - "Deepgram Nova-3"
  - "pyannote (self-hosted GPU)"
  - "LiteLLM (OpenAI/Claude/Gemini)"
  - "Python / FastAPI"
  - "OpenSearch"
  - "Next.js"
  - "NestJS"
  - "Electron"
  - "Temporal + Kafka"
  - "PostgreSQL"
  - "Amazon EKS"
metrics:
  - value: "5–10%"
    label: "Word error rate on clean English"
  - value: "~0.5–1 s"
    label: "Live caption interim results"
  - value: "85–95%"
    label: "AskFred citations that support the claim"
  - value: "0.80–0.90"
    label: "Action-item extraction precision"
industries:
  - "Software Publishers"
skillAreas:
  - "Natural Language Processing"
  - "Retrieval Augmented Generation"
skills:
  - "Automatic Speech Recognition"
  - "Natural Language Processing"
  - "Retrieval Augmented Generation"
  - "Large Language Model"
  - "MCP Server Development"
  - "AI Evaluation"
  - "Golang"
  - "Next.js"
  - "NestJS"
  - "Electron"
---

## Overview

Fireflies.ai is an AI meeting assistant, founded in 2016, that records, transcribes, summarizes and analyzes meetings. Its notetaker joins Zoom, Google Meet and Microsoft Teams calls, and its desktop app, Chrome extension and mobile apps capture meetings without a bot or in person. It is used by sales, recruiting and customer success teams, and by other teams that depend heavily on conversations.

Users get live and post-meeting transcripts with speaker names, summaries and action items, and they can ask questions about one meeting or their whole workspace with AskFred, in Slack, or from AI assistants such as Claude and ChatGPT through the Fireflies MCP server. Once a meeting is processed, its transcript, decisions, tasks, topics and people feed search, analytics, CRM workflows and other automations.

> **The central idea:** every conversation becomes reusable organizational memory. A transcript is not the final output; it is the foundation for an AI knowledge and automation layer.

## The problem

Companies spend large amounts of time in video calls, customer calls, interviews and internal discussions, but the information inside those conversations is usually difficult to reuse.

- **Lost decisions:** decisions get buried in recordings, and action items are forgotten.
- **Manual CRM work:** sales reps update CRMs by hand after every call.
- **Hard-to-find context:** employees search old notes for things discussed weeks earlier.

## My role

As an AI engineer on the Fireflies.ai engineering team, I built three areas of the platform: meeting audio streaming (the Go meeting-bot/media service that streams call audio to speech-to-text), the speech pipeline (Deepgram streaming speech-to-text, self-hosted pyannote diarization and the final transcript build), and the LLM, RAG and MCP layer (the LiteLLM gateway, summaries and extraction, AskFred search, AI Skills, the MCP server and the evaluation gates). The Kubernetes platform, infrastructure operations, security programs and mobile apps were built by the wider engineering team, and Fireflies staff label the golden evaluation sets.

## What I built

### Meeting audio streaming

- A Go meeting-bot/media service that joins Zoom, Google Meet and Microsoft Teams calls and streams their audio to Deepgram.
- Resilient streaming that buffers audio on a drop, reconnects and offsets timestamps to keep the transcript aligned.

### Speech pipeline

- Deepgram Nova-3 streaming speech-to-text for live captions, plus a pre-recorded path for uploads and failed streams.
- Self-hosted pyannote diarization with a DER release gate, and speaker-count hints so speakers are not split or merged.
- A final transcript build that aligns pyannote speaker turns with Deepgram word timestamps and maps voices to participants.

### LLM, RAG and MCP

- A LiteLLM gateway with fast (Gemini 2.5 Flash), general (Claude Sonnet 4.5) and reasoning (Claude Opus 4.1) tiers and cross-provider fallbacks.
- Summaries and schema-validated extraction with a chapter map-reduce for long meetings; CRM updates carry a confidence score and wait for rep approval.
- AskFred search with hybrid retrieval and timestamped citations, the AI Skills engine and the MCP server, plus WER, promptfoo and red-team release gates.

## Results

I measured these on the parts I built, with the evaluation suites, Datadog and the ClickHouse cost rollups:

- **Live caption latency:** interim results ~0.5–1 s; p95 under ~1.5–2 s; final results 1–2 s after a phrase ends.
- **Time-to-notes:** 2–10 min for a 1-hour meeting.
- **WER per slice:** clean English 5–10%; accented 8–15%; noisy, far-field or crosstalk 12–25%.
- **DER (overlap included, no collar):** 10–20% on real meetings.
- **Action items:** precision 0.80–0.90; recall 0.70–0.85.
- **AskFred citations:** 85–95% of citations support the claim; retrieval recall@10 0.85–0.95.
- **CRM fields:** 30–60% of fields left empty per call (abstention); ≥90% precision on filled fields.
- **Cost per meeting hour:** ~$0.5–1.0 at list prices (speech-to-text, diarization and LLM calls).

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js (React, TypeScript), Tailwind CSS, TanStack Query, Electron, Chrome extension (Manifest V3) |
| Backend | NestJS (GraphQL, REST, WebSocket), Go media service, Python FastAPI, Temporal, Apache Kafka (Amazon MSK) |
| Speech | Deepgram Nova-3, pyannote.audio (speaker-diarization-3.1) on NVIDIA L4 GPUs |
| LLM and RAG | LiteLLM, GPT-4.1, GPT-5, Claude Haiku 4.5, Sonnet 4.5, Opus 4.1, Gemini 2.5 Flash, Cohere Embed and Rerank on Amazon Bedrock, MCP server, promptfoo |
| Data | PostgreSQL, Redis, OpenSearch, ClickHouse, Amazon S3 |
| Infrastructure | Amazon EKS, Helm, Argo CD, Terraform, GitHub Actions, Datadog |
