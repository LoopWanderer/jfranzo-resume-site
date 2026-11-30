---
title: "Zeplyn"
subtitle: "AI-powered wealth-management operations platform"
slug: "zeplyn"
summary: "Built the meeting transcription and note-extraction pipeline, the LangGraph agents with hybrid retrieval and model routing, and the AI evaluation tooling for Zeplyn, an AI operations platform for financial advisory firms."
url: "https://www.zeplyn.ai/"
role: "AI Engineer"
company: "Zeplyn"
domain: "Wealth management / advisory operations"
cover: "/images/projects/zeplyn/1-cover.webp"
gallery:
  - src: "/images/projects/zeplyn/1-cover.webp"
    caption: "Zeplyn: AI-powered operations platform for wealth management"
  - src: "/images/projects/zeplyn/2-journey.webp"
    caption: "User journey: meeting prep, consent, AI notes, then approve and sync"
  - src: "/images/projects/zeplyn/3-meeting-ai.webp"
    caption: "Meeting AI: transcription, structured notes and facts for advisor review"
  - src: "/images/projects/zeplyn/4-agents-schwab.webp"
    caption: "Agents prepare a Schwab account opening; the advisor approves it"
  - src: "/images/projects/zeplyn/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Python / FastAPI"
  - "Next.js + TypeScript"
  - "React Native (Expo)"
  - "LangGraph"
  - "LiteLLM (GPT-5.4, Claude fallback)"
  - "Deepgram Nova-3"
  - "PostgreSQL + pgvector"
  - "Temporal"
  - "LangSmith"
  - "Amazon ECS / Terraform"
metrics:
  - value: "1–3 min"
    label: "Notes ready after a one-hour meeting"
  - value: "≤10%"
    label: "Draft words advisors change"
  - value: "90%+"
    label: "Key financial terms recognized correctly"
  - value: "30–60 min"
    label: "Advisor time saved per meeting"
industries:
  - "Portfolio Management and Investment Advice"
skillAreas:
  - "AI Agent Development"
  - "Natural Language Processing"
skills:
  - "LangGraph"
  - "AI Agent Development"
  - "Automatic Speech Recognition"
  - "Retrieval Augmented Generation"
  - "CRM Automation"
  - "Salesforce CRM"
  - "AI Evaluation"
  - "FastAPI"
  - "Next.js"
  - "React Native"
---

## Overview

Zeplyn is an AI-powered wealth-management operations platform for financial advisory firms. It serves advisors, client service associates, operations and compliance teams, administrators and firm leadership, and brings together client intelligence, meeting capture, document understanding, AI-assisted research, meeting preparation, tasks, workflow automation and firm-level insights.

Rather than acting as a standalone transcription tool or a generic chatbot, Zeplyn connects AI reasoning to structured business data and controlled actions across the systems a firm already uses: CRMs, portfolio platforms, the custodian, email, calendars, meetings and phone. Client conversations and disconnected financial data become source-backed records, tasks and drafts that advisors review and approve.

> **The central idea:** AI interprets information and prepares work; deterministic software, explicit permissions and human approval govern consequential actions.

## The problem

Preparing for a client meeting can mean opening a CRM, a portfolio platform, an inbox and previous meeting notes, and afterwards someone has to write a summary and update the CRM.

- **Scattered client information:** no single, consistent view of a client and household.
- **Manual preparation:** advisors assemble context by hand before every meeting.
- **Repeated data entry:** meeting outcomes are re-keyed into the CRM, leaving records inconsistent.

## My role

I worked at Zeplyn as an AI engineer and built three areas of the product: the meeting transcription and notes pipeline; the AI agents and their retrieval; and model routing with the AI evaluation lifecycle. Product direction and customer relationships are Zeplyn's, and Zeplyn's advisor and compliance experts label the evaluation datasets; I built the tooling they use for that work.

## What I built

### Meeting transcription and notes

- Deepgram Nova-3 transcription, chosen over gpt-4o-transcribe on finance vocabulary, with a keyterm list built per meeting from household positions and participant names.
- Notes and fact extraction against typed schemas for advisor review; audio is deleted as soon as the transcript is stored.
- A deterministic normalizer that links tickers and fund names in the transcript to security identifiers from the household's positions.

### Agents and retrieval

- LangGraph agents for client research, meeting preparation, document analysis, CRM drafts and advisor coaching, with typed tools, schema-validated outputs and source references for every material claim.
- Hybrid retrieval (structured SQL, full-text and pgvector semantic search) with permission filters applied before any data reaches the model.

### Model routing and AI lifecycle

- Model routing through LiteLLM: GPT-5.4 and GPT-5.4 mini as primary models and Claude Sonnet 4.6 and Claude Haiku 4.5 as fallback, chosen on note quality and compliance language.
- LangSmith datasets and compliance evaluations, CI release gates, PII-redacted production tracing and advisor-edit feedback.

## Results

- **Notes turnaround:** meeting notes ready 1–3 minutes after a one-hour meeting ends.
- **Note quality:** advisors change 10% or less of the words in a draft before approving it.
- **Finance terms:** 90% or more of key financial terms recognized correctly in transcripts.
- **Time saved:** 30–60 minutes of advisor time saved per meeting.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Web | Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, Zod |
| Mobile | React Native, Expo, Expo Router, expo-audio, EAS Build and Update |
| Backend | Python 3.12, FastAPI, Pydantic v2, SQLAlchemy 2, Temporal, Amazon EventBridge, Amazon SQS |
| AI | LangGraph, LiteLLM, GPT-5.4 and GPT-5.4 mini, Claude Sonnet 4.6 and Claude Haiku 4.5, text-embedding-3-small, Deepgram Nova-3, Amazon Textract, LangSmith, GrowthBook |
| Data | PostgreSQL + pgvector, Redis, Amazon S3 with Object Lock, AWS KMS |
| Infrastructure | Amazon ECS Fargate, Terraform, GitHub Actions, WorkOS, Datadog, Sentry |
