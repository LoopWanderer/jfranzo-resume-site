---
title: "Aloan"
subtitle: "AI-powered commercial lending origination, underwriting and portfolio monitoring"
slug: "aloan"
summary: "Built the document-AI service, Claude model routing and evaluation pipeline, and the LLM credit-policy and credit-memo features behind a commercial lending product that takes a loan from application to covenant monitoring."
url: "https://aloan.ai/"
role: "AI Engineer"
company: "Aloan"
domain: "FinTech / commercial lending"
cover: "/images/projects/aloan/1-cover.webp"
gallery:
  - src: "/images/projects/aloan/1-cover.webp"
    caption: "Aloan: AI-powered commercial lending, from application to monitoring"
  - src: "/images/projects/aloan/2-journey.webp"
    caption: "User journey: from borrower upload to credit decision"
  - src: "/images/projects/aloan/3-document-ai.webp"
    caption: "Document AI: classified files and extracted facts linked to their source"
  - src: "/images/projects/aloan/4-credit-policy.webp"
    caption: "Credit policy engine: versioned rules evaluated against each deal"
  - src: "/images/projects/aloan/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Java 21 / Spring Boot"
  - "Angular"
  - "Python / FastAPI"
  - "LangChain"
  - "Amazon Bedrock (Claude)"
  - "Amazon Textract"
  - "PostgreSQL + pgvector"
  - "Neo4j AuraDB"
  - "Temporal"
  - "Amazon EKS / Terraform"
metrics:
  - value: "0.97–0.99"
    label: "Field-level F1 on tax returns"
  - value: "5–20 min"
    label: "Full loan package spread"
  - value: "1–3%"
    label: "Extracted fields analysts correct"
  - value: "$2–15"
    label: "AI cost per loan package"
industries:
  - "Commercial Banking"
  - "Credit Unions"
skillAreas:
  - "Natural Language Processing"
  - "MLOps"
skills:
  - "Document Automation"
  - "Natural Language Processing"
  - "Large Language Model"
  - "LangChain"
  - "Optical Character Recognition"
  - "AI Evaluation"
  - "Java"
  - "Spring Boot"
  - "Angular"
  - "Neo4j"
featured: true
order: 2
---

## Overview

Aloan is a commercial lending platform for banks, credit unions and other lenders. It covers the work behind a business loan, from the first borrower application and document collection through financial analysis, credit policy evaluation, approval, closing and covenant monitoring.

The platform combines a lending workflow application with AI document intelligence and a deterministic financial analysis engine. Fragmented borrower documents and manual underwriting tasks become a structured, traceable process, while credit decisions stay with authorized lending professionals.

> **The central idea:** AI reads and organizes the evidence; deterministic software calculates the numbers; policy rules evaluate the requirements; human professionals make the credit decision.

## The problem

A single commercial loan can involve several entities, owners and reporting periods, with evidence spread across tax returns, financial statements, bank statements and other documents.

- **Manual spreading:** figures are re-keyed into spreadsheets, which is slow and error-prone.
- **Untraceable numbers:** reviewers cannot easily see where a value came from.
- **Inconsistent policy checks:** written credit policy is applied by hand, deal by deal.

## My role

I worked as an AI engineer on Aloan's engineering team. I built the AI side of the product: the document-AI service with its model routing and evaluation pipeline, and the LLM features in the credit workflow that turn written policy into rules and draft credit memos. The Aloan team builds the synthetic loan packages, labels the golden sets and reviews extractions; I built the tooling they use for that work.

## What I built

### Document-AI service

- A FastAPI service that reads PDFs with PyMuPDF and Amazon Textract, then classifies each document and extracts financial facts linked to their source page with LangChain.
- Model routing on Amazon Bedrock: Claude Haiku 4.5 for simple fields, Claude Sonnet 4.6 for complex documents, and a retry on Sonnet when Haiku fails validation.
- Golden-set evaluation with field-level F1 and a CI gate that blocks any prompt, schema or model change that lowers quality.

### Credit policy and memo AI

- Policy-to-rule conversion: written credit policy becomes proposed rules that credit staff approve as versioned CEL rules.
- Credit memo generation from approved facts only, with every number checked against stored values.

## Results

- **Extraction accuracy:** field-level F1 of 0.97–0.99 on tax returns and 0.92–0.97 on operating statements.
- **Model routing:** 5–15% of Claude Haiku 4.5 results retried on Claude Sonnet 4.6.
- **Analyst corrections:** analysts correct 1–3% of extracted fields.
- **Spreading time:** a full loan package spread in 5–20 minutes.
- **AI cost:** about $2–15 per loan package.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Angular, Angular Material, NgRx Signal Store, TypeScript |
| Backend | Java 21, Spring Boot 3, Python FastAPI, Pydantic, LangChain |
| AI | Amazon Bedrock (Claude Sonnet 4.6, Claude Haiku 4.5, Titan Embeddings V2), Amazon Textract, PyMuPDF |
| Data | PostgreSQL + pgvector, Neo4j AuraDB, Amazon S3 |
| Workflow | Temporal (Java SDK, Python AI worker) |
| Infrastructure | Amazon EKS, Terraform, Helm, GitLab CI, Argo CD, Datadog |
