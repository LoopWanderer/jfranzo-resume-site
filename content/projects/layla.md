---
title: "Layla"
subtitle: "AI-powered travel planning and booking platform"
slug: "layla"
summary: "Built the planner and booking agents with their tools and guardrails, model routing, JSON Patch trip editing by the AI, and the AI evaluation pipeline behind Layla's AI travel agent."
url: "https://layla.ai/"
role: "AI Engineer"
company: "Layla"
domain: "Travel planning & booking"
cover: "/images/projects/layla/1-cover.webp"
gallery:
  - src: "/images/projects/layla/1-cover.webp"
    caption: "Layla: an AI travel agent for planning and booking trips"
  - src: "/images/projects/layla/2-journey.webp"
    caption: "User journey: from a trip request to an advisor-checked booking"
  - src: "/images/projects/layla/3-ai-planner.webp"
    caption: "AI planner: a day-by-day itinerary built and edited in conversation"
  - src: "/images/projects/layla/4-booking.webp"
    caption: "Booking: live prices confirmed by the traveler and approved by an advisor"
  - src: "/images/projects/layla/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "OpenAI Agents SDK"
  - "GPT-4.1 / GPT-4.1 mini"
  - "Claude Sonnet 4"
  - "Gemini 2.5 Flash"
  - "Node.js / Express"
  - "TypeScript + Zod"
  - "MongoDB Atlas + Vector Search"
  - "Redis + BullMQ"
  - "Langfuse"
  - "Next.js"
  - "Flutter"
  - "GCP Cloud Run"
metrics:
  - value: "95–98%"
    label: "Agent tool calls correct on eval sets"
  - value: "97–99%"
    label: "Edits that changed only what was asked"
  - value: "70–80%"
    label: "Lower model cost on simple edits"
  - value: "0"
    label: "Unsourced prices shown to travelers"
industries:
  - "Travel Agencies"
skillAreas:
  - "AI Agent Development"
  - "Conversational AI"
skills:
  - "OpenAI Agents SDK"
  - "AI Agent Development"
  - "Conversational AI"
  - "AI Evaluation"
  - "Node.js"
  - "TypeScript"
  - "MongoDB"
  - "API Integration"
  - "Claude"
  - "Gemini"
---

## Overview

Layla is an AI travel agent, based in Berlin and now part of Expedia Group, that turns natural-language travel requests into structured, personalized and bookable itineraries. The AI plans the trip with live prices; when the traveler is ready to book, a human travel advisor checks every detail, completes the booking and stays in touch with the traveler on WhatsApp.

A traveler simply describes the trip, such as a 10-day honeymoon in Japan from Miami under $7,000. Layla extracts the constraints and preferences, searches real travel inventory, builds a multi-city route, selects hotels and experiences, organizes activities geographically, calculates the cost and builds a day-by-day itinerary. Follow-up requests like "Spend one less night in Tokyo" update only the affected parts of the trip while preserving the rest.

> **The central idea:** the AI understands the traveler and plans the experience. The application owns the trip. Verified services own the facts. A human advisor confirms every booking.

## The problem

Travel planning is highly fragmented, and traditional travel search is good at filtering inventory but does not fully understand conversational intent.

- **Assistants invent facts:** general-purpose AI assistants may generate outdated or unverified prices, availability or opening hours.
- **Unstable regeneration:** regenerating an entire itinerary after every message creates unpredictable changes.
- **Unrealistic daily plans:** activities may be geographically inefficient or scheduled while attractions are closed.

## My role

I worked as an AI engineer on Layla's trip-planning and booking platform. I owned three areas: the agent and tool layer, the JSON Patch flow through which the AI edits the structured trip, and the AI evaluation pipeline.

## What I built

### Agents and tools

- Planner and booking agents on the OpenAI Agents SDK, with GPT-4.1 for the agents and GPT-4.1 mini for intent routing and simple edits.
- Zod-typed tools that return invalid calls as errors, and an output guardrail rejecting any price or availability not backed by a tool result.
- Booking tools pause the run until the traveler confirms and a travel advisor approves, keeping payment details out of the model's context.

### AI trip editing

- JSON Patch (RFC 6902) edits, so a change recomputes only the affected dates, hotels, activities and budget.
- Every generated patch is validated before a city or day is sent, so the traveler never sees a failed plan.

### AI evaluation

- Langfuse datasets per capability with recorded supplier responses, so every run is reproducible.
- Deterministic validators for tool calls, schedule feasibility, price grounding and edit stability, and a Claude Sonnet 4 judge for subjective dimensions, calibrated against travel-expert labels.
- Pull-request and release gates, and weekly triage that turns production failures into dataset cases.

## Results

- **Tool calls:** 95–98% of agent tool calls were correct on the evaluation datasets; 90–95% of full booking-flow sequences were correct end to end.
- **Grounded prices:** no price or availability statement without a supplier source reached a traveler; the output guardrail stopped one in 0.3–1% of agent runs before it was shown.
- **Schedule feasibility:** 85–95% of itineraries passed schedule validation on the first pass; every itinerary shown to a traveler had passed.
- **Edit stability:** 97–99% of conversational edits changed only the trip components the request targeted.
- **Edit success:** 95–97% of edits applied on the first try, and 98–99.5% after the single retry on GPT-4.1.
- **Speed:** the first validated patch of a new trip streamed in 3–8 seconds (p50); a full 10-day multi-city itinerary completed in 30–60 seconds (p50).
- **Model cost:** routing simple edits to GPT-4.1 mini cut their model cost by 70–80% compared with GPT-4.1.
- **LLM judge:** agreed with travel-expert labels on 85–92% of rubric scores on the calibration set.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js on Vercel, React, TypeScript, Tailwind CSS, shadcn/ui, Zustand, Mapbox GL JS |
| Mobile | Flutter (Dart), Mapbox Maps SDK, Firebase Authentication and Cloud Messaging |
| Backend and data | Node.js, Express, `ws` WebSockets, Zod, JSON Patch, MongoDB Atlas + Vector Search, Redis, BullMQ |
| AI | OpenAI Agents SDK, GPT-4.1, GPT-4.1 mini, Claude Sonnet 4 and Gemini 2.5 Flash on Vertex AI, Langfuse |
| Travel APIs | Skyscanner, Booking.com Demand API, Viator, Google Places, Mapbox, NAVITIME, Open-Meteo, Sherpa° |
| Infrastructure | GCP Cloud Run, Memorystore, Cloud Storage, Pulumi, GitHub Actions, Sentry, OpenTelemetry |
