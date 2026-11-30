---
title: "Harvey"
subtitle: "Enterprise legal AI and contract intelligence platform"
slug: "harvey"
summary: "Built the Model Gateway routing, multi-agent contract review, fine-tuned clause classifier and durable agent runtime behind Harvey's enterprise legal AI platform."
url: "https://www.harvey.ai/"
role: "AI Engineer, Model Architecture & Agents"
company: "Harvey"
domain: "Enterprise legal AI"
cover: "/images/projects/harvey/1-cover.webp"
gallery:
  - src: "/images/projects/harvey/1-cover.webp"
    caption: "Harvey: enterprise legal AI and contract intelligence platform"
  - src: "/images/projects/harvey/2-journey.webp"
    caption: "User journey: from a synced data room to cited review and lawyer approval"
  - src: "/images/projects/harvey/3-contract-review.webp"
    caption: "Multi-agent contract review: findings against the firm's playbook"
  - src: "/images/projects/harvey/4-agent-runs.webp"
    caption: "Durable agent runs: step-by-step progress with approval checkpoints"
  - src: "/images/projects/harvey/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Python / FastAPI"
  - "OpenAI Agents SDK"
  - "Azure OpenAI (GPT-5.2, GPT-4.1)"
  - "AWS Bedrock (Claude)"
  - "Vertex AI (Gemini)"
  - "LangSmith"
  - "PostgreSQL"
  - "LanceDB"
  - "Redis"
  - "React / Next.js"
  - "Office.js Word add-in"
  - "Azure AKS"
metrics:
  - value: "90–95%"
    label: "Contract issues found by the agents"
  - value: "90–95%"
    label: "Lower cost per clause (fine-tuned)"
  - value: "15–60 s"
    label: "To switch to a backup model"
  - value: "99.5–99.9%"
    label: "Long agent runs completed"
industries:
  - "Offices of Lawyers"
skillAreas:
  - "AI Agent Development"
  - "MLOps"
  - "Natural Language Processing"
skills:
  - "OpenAI Agents SDK"
  - "AI Agent Development"
  - "Large Language Model Fine-Tuning"
  - "AI Evaluation"
  - "LLM Engineering"
  - "Retrieval Augmented Generation"
  - "Azure OpenAI"
  - "Claude"
  - "FastAPI"
  - "Microsoft Azure"
featured: true
order: 1
---

## Overview

Harvey is an enterprise legal AI platform that helps law firms and in-house legal teams research, review, analyze and draft legal work while keeping source documents, citations, permissions and human review at the center. Lawyers organize work by matter in Spaces, upload or sync thousands of documents into Vault, review contracts against firm playbooks, ask the same questions across thousands of documents in Review Tables, research the law and hand multi-step work to agents.

Under the product, requests are handled by models and agents rather than a single chatbot call. The Assistant agent plans several searches, retrieves and reranks clauses, checks whether the evidence is complete and only then writes an answer with the model the Model Gateway selects, citing the exact document, page, clause and passage. The backend is Python (FastAPI on PostgreSQL), agents run on the OpenAI Agents SDK, long-running work runs on Harvey's internal Job Framework, and the platform runs on Microsoft Azure.

> **The central idea:** the LLM decides what needs to happen; traditional software handles permissions, document edits, tracked changes, database writes and approvals for outbound actions.

## The problem

A single matter can hold contracts, emails and thousands of pages of due-diligence material, which lawyers search, compare and summarize by hand.

- **Slow document review:** locating provisions takes hours, and the effort grows with every document.
- **Repetitive contract analysis:** the same questions are asked across NDAs, MSAs and purchase agreements.
- **Difficult AI governance:** firms must control which AI providers can process a matter and where data is stored.

## My role

I worked at Harvey as an AI engineer on the engineering team, on the model architecture and agents side. I built or owned the Model Gateway's routing rules and provider-policy checks, the Agents SDK model provider, the Vault search and contract review Tool Bundles, the multi-agent contract review, the Review Tables cell-extraction agent, durable agent runs, parts of the Agent Builder runtime, the fine-tuned clause classifier and the evaluation runs for model changes. The wider team built document processing, the LanceDB retrieval storage, Knowledge sources and the LexisNexis integration, connectors, security and identity, infrastructure, Memory and Spaces, and Harvey's post-training research, including Harvey Tenet.

## What I built

### Model Gateway routing

- Routing rules and provider-policy checks that pin a model per capability across Azure OpenAI, AWS Bedrock and Vertex AI.
- Failover to the next permitted model when provider health degrades.
- A custom Agents SDK model provider that sends every agent call through the gateway.

### Multi-agent contract review

- An orchestrator-worker design: a lead agent calls Liability, Assignment, Termination and Confidentiality specialists in parallel and reconciles conflicting edits.
- Fine-tuned classifier labels decide which clauses each specialist sees, keeping contexts small.
- Cross-family verification: GPT-5.2 checks high-risk findings from the Claude Sonnet 4.6 specialists.

### Agent runtime and Tool Bundles

- Vault search and contract review Tool Bundles with their own datasets, evaluators and thresholds.
- Durable agent runs: state is checkpointed every turn, and external actions carry idempotency keys so they never execute twice.
- The Review Tables cell-extraction agent on Gemini 3 Flash with a concurrency limiter, and parts of the Agent Builder runtime.

### Fine-tuned clause classifier and evaluation

- Supervised fine-tuning of GPT-4.1-mini on SEC EDGAR exhibits and lawyer-drafted agreements, with every clause labeled by two lawyers and no customer data.
- A promotion rule (macro-F1 at least that of prompted GPT-4.1, no clause-type regression) and model-change evaluation runs on BigLaw Bench and golden sets.

## Results

- **Clause classifier:** the fine-tuned GPT-4.1-mini reached a macro-F1 of 0.90–0.94 on the held-out test set, 3–6 points above prompted GPT-4.1, at 90–95% lower cost per clause.
- **Contract review:** the multi-agent review found 90–95% of the issues lawyers expected on the contract review set, with a 5–10% false-flag rate.
- **Cross-family verification:** removed 30–50% of false high-risk findings before they reached a lawyer.
- **Gateway failover:** traffic moved to the next permitted model in 15–60 seconds, and 99–99.8% of the affected requests still completed.
- **Durable agent runs:** 99.5–99.9% of long agent runs completed; runs interrupted by a worker crash or a deploy resumed from their last checkpoint, with no external action executed twice.
- **Review Tables:** the cell-extraction agent filled 94–97% of cells correctly against lawyer labels, and the concurrency limiter cut provider throttling errors on large tables by 90–99%.
- **Vault search:** recall@10 of 88–94% on the retrieval set.
- **Lawyer acceptance:** lawyers applied 70–85% of contract review findings in Word, as proposed or after a small edit.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS, TipTap, Server-Sent Events, Office.js Word add-in |
| Backend | Python, FastAPI, Pydantic, SQLAlchemy 2.0, Harvey Job Framework |
| AI engine | OpenAI Agents SDK, Model Gateway, Model Context Protocol, Azure AI Content Safety, LangSmith |
| Models | Claude Opus 4.6 and Sonnet 4.6 (AWS Bedrock), GPT-5.2, GPT-4.1 and fine-tuned GPT-4.1-mini (Azure OpenAI), Gemini 3 Flash (Vertex AI), Voyage AI embeddings and reranking |
| Data | Azure Database for PostgreSQL, LanceDB Enterprise, Redis, Azure Blob Storage |
| Infrastructure | Azure Kubernetes Service, Terraform, Helm, OpenTelemetry, Datadog |
