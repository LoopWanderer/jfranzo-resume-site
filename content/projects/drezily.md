---
title: "Drezily"
subtitle: "AI fashion search and personal stylist platform"
slug: "drezily"
summary: "Built Zily, the conversational shopping and styling agent, plus visual and hybrid search, the recommender, and AI attribute extraction and product matching across 100+ retailers behind Drezily, an AI fashion search and stylist platform."
url: "https://www.drezily.com/"
role: "AI Engineer"
company: "Drezily"
domain: "Fashion e-commerce discovery and personal styling"
cover: "/images/projects/drezily/1-cover.webp"
gallery:
  - src: "/images/projects/drezily/1-cover.webp"
    caption: "Drezily: AI fashion search and personal stylist platform"
  - src: "/images/projects/drezily/2-journey.webp"
    caption: "User journey: from a request or photo to a tracked retailer hand-off"
  - src: "/images/projects/drezily/3-zily-agent.webp"
    caption: "Zily agent: chat-to-shop with real, in-stock products as cards"
  - src: "/images/projects/drezily/4-stylist-search-collections.webp"
    caption: "AI Stylist, Snap with Zily photo search and curated collections"
  - src: "/images/projects/drezily/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Mastra (TypeScript)"
  - "Gemini 2.5 Flash (Vertex AI)"
  - "Marqo-FashionSigLIP + OWLv2"
  - "Elasticsearch (hybrid + k-NN)"
  - "SASRec + XGBoost ranker"
  - "Python / FastAPI"
  - "Next.js + TypeScript"
  - "PostgreSQL"
  - "BigQuery"
  - "Apify (Crawlee + Playwright)"
  - "Firebase Cloud Messaging"
  - "Google Cloud Run"
metrics:
  - value: "100%"
    label: "Zily products that were real catalog items"
  - value: "70–85%"
    label: "Visual search: right item in top 10"
  - value: "90–95%"
    label: "Product attributes extracted correctly"
  - value: "15–30%"
    label: "Feed click-through lift vs. popularity"
industries:
  - "Web Search Portals and All Other Information Services"
skillAreas:
  - "AI Agent Development"
  - "Computer Vision"
  - "Machine Learning"
skills:
  - "AI Agent Development"
  - "Computer Vision"
  - "Recommendation System"
  - "Object Detection"
  - "Gemini"
  - "Web Scraping"
  - "PyTorch"
  - "Next.js"
  - "FastAPI"
  - "Playwright"
---

## Overview

Drezily is an AI fashion search and styling platform for women in the United States. It brings products from 100+ fashion retailers, including Amazon, Bloomingdale's, Macy's, Nordstrom, Revolve, ASOS and Net-a-Porter, into one place, so a shopper can search all of them with one sentence, one photo or one product link. Its AI stylist, Zily, learns the shopper's taste from a short style quiz and from what she saves and clicks, sends a daily Outfit of the Day, plans looks for events and trips, and builds complete outfits from real, in-stock products.

The product is free for shoppers. Drezily earns affiliate commissions when a shopper buys at a retailer, and brands can connect their product feeds directly. The platform runs a loop: collect products, sizes, prices and stock; understand them by tagging fashion attributes; match the same item across stores; personalize search and ranking; hand off to the retailer with a tracked affiliate link; and learn from searches, saves, clicks and commission reports.

> **The central idea:** the LLM chooses filters; the search engine chooses products. Zily never picks products from its own knowledge, so answers stay grounded in real stock and real prices.

## The problem

Online fashion shopping takes too much time and too many decisions; Drezily's founders call it decision fatigue.

- **Keyword search:** shoppers think "a flowy midi dress for a garden wedding"; store search needs exact words.
- **Inspiration comes from images:** a screenshot shows an outfit, but not the brand or where to buy something similar.
- **Thin retailer data:** titles and descriptions miss attributes like fit, fabric, occasion or silhouette.

## My role

I worked at Drezily as an AI engineer and built three areas of the product: Zily, the conversational shopping and styling agent; visual search and personal recommendations; and the AI enrichment of products from 100+ retailers, with attribute extraction and cross-retailer matching. Drezily's founders set the product direction and owned the retailer and brand partnerships.

## What I built

### Zily chat agent

- Zily on Mastra, running Gemini 2.5 Flash with GPT-4.1 mini as the fallback and answering only with real products returned by its tools.
- Zod-typed tools for hybrid, photo and link search, price lookup, style profile, weather and outfit building, with results shown as product cards.
- Guardrails: prompt-injection and moderation checks, and an output check that every product ID in the answer exists in that turn's tool results.
- AI Stylist flows on the same agent: Outfit of the Day tuned to weather, calendar, budget and style profile; event and trip looks; and complete looks filled with hybrid search, with voice input on Google Cloud Speech-to-Text (Chirp 3).

### Visual search and recommendations

- "Snap with Zily": OWLv2 finds garments in a photo or screenshot, Marqo-FashionSigLIP embeds each crop, and Elasticsearch k-NN returns similar products.
- Hybrid search through an Elasticsearch RRF retriever combining BM25 with k-NN.
- A recommender: a SASRec sequential model trained on browsing, wishlist and click sequences, with an XGBoost LambdaMART ranker.

### Product attribute extraction and matching

- Gemini 2.5 Flash attribute extraction: each product's photos and description are tagged with silhouette, neckline, fabric, fit, pattern and occasion.
- Cross-retailer product matching so one item appears once with each store's price.

## Results

- **Zily grounding:** 100% of the products Zily showed on the golden test set were real catalog products, and Zily chose the correct tool in 90–95% of cases.
- **Speed:** product cards on screen in 2–4 seconds (median).
- **Search quality:** NDCG@10 15–30% higher than keyword (BM25) search alone; 2–4% of searches returned no results.
- **Visual search:** the right item in the top 10 results (recall@10) for 70–85% of the labelled screenshot set.
- **Product data:** key attributes extracted correctly 90–95% of the time.
- **Recommendations:** feed click-through 15–30% higher than a popularity baseline in A/B tests.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, Zod |
| Agent and backend | Mastra (Node.js), Python, FastAPI, Pydantic, Drizzle ORM, Firebase Authentication |
| AI and search | Gemini 2.5 Flash, GPT-4.1 mini, Chirp 3, OWLv2, Marqo-FashionSigLIP, Elasticsearch, SASRec (PyTorch, ONNX), XGBoost |
| Data | PostgreSQL (Cloud SQL), BigQuery, Redis, Cloud Storage, Pub/Sub |
| Collection and content | Apify, Crawlee, Playwright, headless WordPress (WPGraphQL) |
| Infrastructure | Google Cloud Run (NVIDIA L4 GPU), Vertex AI, Terraform, GitHub Actions, GA4, Looker Studio |
