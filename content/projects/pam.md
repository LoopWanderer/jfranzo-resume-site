---
title: "Pam"
subtitle: "AI workforce platform for automotive dealerships"
slug: "pam"
summary: "Built the real-time voice gateway, the LLM agent with its tool layer and RAG, and the evaluation suite behind Pam, an AI workforce that answers dealership calls and texts, books service and runs outbound campaigns."
url: "https://www.pam.ai/"
role: "AI Engineer"
company: "Pam"
domain: "Automotive dealerships, real-time voice AI"
cover: "/images/projects/pam/1-cover.webp"
gallery:
  - src: "/images/projects/pam/1-cover.webp"
    caption: "Pam: an AI workforce that answers calls and texts for car dealerships"
  - src: "/images/projects/pam/2-journey.webp"
    caption: "User journey: from a campaign list to a booked appointment"
  - src: "/images/projects/pam/3-ai-agent.webp"
    caption: "AI agent: the AI talks, backend code checks and confirms every action"
  - src: "/images/projects/pam/4-campaigns-integrations.webp"
    caption: "Campaigns and dealer integrations: one interface, six dealer systems"
  - src: "/images/projects/pam/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Python / FastAPI"
  - "Go"
  - "Twilio"
  - "Deepgram"
  - "OpenAI GPT-5.4 mini"
  - "PostgreSQL + pgvector"
  - "Redis"
  - "Next.js"
  - "React Native"
  - "AWS ECS Fargate"
  - "Terraform"
  - "New Relic"
metrics:
  - value: "500–800 ms"
    label: "Voice latency to first audio (p50)"
  - value: "70–85%"
    label: "Booking success, service-intent calls"
  - value: "100%"
    label: "Compliance tests passing"
  - value: "$0.10–0.25"
    label: "Cost per 3-minute call"
industries:
  - "General Automotive Repair"
skillAreas:
  - "AI Voice Agent Development"
  - "AI Agent Development"
skills:
  - "AI Voice Agent Development"
  - "AI Agent Development"
  - "OpenAI API"
  - "Automatic Speech Recognition"
  - "Twilio"
  - "Golang"
  - "FastAPI"
  - "Retrieval Augmented Generation"
  - "AI Evaluation"
  - "API Integration"
---

## Overview

Pam is an AI workforce for car dealerships: AI agents that answer calls and texts in English and Spanish, book service appointments, qualify sales calls, run outbound campaigns and hand complex conversations to staff with full context. It has three products: the Receptionist Agent for inbound calls and texts (24/7, including after-hours and overflow), the Outbound Marketing Agent for recall, reminder, declined-service and retention campaigns, and Pam Console, the staff dashboard.

The system combines real-time conversational AI with deterministic business workflows. A streaming voice pipeline understands the caller, an LLM agent decides what happens next, and backend services check and execute every dealership action through the dealership's own scheduler, DMS or CRM.

> **The central idea:** the AI decides what happens next, but deterministic backend services perform critical dealership actions. The LLM never directly modifies dealership systems.

## The problem

Dealerships receive a large volume of repetitive calls every day: scheduling service, asking whether a vehicle is ready, or checking hours and inventory.

- **Missed calls and long holds:** calls arrive while staff are serving customers in person.
- **Repetitive work:** service advisors answer the same routine questions again and again.
- **IVR limits:** traditional IVR can route calls, but cannot understand complex requests or complete business actions.

## My role

I worked at Pam as an AI engineer. I built the real-time voice gateway, the LLM agent and its evaluation suite, and the agent's call workflows, post-call AI and monitoring. I wrote the scripted test scenarios with service and BDC managers; service advisors review the expected outcomes I label and provide the call labels I calibrate the LLM judge against.

## What I built

### Real-time voice gateway

- A Go gateway that connects Twilio Media Streams to Deepgram speech-to-text and Aura-2 text-to-speech, streaming at every stage.
- Turn-taking and barge-in: Deepgram Flux end-of-turn events for English, Nova-3 endpointing for Spanish, and queued audio dropped when the caller interrupts.

### LLM agent and evaluation

- A GPT-5.4 mini agent that classifies intent, chooses the workflow and calls typed tools, each validated by backend code before it runs.
- Dealership-scoped RAG on pgvector; general model knowledge is never used for availability, inventory, repair status or pricing.
- An evaluation suite: simulated-call regression tests, zero-tolerance TCPA compliance tests and a GPT-5.4 judge calibrated against service-advisor labels.

### Call workflows, post-call AI and monitoring

- Service booking, sales lead and SMS workflows, plus human handoff with a written summary for the employee and failed-transfer recovery.
- Post-call workers that write the GPT-5.4 summary, disposition and tasks outside the live voice path.
- Monitoring of voice latency and call outcomes per dealership and prompt version.

## Results

- **Voice latency:** p50 of 500–800 ms and p95 of 1.0–1.5 s from the end of the caller's turn to the first audio.
- **Speech-to-text:** 8–15% word error rate on English phone audio.
- **Booking success:** 70–85% of service-intent calls.
- **Containment:** 40–70% of calls handled without a human.
- **Warm transfers:** 90–95% reach a person.
- **LLM judge:** Cohen's kappa of 0.6 or higher against service-advisor labels.
- **Compliance tests:** 100% passing.
- **Cost:** $0.10–0.25 per 3-minute call.
- **Appointment show rate:** 75–85%.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Voice AI | Twilio Programmable Voice and Media Streams, Deepgram Flux, Nova-3 and Aura-2, Go voice gateway |
| AI | OpenAI GPT-5.4 mini, GPT-5.4, Responses API, Structured Outputs, text-embedding-3-small |
| Backend | Python, FastAPI, Go, WebSockets, Amazon SQS, SNS, EventBridge Scheduler |
| Data | PostgreSQL 16 + pgvector, Redis, Amazon S3 |
| Frontend and mobile | Next.js 15, React, TypeScript, Tailwind CSS, shadcn/ui, React Native, Expo |
| Integrations | CDK Global (Fortellis), Tekion, Xtime, Dealer-FX, wiADVISOR, myKaarma, ADF/XML |
| Infrastructure | AWS ECS Fargate, RDS, ElastiCache, Terraform, GitHub Actions, New Relic, Sentry |
