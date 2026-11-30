---
title: "Sonant"
subtitle: "AI-powered insurance operations platform"
slug: "sonant"
summary: "Built the real-time Pipecat voice agent with its policy-guarded tools, the fine-tuned GPT-4.1-mini intent and extraction model, and the AI Note Taker post-call pipeline behind Sonant, a voice AI platform for P&C insurance agencies."
url: "https://www.sonant.ai/"
role: "AI Engineer"
company: "Sonant"
domain: "P&C insurance-agency operations / voice AI"
cover: "/images/projects/sonant/1-cover.webp"
gallery:
  - src: "/images/projects/sonant/1-cover.webp"
    caption: "Sonant: AI voice and operations platform for insurance agencies"
  - src: "/images/projects/sonant/2-journey.webp"
    caption: "User journey: how a call flows from greeting to updated records"
  - src: "/images/projects/sonant/3-voice-agent.webp"
    caption: "Real-time voice agent with streaming speech and warm transfer to staff"
  - src: "/images/projects/sonant/4-dashboard-integrations.webp"
    caption: "Agency dashboard with call transcripts, and AMS and calendar integrations"
  - src: "/images/projects/sonant/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "ASP.NET Core / C#"
  - "Semantic Kernel"
  - "Angular"
  - "Python / Pipecat"
  - "Twilio Media Streams"
  - "Deepgram"
  - "OpenAI GPT-4.1-mini (fine-tuned)"
  - "ElevenLabs"
  - "Azure SQL (SQL Server)"
  - "Azure AI Search"
  - "Hangfire + Azure Service Bus"
  - "AKS / Terraform"
metrics:
  - value: "0.9–1.2 s"
    label: "Median time to first audio of a reply"
  - value: "92–97%"
    label: "Intent accuracy, fine-tuned GPT-4.1-mini"
  - value: "~$0.05–0.12"
    label: "Cost per call minute"
  - value: "40–70%"
    label: "Calls completed without staff transfer"
industries:
  - "Insurance Agencies and Brokerages"
skillAreas:
  - "AI Voice Agent Development"
  - "Natural Language Processing"
skills:
  - "AI Voice Agent Development"
  - "Voice AI"
  - "Large Language Model Fine-Tuning"
  - "AI Speech-to-Text"
  - "Twilio API"
  - "OpenAI API"
  - "ASP.NET Core"
  - "C#"
  - "Angular"
  - "Microsoft SQL Server"
---

## Overview

Sonant is an AI-powered voice and operations platform for property and casualty (P&C) insurance agencies. It handles the work around customer phone calls: answering, understanding requests, identifying customers, collecting quote information, scheduling appointments, routing sensitive matters to employees, and documenting each interaction in the agency's existing systems. Its users are agency owners, administrators, producers, customer-service representatives and supervisors.

A caller speaks naturally. The voice agent transcribes and interprets the request, applies agency-specific rules, retrieves permitted customer context and invokes approved tools: it answers with verified information, creates a lead or task, books an appointment, or transfers the caller to an employee. For calls handled by people, the AI Note Taker turns call audio into a transcript, structured summary, extracted fields and an agency activity record.

> **The central idea:** conversation → verified context → authorized action → structured business record → measurable outcome.

## The problem

An insurance agency's phone line carries policy questions, billing, claims and quote requests, often handled by a small group of employees.

- **Missed calls:** calls arrive when employees are busy, and new-business prospects are lost when follow-up is delayed.
- **Manual documentation:** representatives can spend more time writing a call note than resolving the request.
- **Risky automation:** a generic chatbot cannot verify identity, respect insurance boundaries, or confirm an action succeeded.

## My role

I worked at Sonant as an AI engineer and built two parts of its voice AI platform for P&C insurance agencies: the real-time voice agent with its policy-guarded business tools, and the fine-tuned intent model together with the AI Note Taker post-call pipeline. In the fine-tuning process, a named data steward from compliance approves each training dataset version, and an insurance subject-matter expert adjudicates labeling disagreements.

## What I built

### Real-time voice agent and tools

- A Python Pipecat voice service on Twilio Media Streams: Deepgram streaming speech-to-text with PCI redaction, a GPT-4.1-mini planner with function calling, ElevenLabs speech and barge-in handling.
- Typed business tools as Semantic Kernel plugins, guarded by a deterministic policy filter that checks identity, permissions, required fields and escalation rules before any tool runs.
- Warm transfers to staff with a short context briefing, and a fallback to another destination, a callback or a message when no one answers.

### Fine-tuning and AI Note Taker

- A GPT-4.1-mini model fine-tuned for insurance intent classification and policy-field extraction on labeled, de-identified datasets with agency-level splits.
- OpenAI Evals gates against prompted GPT-4.1, and canary releases by agency.
- The AI Note Taker post-call pipeline: transcription, speaker attribution, Presidio redaction, intent and field extraction, structured summaries, quality checks and AMS activities.

## Results

- **Response time:** the caller hears the first audio of a reply a median of 0.9–1.2 seconds after they stop speaking, and 1.5–2.5 seconds at p95.
- **Intent accuracy:** 92–97% for the fine-tuned GPT-4.1-mini, against 88–94% for prompted GPT-4.1 on the same held-out test set.
- **Calls handled by the AI:** 40–70% of calls completed without a transfer to staff.
- **Cost:** about $0.05–0.12 per call minute across telephony, speech and model providers.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Angular, TypeScript, SignalR |
| Backend | ASP.NET Core, C#, Semantic Kernel, Python (Pipecat voice service) |
| Voice & AI | Twilio, Deepgram, OpenAI GPT-4.1-mini (base and fine-tuned), ElevenLabs, Microsoft Presidio, Argilla, OpenAI Evals |
| Data | SQL Server (Azure SQL), Azure AI Search, Redis, Azure Blob Storage |
| Workflow & integrations | Hangfire, Azure Service Bus, Applied Epic, HawkSoft, EZLynx, Google Calendar, Microsoft 365, Calendly, Zapier |
| Infrastructure | AKS, Helm, KEDA, Terraform, Azure DevOps Pipelines |
