---
title: "Waldo"
subtitle: "AI-powered market intelligence and agentic research platform"
slug: "waldo"
summary: "Built the LangGraph research agents and their evaluation, the enrichment pipeline and fine-tuned post classifier, retrieval and trend analysis, and the MCP server behind Waldo, an AI market intelligence platform for marketing and strategy teams."
url: "https://www.waldo.fyi/"
role: "AI Engineer"
company: "Waldo"
domain: "B2B SaaS / market intelligence"
cover: "/images/projects/waldo/1-cover.webp"
gallery:
  - src: "/images/projects/waldo/1-cover.webp"
    caption: "Waldo: AI-powered market intelligence and agentic research"
  - src: "/images/projects/waldo/2-journey.webp"
    caption: "User journey: ask a question, gather evidence, pitch and monitor"
  - src: "/images/projects/waldo/3-agents.webp"
    caption: "Research agents plan, call typed tools, validate claims and cite sources"
  - src: "/images/projects/waldo/4-mcp.webp"
    caption: "MCP server and REST API: Waldo tools used from ChatGPT or Claude"
  - src: "/images/projects/waldo/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "LangGraph"
  - "LiteLLM (Claude, GPT fallback)"
  - "DSPy"
  - "ModernBERT / BentoML"
  - "Python / FastAPI"
  - "Next.js"
  - "PostgreSQL + pgvector"
  - "OpenSearch"
  - "ClickHouse"
  - "Temporal"
  - "Amazon EKS / Terraform"
metrics:
  - value: "0.70–0.85"
    label: "Macro-F1 of the post classifier"
  - value: "$0.25–0.60"
    label: "Cost per research report"
  - value: "30–90 s"
    label: "p50 report time"
  - value: "95–100%"
    label: "Factual claims with a valid evidence ID"
industries:
  - "Marketing Consulting Services"
  - "Administrative Management and General Management Consulting Services"
skillAreas:
  - "AI Agent Development"
  - "Natural Language Processing"
  - "Data Engineering"
skills:
  - "LangGraph"
  - "AI Agent Development"
  - "Retrieval Augmented Generation"
  - "BERT"
  - "Sentiment Analysis"
  - "Web Scraping"
  - "MCP Server Development"
  - "AI Evaluation"
  - "Next.js"
  - "FastAPI"
---

## Overview

Waldo is an AI-powered market intelligence platform for marketing, strategy, research and agency teams. It helps them understand what is happening across brands, rival brands, audiences, advertising, social conversations and market trends, through four products: Strategize (the Strategy Agent), Pitch, Monitor and Build (a REST API and MCP server).

Instead of relying on manual research across dozens of websites and social platforms, Waldo continuously collects and structures public market data, analyzes it with specialized AI workflows, and turns it into evidence-backed strategic insights. A question runs through a full pipeline rather than a single LLM call: collection, normalization, multimodal enrichment, semantic analysis, historical intelligence, specialized agents, evidence validation and recommendations.

> **The central idea:** Waldo is a data and intelligence platform first, with conversational AI built on top.

## The problem

A strategist may need to check Reddit discussions, social media, rival brands' websites, ad libraries, news, audience reports, past research and internal documents before forming a useful conclusion.

- **Slow research:** a research project takes hours or days.
- **Missed signals:** important market signals are easy to miss in large volumes of social data.
- **Unreliable AI answers:** generated answers can lack reliable evidence.

## My role

I worked at Waldo as an AI engineer, as part of the company's engineering team. I built the research agents, their evaluation and the MCP server, the enrichment pipeline and post classifier, and the retrieval and analysis behind Monitor and Pitch. Waldo sourced the classifier's training data under agreements that permit model training; I built the pipeline that takes it from there. Waldo's research analysts verify labels in Argilla and rate reports, and its strategists write the research golden sets.

## What I built

### Research agents, MCP server and evaluation

- LangGraph research agents: planners split each question into parallel tasks for specialist agents, then a Claim Validator, Strategy Synthesizer and Citation Builder produce the answer.
- The MCP server, so ChatGPT, Claude or custom agents can use Waldo as an intelligence source.
- The Claim Validator removes or rewrites unsupported claims, and DeepEval suites gate every prompt, agent and model change.

### Data pipeline and post classifier

- Reddit, X, YouTube and Meta Ad Library connectors, with whisper-1 transcription and Claude vision analysis for enrichment.
- A fine-tuned ModernBERT multi-label classifier for English posts (sentiment, conversation signals, topics), trained on Claude 3.5 Haiku pre-labels verified by analysts in Argilla.

### Retrieval and analysis for Monitor and Pitch

- Hybrid search on OpenSearch, and UMAP and HDBSCAN theme clustering with an LLM naming each theme.
- LLM trend and change detection for Monitor, called only after deterministic signals show something is moving.
- Pitch document intelligence with structure-aware chunking and pgvector retrieval over customer documents.

## Results

- **Post classifier:** macro-F1 of 0.70–0.85, 3–10 points above Claude 3.5 Haiku labeling.
- **Labeling cost:** under $0.01 per 1,000 posts with the classifier, against $0.40–0.60 with LLM labeling.
- **Volume:** 100,000 to 2 million posts per day.
- **Report time:** p50 of 30–90 seconds and p95 of 2–4 minutes.
- **Claim validation:** 90–95% or more of claims supported after validation.
- **Citation coverage:** 95–100% of factual claims carry a valid evidence ID.
- **Monitor alerts:** 70–85% rated useful.
- **Cost per research report:** $0.25–0.60.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, Zustand, TipTap, Recharts |
| Backend | Python, FastAPI, Pydantic, SQLAlchemy, Temporal, Amazon SQS |
| AI | LangGraph, LiteLLM (Claude Sonnet 4, Claude 3.5 Haiku, GPT-4.1), DSPy, OpenAI text-embedding-3-small and whisper-1, DeepEval, Langfuse |
| ML lifecycle | ModernBERT, Hugging Face Transformers, BentoML, Argilla, MLflow, Evidently |
| Data | Aurora PostgreSQL + pgvector, Amazon OpenSearch Service, ClickHouse Cloud, ElastiCache for Redis, Amazon S3 |
| Infrastructure | Amazon EKS, Karpenter, KEDA, Terraform, GitHub Actions, Argo CD, Argo Rollouts |
