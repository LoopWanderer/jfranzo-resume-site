---
title: "PeopleBot"
subtitle: "AI HR assistant for hiring and HR policy questions"
slug: "peoplebot"
summary: "Built Talent Copilot's LLM job descriptions and evidence-backed resume ratings, the Talentra hiring agent, the LiveKit interview agent and the Policy Hub RAG assistant behind PeopleBot, an AI HR assistant for small and mid-size companies."
url: "https://www.peoplebotapp.com/"
role: "AI Engineer"
company: "PeopleBot"
domain: "HR tech: AI recruiting and HR policy assistance"
cover: "/images/projects/peoplebot/1-cover.webp"
gallery:
  - src: "/images/projects/peoplebot/1-cover.webp"
    caption: "PeopleBot: an AI HR assistant for hiring and HR policy questions"
  - src: "/images/projects/peoplebot/2-journey.webp"
    caption: "User journey: from job brief to a human hiring decision"
  - src: "/images/projects/peoplebot/3-talent-copilot.webp"
    caption: "Talent Copilot: job descriptions and evidence-backed resume evaluation"
  - src: "/images/projects/peoplebot/4-policy-hub.webp"
    caption: "Policy Hub: cited answers from the company's own HR policies"
  - src: "/images/projects/peoplebot/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Ruby on Rails 8 + Hotwire"
  - "PostgreSQL + pgvector"
  - "Amazon Bedrock (Claude)"
  - "Titan Embeddings V2"
  - "Cohere Rerank 3.5"
  - "Solid Queue"
  - "LiveKit Agents"
  - "Merge ATS API"
  - "Slack and Teams bots"
  - "Metabase"
  - "Stripe Billing"
  - "AWS / Kamal"
metrics:
  - value: "85–92%"
    label: "Match scores agreeing with recruiters"
  - value: "60–80%"
    label: "Less screening time per job opening"
  - value: "200–300"
    label: "Resumes scored in under 15 minutes"
  - value: "70–85%"
    label: "Policy questions answered, no escalation"
industries:
  - "Human Resources Consulting Services"
  - "Software Publishers"
skillAreas:
  - "Natural Language Processing"
  - "Retrieval Augmented Generation"
skills:
  - "Natural Language Processing"
  - "Retrieval Augmented Generation"
  - "Claude"
  - "Large Language Model"
  - "Ruby on Rails"
  - "AI Evaluation"
  - "Vector Embedding"
  - "PostgreSQL"
  - "Chatbot Development"
  - "Metabase"
---

## Overview

PeopleBot (public name: PeopleBotApp) is an AI-powered HR assistant for small and mid-size companies. It covers two jobs that usually sit with the same small HR team: hiring (writing job descriptions, screening resumes, matching candidates to requirements, coordinating interviews and preparing recommendations) and answering employee questions about the company's own HR policies, any time, with sources.

It is a multi-tenant SaaS product built from five modules: Talent Copilot, Match Scoring, Recruitment Automation, the Talentra AI Hiring Agent and the Policy Hub, with an Analytics Dashboard across all of them. The core is one Rails 8 application on PostgreSQL, with hosted models on Amazon Bedrock and one small Python service for live interview sessions.

> **The central idea:** the AI prepares, explains and drafts; people decide.

## The problem

HR teams at small and mid-size companies are usually a few people doing many jobs.

- **Inconsistent screening:** an opening can receive hundreds of resumes, and skimming judges the same resume differently.
- **Repeated policy questions:** employees ask the same questions about leave, benefits, remote work and expenses.
- **Real AI risk in hiring:** AI screeners can repeat bias; New York City's Local Law 144 requires yearly bias audits.

## My role

I worked at PeopleBot as an AI engineer and built three areas of the product: Talent Copilot and match scoring, the Talentra hiring agent and the interview agent, and the Policy Hub. PeopleBot's founder set the product direction and ran the customer relationships.

## What I built

### Talent Copilot and match scoring

- A Claude Sonnet 4.5 job description generator that turns a short brief into weighted requirements and flags exclusionary wording.
- Resume parsing with Claude Haiku 4.5 and blind evaluation that removes names, photos, birth dates and graduation years, plus Local Law 144 bias-audit reports.
- Per-requirement ratings by Claude Sonnet 4.5, each quoting resume evidence the backend verifies; code, not the LLM, computes the 0–100 score.

### Talentra and the interview agent

- Talentra, a hiring agent built as schema-validated LLM steps (shortlists, interview kits, invitation drafts, recommendations); anything reaching a candidate or the ATS waits for recruiter approval.
- A LiveKit interview agent on Claude Haiku 4.5 that asks screening questions and never analyzes faces, voices or video.

### Policy Hub

- Retrieval with Titan Text Embeddings V2 in pgvector, PostgreSQL full-text search, reciprocal rank fusion and Cohere Rerank 3.5.
- Claude Haiku 4.5 answers that cite document, section and page; unanswered questions go to HR and sensitive topics to a restricted queue.

## Results

- **Scoring agreement:** match scores agreed with recruiter ratings per requirement 85–92% of the time.
- **Screening time:** 60–80% less screening time per job opening.
- **Batch speed:** 200–300 resumes scored in under 15 minutes.
- **Policy Hub:** 70–85% of policy questions answered with citations and no HR escalation.
- **Fairness:** score differences on counterfactual resume pairs stayed within ±2 points.
- **Talentra drafts:** 60–80% approved with no or minor edits.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Rails views with Hotwire (Turbo, Stimulus), Tailwind CSS, Importmap |
| Backend | Ruby on Rails 8, Solid Queue, Solid Cache, Solid Cable, acts_as_tenant, Pundit |
| AI | Amazon Bedrock (Claude Sonnet 4.5, Claude Haiku 4.5, Titan Text Embeddings V2, Cohere Rerank 3.5, Mistral Large 2 as judge), Amazon Textract |
| Interview agent | Python, LiveKit Agents, LiveKit Cloud, Deepgram Nova-3, Cartesia Sonic 2 |
| Data | PostgreSQL 16 + pgvector, Amazon S3, Metabase |
| Integrations | Merge (Greenhouse, Lever, Workday Recruiting), Slack, Microsoft Teams, Make, Stripe Billing, Amazon SES |
| Infrastructure | AWS (EC2, RDS, Cognito, KMS), Kamal 2, GitHub Actions, Sentry |
