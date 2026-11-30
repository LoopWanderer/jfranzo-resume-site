---
title: "Magnetic"
subtitle: "AI-powered tax preparation platform for CPA firms"
slug: "magnetic"
summary: "Built the document-AI pipeline and model gateway, the fine-tuned Qwen2.5-VL extraction model, and its evaluation and release gates behind Magnetic, an AI tax preparation platform for CPA firms."
url: "https://www.magnetictax.com/"
role: "AI Engineer"
company: "Magnetic"
domain: "Vertical AI SaaS for US tax preparation"
cover: "/images/projects/magnetic/1-cover.webp"
gallery:
  - src: "/images/projects/magnetic/1-cover.webp"
    caption: "Magnetic: AI-powered tax preparation for CPA firms"
  - src: "/images/projects/magnetic/2-journey.webp"
    caption: "User journey: from document upload to a reviewed, delivered return"
  - src: "/images/projects/magnetic/3-document-ai.webp"
    caption: "Document AI: tax forms read, routed and extracted into typed facts"
  - src: "/images/projects/magnetic/4-workspace.webp"
    caption: "Review workspace: documents by type, values linked to their source"
  - src: "/images/projects/magnetic/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Python / FastAPI"
  - "PydanticAI"
  - "React + Vite"
  - "Temporal"
  - "PostgreSQL + pgvector"
  - "Azure AI Document Intelligence"
  - "Azure OpenAI"
  - "Qwen2.5-VL-7B + LoRA"
  - "vLLM"
  - "Playwright / pywinauto"
  - "AWS ECS on Fargate"
metrics:
  - value: "99% or higher"
    label: "Field accuracy, clean W-2 and 1099 scans"
  - value: "under 1%"
    label: "Critical fields corrected by reviewers"
  - value: "92–97%"
    label: "Accuracy on K-1 boxes"
  - value: "10–30 points"
    label: "Fine-tuned gain over base model, rare forms"
industries:
  - "Tax Preparation Services"
  - "Offices of Certified Public Accountants"
skillAreas:
  - "Natural Language Processing"
  - "MLOps"
skills:
  - "Document Automation"
  - "Optical Character Recognition"
  - "Multimodal Large Language Model"
  - "Large Language Model Fine-Tuning"
  - "AI Evaluation"
  - "Azure OpenAI"
  - "FastAPI"
  - "React"
  - "Playwright"
  - "PostgreSQL"
---

## Overview

Magnetic is an AI-powered tax preparation platform for CPA firms and professional tax preparation businesses in the United States. A firm creates a taxpayer engagement, uploads the source documents, and receives a prepared draft return for its own tax software. The firm keeps final responsibility for approving, signing and filing the return.

Behind that, Magnetic classifies the documents, extracts structured facts, links each fact to its original source, reconciles duplicates and conflicting values, runs deterministic tax calculations, and enters the return into the firm's tax software. Automated QA compares the prepared return against its evidence, and a professional review workflow lets a qualified reviewer check assumptions, exceptions and calculations before delivery.

> **The central idea:** Magnetic turns fragmented taxpayer documents into a traceable, professionally reviewable tax-return preparation workflow.

## The problem

Tax preparation work is repetitive and document-heavy, and reading a W-2 is not the difficult part: understanding how many documents fit together is.

- **Overlapping documents:** two documents can describe the same transaction, and the system must recognize it.
- **Long-tail layouts:** K-1 statements and brokerage 1099s vary by issuer and create most preparer work.
- **Proof of origin:** every prepared value has to be traceable to where it came from.

## My role

I joined Magnetic as an AI engineer on a small engineering team of four to six engineers. I built two parts of the platform: the document AI pipeline with its model gateway, and the Qwen2.5-VL model I fine-tuned, with its evaluation and release gates. Every return is reviewed by Magnetic's licensed EA/CPA reviewers.

## What I built

### Document AI pipeline

- A model gateway that routes each document to Azure AI Document Intelligence, Azure OpenAI or the fine-tuned Qwen2.5-VL-7B LoRA adapter by form type and firm policy.
- Extraction to typed Pydantic schemas with per-field confidence and an independent second read for low-confidence fields; disagreements become exceptions, not silent choices.

### Fine-tuned model and evaluation

- The Qwen2.5-VL-7B LoRA adapter, fine-tuned on synthetic forms only and served by vLLM on Azure serverless GPUs with canary releases and automatic rollback.
- Release gates on golden sets sliced by form type and issuer, with numeric tie-outs for brokerage and K-1 statements.
- A calibrated LLM-as-judge and red-team cases such as prompt injection hidden in documents.

## Results

- **Field accuracy on W-2s and 1099s:** 99% or higher on clean scans and 97% or higher on phone photos.
- **K-1s:** 92–97% on K-1 boxes and 85–93% on K-1 statement lines.
- **Fine-tuned adapter:** 10–30 points higher than the base model on rare forms.
- **Documents with no exception:** 70–85% of documents passed through with no exception.
- **Reviewer corrections:** reviewers corrected under 1% of critical fields.
- **AI and cloud cost:** about $1–5 per return.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, TypeScript, TanStack Router, TanStack Query, Tailwind CSS, shadcn/ui |
| Backend | Python, FastAPI, Pydantic, SQLAlchemy 2, Temporal, PydanticAI, Redis |
| AI | Azure AI Document Intelligence, Azure OpenAI, Qwen2.5-VL-7B-Instruct + LoRA, vLLM, Hugging Face TRL + PEFT, DeepEval, MLflow |
| Data | Amazon RDS for PostgreSQL + pgvector, Amazon S3 |
| Automation | pywinauto, Playwright, Amazon EC2 Windows instances |
| Infrastructure | AWS ECS on Fargate, Azure Container Apps serverless GPU, Azure Machine Learning, Terraform, GitHub Actions, Cloudflare |
