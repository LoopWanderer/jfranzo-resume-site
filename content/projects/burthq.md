---
title: "BurtHQ"
subtitle: "AI operations platform for freight brokerage"
slug: "burthq"
summary: "Built the Python AI agents and CrewAI crew, LLM routing and evaluation gates, agent guardrails, and the document-extraction and voice check-call pipelines behind BurtHQ, an AI operations layer that automates routine load work for freight brokers."
url: "https://www.burthq.com/"
role: "AI Engineer"
company: "Burt"
domain: "Freight brokerage / logistics operations"
cover: "/images/projects/burthq/1-cover.webp"
gallery:
  - src: "/images/projects/burthq/1-cover.webp"
    caption: "BurtHQ: AI operations platform for freight brokerage"
  - src: "/images/projects/burthq/2-journey.webp"
    caption: "User journey: from an incoming event to a verified, recorded action"
  - src: "/images/projects/burthq/3-ai-workflows.webp"
    caption: "AI workflows: triggers, agents, rules and actions in a visual builder"
  - src: "/images/projects/burthq/4-agent-runs.webp"
    caption: "Agent runs: step-by-step execution history with approvals"
  - src: "/images/projects/burthq/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Go"
  - "Python / FastAPI"
  - "Temporal"
  - "Kafka (Amazon MSK)"
  - "CrewAI"
  - "LiteLLM"
  - "Claude Sonnet 4.6 / Haiku 4.5"
  - "PostgreSQL + pgvector"
  - "Amazon Textract"
  - "Retell AI"
  - "React + Vite / React Flow"
  - "AWS ECS Fargate / Terraform"
metrics:
  - value: "0.92–0.97"
    label: "Field-level F1, document extraction"
  - value: "70–90%"
    label: "Tracking updates handled automatically"
  - value: "15–30 min"
    label: "Broker work saved per load"
  - value: "$0.50–1.50"
    label: "AI cost per load"
industries:
  - "Freight Transportation Arrangement"
skillAreas:
  - "AI Agent Development"
  - "Natural Language Processing"
skills:
  - "AI Agent Development"
  - "Agentic Workflows"
  - "CrewAI"
  - "Golang"
  - "FastAPI"
  - "Document Automation"
  - "Apache Kafka"
  - "Claude API"
  - "React"
  - "PostgreSQL"
---

## Overview

BurtHQ is an AI-powered operations platform for freight brokers and logistics teams. It automates repetitive work across the shipment lifecycle by connecting email, transportation management systems (TMS), tracking providers, rate and capacity sources, documents, phone workflows and web portals. The work described here covers broker-side operations; carrier-side workflows are outside its scope.

Instead of asking teams to replace the systems they already use, BurtHQ works as an automation layer on top of them. It receives operational events, understands the shipment context, follows customer-specific procedures, performs authorized actions and escalates exceptions to people. It combines a visual workflow builder, specialized AI agents, durable workflow orchestration, integrations, document intelligence and a human-review interface.

> **The central idea:** AI interprets and recommends. Deterministic rules validate. Authorized tools execute. Humans control sensitive decisions.

## The problem

Freight operations involve many small, time-sensitive tasks: a load may generate emails, calls, tracking updates, rate confirmations and bills of lading across several systems.

- **Repetitive manual work:** staff spend time reading messages, copying data and checking tracking.
- **Inconsistent procedures:** different customers and facilities have different rules, schedules and escalation requirements.
- **Automation risk:** uncontrolled AI actions can create incorrect updates, duplicate messages or unauthorized changes.

## My role

I worked at Burt as an AI engineer and built the AI side of the product in three areas: the AI service and agents, the policy and approval layer that limits what the agents may do, and the document and voice pipelines. I also made the main AI architecture decisions, from the boundary between the Go core and the Python AI service to the model routing. Burt's co-founders set the product direction and run customer onboarding and customer relationships.

## What I built

### AI service and agents

- Narrow single-call agents in a Python FastAPI service that returns only typed proposals, routed through LiteLLM: Claude Sonnet 4.6 drafts and negotiates, Claude Haiku 4.5 extracts and classifies.
- A two-agent CrewAI crew (Carrier Sourcing → Rate Negotiation) for covering a load, with step limits.
- Tenant-scoped SOP retrieval in pgvector, and Braintrust evaluations that gate pull requests and workflow publication.

### Agent policy and approval layer

- Guardrails outside the model: allowlisted tools, permission checks, approvals bound to the exact action payload, idempotent external writes and read-back verification.
- A hard rate ceiling on the CrewAI crew: a check in code blocks any offer above the load's max buy rate.

### Document and voice AI

- A document pipeline: Amazon Textract for word-level provenance, Claude Haiku 4.5 to map it to freight fields, and a Claude Sonnet 4.6 vision fallback for poor scans.
- Carrier check calls on Retell AI, with in-call functions on the Go core.

## Results

- **Document extraction:** field-level F1 of 0.92–0.97 on rate confirmations and bills of lading.
- **Check calls:** 50–75% of placed check calls finished with a structured result and no human transfer.
- **Tracking:** 70–90% of tracking updates handled automatically.
- **Broker time:** 15–30 minutes of broker work saved per load.
- **Draft approval:** 60–80% of agent drafts approved without edits.
- **AI cost:** about $0.50–1.50 per load.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, TypeScript, TanStack Router, TanStack Query, React Flow |
| Backend | Go (chi, pgx, sqlc), Python, FastAPI, Pydantic |
| Workflow and events | Temporal (Go SDK, Python AI worker), Kafka (Amazon MSK) |
| AI | CrewAI, LiteLLM, Claude Sonnet 4.6, Claude Haiku 4.5, Amazon Textract, Braintrust |
| Integrations | McLeod, Turvo, DAT, Truckstop, Samsara, Motive, MacroPoint, EDI, QuickBooks Online, Retell AI, Twilio, Playwright |
| Data | PostgreSQL + pgvector, Redis, Amazon S3 |
| Infrastructure | AWS ECS Fargate, RDS, Cognito, Terraform, GitHub Actions, OpenTelemetry, Datadog |
