---
title: "Coursebox"
subtitle: "AI course creation, tutoring and learning-management platform"
slug: "coursebox"
summary: "Built the AI course-generation and editing agent, per-task model routing, the RAG tutor, rubric-based AI grading, and the evaluation and prompt-release pipeline behind Coursebox, an AI-native learning platform."
url: "https://www.coursebox.ai/"
role: "AI Engineer"
company: "Coursebox"
domain: "EdTech / learning management (LMS)"
cover: "/images/projects/coursebox/1-cover.webp"
gallery:
  - src: "/images/projects/coursebox/1-cover.webp"
    caption: "Coursebox: AI course creation, tutoring and learning management"
  - src: "/images/projects/coursebox/2-journey.webp"
    caption: "User journey: from source documents to a published, graded course"
  - src: "/images/projects/coursebox/3-ai-agent.webp"
    caption: "AI editing agent: plans, writes, checks and revises course content"
  - src: "/images/projects/coursebox/4-grading-lms.webp"
    caption: "Rubric-based AI grading with facilitator approval and LMS integrations"
  - src: "/images/projects/coursebox/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Azure OpenAI (GPT-4.1)"
  - "Python / FastAPI"
  - "LlamaIndex"
  - "Pinecone"
  - "NestJS"
  - "PostgreSQL"
  - "Next.js"
  - "React Native (Expo)"
  - "Langfuse + Ragas"
  - "BullMQ + Pub/Sub"
  - "Google Cloud Run / Terraform"
metrics:
  - value: "20–60 s"
    label: "Course outline generation"
  - value: "95%+"
    label: "Tutor answers with source references"
  - value: "under 1 s"
    label: "Tutor time to first token (p50)"
  - value: "0.70+"
    label: "AI grading agreement (Cohen's kappa)"
industries:
  - "Professional and Management Development Training"
  - "Colleges, Universities, and Professional Schools"
skillAreas:
  - "Retrieval Augmented Generation"
  - "AI Agent Development"
skills:
  - "Retrieval Augmented Generation"
  - "AI Agent Development"
  - "LlamaIndex"
  - "Azure OpenAI"
  - "Pinecone"
  - "AI Evaluation"
  - "NestJS"
  - "Next.js"
  - "FastAPI"
  - "React Native"
---

## Overview

Coursebox is an AI-native learning platform that helps educators, independent course creators and organizations turn existing knowledge into structured, interactive training. It combines AI-assisted course creation, conversational course editing, document-grounded tutoring, assessments, learner management, analytics and course commerce in one multi-tenant SaaS product.

Instead of treating AI as a separate chatbot, Coursebox places it throughout the learning lifecycle: it helps an author plan a course, transforms source material into lessons, edits content through structured operations, answers learner questions from approved course knowledge and supports rubric-based assessment. The LMS provides the operational foundation around it: permissions, enrollments, progress, grading, completion, certificates, reporting and payments.

> **The central idea:** AI assists and people remain in control. Courses are stored as sections, lessons and typed content blocks, and generated content is editable, versioned and explicitly published by an authorized user.

## The problem

Creating digital training is fragmented: manuals sit in PDFs, slide decks with subject-matter experts, videos in shared drives and assessments in separate tools.

- **Slow course production:** experts must manually turn knowledge into objectives, lessons, examples and assessments.
- **Limited learner support:** learners need help outside training hours, while instructors answer the same questions repeatedly.
- **Inconsistent assessment:** open-ended work is slow to grade, and feedback varies between reviewers.

## My role

I worked at Coursebox as an AI engineer and built two areas of the product: AI course generation and the editing agent, and the RAG tutor with AI grading and its evaluation pipeline. Product direction and customer relationships belong to Coursebox.

## What I built

### AI course generation and editing agent

- A two-stage course-generation workflow: GPT-4.1 proposes a schema-valid outline, the creator approves or edits it, and only then are lessons, quizzes and activities generated.
- A tool-using editing agent that changes a course only through schema-validated operations on sections, lessons and blocks, never through direct database access.
- Per-task model routing on Azure OpenAI (GPT-4.1 and GPT-4.1-mini), with failover to the same models on the OpenAI API.
- Media and scenario jobs: Gemini images, ElevenLabs narration with Azure AI Speech as fallback, HeyGen presenter videos, and branching role-play scenarios generated as validated graphs.

### RAG tutor and AI lifecycle

- Ingestion with Mistral OCR, heading-aware chunking and Pinecone embeddings, and a grounded tutor with Cohere Rerank 3.5, source references and a GPT-4.1-mini grounding check.
- Rubric-based AI grading for written, file and audio submissions with facilitator review.
- An evaluation and release loop: golden datasets, Ragas and LLM-judge gates, Langfuse tracing, and prompts released by label with a canary step.

## Results

- **Course generation:** an outline in 20–60 seconds, and a full text-only course in 3–10 minutes.
- **Tutor faithfulness:** Ragas faithfulness of 0.85–0.90 or higher (85–90 on the 0–100 scale used in the evaluation gates).
- **Source references:** 95% or more of tutor answers include source references.
- **Tutor speed:** time to first token under 1 second at p50 and under 2 seconds at p95.
- **AI grading:** agreement with facilitators of Cohen's kappa 0.70 or higher.
- **Instructor edits:** instructors edit 20–40% of generated content blocks.
- **AI cost:** about $0.5–2 per text-only course and about $0.005 per tutor answer.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend and mobile | Next.js, React Native (Expo) |
| Backend | NestJS, PostgreSQL (Cloud SQL), Redis, BullMQ, Google Pub/Sub |
| AI | Python FastAPI, LlamaIndex, Azure OpenAI (GPT-4.1, GPT-4.1-mini, text-embedding-3-small), Cohere Rerank 3.5, Mistral OCR, Google Document AI |
| Retrieval and evaluation | Pinecone, Ragas, Langfuse |
| Media | Gemini 2.5 Flash Image, ElevenLabs, Azure AI Speech, HeyGen, Mux |
| Integrations | Stripe, PayPal, Paystack, Shopify, WooCommerce, LTI 1.3, SCORM, xAPI, Zapier, HubSpot |
| Infrastructure | Google Cloud Run, Terraform, GitHub Actions |
