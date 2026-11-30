---
title: "RentPad AI"
subtitle: "AI property manager for self-managing landlords"
slug: "rentpad-ai"
summary: "Built the Claude task engine that drafts tenant replies and rent follow-up, its owner controls and evaluation harness, and AI maintenance triage behind RentPad AI, an AI property manager for self-managing landlords."
url: "https://rentpadai.com/"
role: "AI Engineer"
company: "RentPad"
domain: "PropTech / residential property management"
cover: "/images/projects/rentpad-ai/1-cover.webp"
gallery:
  - src: "/images/projects/rentpad-ai/1-cover.webp"
    caption: "RentPad AI: an AI property manager for self-managing landlords"
  - src: "/images/projects/rentpad-ai/2-journey.webp"
    caption: "User journey: rent paid online, AI follow-up, owner approval, money tracked"
  - src: "/images/projects/rentpad-ai/3-ai-property-manager.webp"
    caption: "AI property manager: tenant replies and rent follow-up under owner control"
  - src: "/images/projects/rentpad-ai/4-maintenance.webp"
    caption: "Maintenance: from a tenant's request and photos to a completed job"
  - src: "/images/projects/rentpad-ai/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Ruby on Rails 8"
  - "Claude Sonnet 4.5 / Haiku 4.5"
  - "React + Vite"
  - "Flutter"
  - "Supabase (PostgreSQL)"
  - "Sidekiq + Redis"
  - "Socket.IO"
  - "Stripe Connect"
  - "QuickBooks Online"
  - "Twilio"
  - "Firebase"
  - "Agora"
metrics:
  - value: "70–90%"
    label: "AI drafts approved, no or minor edits"
  - value: "Under 2 min"
    label: "Average first reply to tenants"
  - value: "5–10 hours"
    label: "Saved per owner per week"
  - value: "15–30%"
    label: "More late payments recovered in 7 days"
industries:
  - "Lessors of Residential Buildings and Dwellings"
  - "Residential Property Managers"
skillAreas:
  - "AI Agent Development"
  - "Conversational AI"
skills:
  - "AI Agent Development"
  - "Claude"
  - "Anthropic API"
  - "Ruby on Rails"
  - "React"
  - "Flutter"
  - "Stripe API"
  - "Payment Processing"
  - "Supabase"
  - "Twilio"
---

## Overview

RentPad is an AI property manager for self-managing landlords and owner-operators, built to "automate rent follow-up, maintenance coordination, and portfolio reporting from one command center." Most small landlords run their rentals next to a full-time job, with rent in one app, repairs in text threads, leases in email attachments and books rebuilt in a spreadsheet at tax time.

RentPad puts these jobs in one system and adds an AI layer that keeps routine work moving: tenants pay rent online, messages and maintenance requests reach one inbox where the AI drafts or sends replies, requests become prioritized work orders, and payments flow into the ledger and QuickBooks. The owner picks how much the AI may do alone, approves sensitive actions and can see every step in the run log.

> **The central idea:** RentPad calls it "Operator in the loop": automation should "reduce busywork without making decisions invisible, especially in payments, communication, and maintenance."

## The problem

A landlord with five or fifty units does the same work as a property management company, but without staff.

- **Follow-up depends on memory:** rent reminders, renewal letters and vendor check-ins only happen if the owner remembers.
- **Messages arrive everywhere:** a routine question and an emergency arrive in the same stream.
- **Maintenance is a long chain:** diagnosing, finding a vendor, scheduling and paying can take a dozen messages.

## My role

I worked at RentPad as an AI engineer and built two areas of the product: the AI property manager that answers tenants and runs rent follow-up, and AI maintenance triage. RentPad's founders set the product direction and own the customer relationships.

## What I built

### AI property manager

- A task engine on Claude Sonnet 4.5 and Claude Haiku 4.5 that watches each portfolio and drafts tenant replies, rent reminders, overdue notices and renewal outreach.
- Owner modes from draft-only to automatic for safe work, and a risk policy in Ruby, not a prompt, that always holds vendor dispatch, emergencies and legal messages for approval.
- Drafts grounded in a JSON facts block with deterministic checks against the ledger and lease, and an evaluation harness that gates every prompt or model change.
- The "Hey RentPad" chat and voice assistant that answers portfolio questions through read-only tools.

### Maintenance triage

- Claude reads the tenant's description and up to six photos and returns category, urgency, safety flags and a work-order draft as strict JSON.
- An emergency path that combines a keyword rule list with a Haiku classifier and sends fixed, reviewed safety instructions instead of model-written text.

## Results

- **AI drafts:** owners approved 70–90% of AI drafts with no or minor edits.
- **Tenant questions:** 40–70% of routine tenant questions were handled without the owner.
- **Response time:** first reply to tenants in under 2 minutes on average, down from hours.
- **Maintenance triage:** 100% recall on the emergency test set; category and urgency correct 90–95% of the time.
- **Owner time:** 5–10 hours saved per owner per week.
- **Late rent:** 15–30% more late payments recovered within 7 days.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, TypeScript, Vite, Redux Toolkit, Ant Design, Tailwind CSS, Apache ECharts |
| Mobile | Flutter, Dart, Riverpod, Firebase Auth and Cloud Messaging, flutter_stripe |
| Backend | Ruby on Rails 8 (API), Sidekiq, Redis, Pundit, Node.js Socket.IO service |
| AI | Claude Sonnet 4.5, Claude Haiku 4.5 (Anthropic API), tool use, PDF and image input, RSpec-based evaluation harness |
| Data | Supabase PostgreSQL and Storage |
| Integrations | Stripe Connect, QuickBooks Online, Twilio, Thumbtack, August, Yale, Schlage, Agora, Zapier, Retool |
| Infrastructure | Railway, Supabase, Cloudflare, GitHub Actions, Sentry, PostHog |
