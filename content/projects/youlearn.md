---
title: "YouLearn"
subtitle: "AI tutor and study platform for students"
slug: "youlearn"
summary: "Built the RAG intake pipeline, the AI tutor with text and voice modes, the multi-provider model router and the AI-generated study tools for YouLearn, an AI tutor that teaches from a student's own course materials."
url: "https://www.youlearn.ai/"
role: "AI Engineer"
company: "YouLearn"
domain: "EdTech / AI tutoring for students"
cover: "/images/projects/youlearn/1-cover.webp"
gallery:
  - src: "/images/projects/youlearn/1-cover.webp"
    caption: "YouLearn: an AI tutor and study platform for students"
  - src: "/images/projects/youlearn/2-journey.webp"
    caption: "Student journey: add material, ask the tutor, then quiz and review"
  - src: "/images/projects/youlearn/3-ai-tutor.webp"
    caption: "AI tutor: answers with references to the exact page, slide or timestamp"
  - src: "/images/projects/youlearn/4-study-tools-mobile.webp"
    caption: "Study tools on mobile: quizzes, FSRS flashcards and lecture recording"
  - src: "/images/projects/youlearn/5-how-it-works.webp"
    caption: "How it works: architecture and measured results"
stack:
  - "Next.js + TypeScript"
  - "React Native (Expo)"
  - "Node.js (Express)"
  - "Vercel AI SDK"
  - "Gemini · Claude · GPT · Grok"
  - "LiveKit Agents"
  - "ElevenLabs Scribe"
  - "PostgreSQL + pgvector"
  - "Python workers"
  - "ts-fsrs"
  - "AWS ECS Fargate"
metrics:
  - value: "92–98%"
    label: "References that support their sentence"
  - value: "85–95%"
    label: "Quiz questions passing checks first try"
  - value: "0.6–1.2 s"
    label: "Median start of a chat answer"
  - value: "30–50%"
    label: "Lower AI cost per active student"
industries:
  - "Exam Preparation and Tutoring"
  - "Colleges, Universities, and Professional Schools"
  - "Elementary and Secondary Schools"
skillAreas:
  - "Retrieval Augmented Generation"
  - "Conversational AI"
skills:
  - "Retrieval Augmented Generation"
  - "Next.js"
  - "React Native"
  - "Expo.io"
  - "Node.js"
  - "Voice AI"
  - "AI Speech-to-Text"
  - "Gemini"
  - "PostgreSQL"
  - "Conversational AI"
---

## Overview

YouLearn is an AI tutor that learns from a student's own course materials. A student uploads lecture slides, a PDF chapter, a YouTube lecture, a web article or a recording of a class, and YouLearn turns it into a personal study system: a tutor that answers with references to the material, summaries and notes, quizzes and practice exams, spaced-repetition flashcards, audio podcasts and a learning path toward the exam. It runs on the web and in native iOS and Android apps, with Free, Pro and Team plans.

The product runs a simple learning loop. The student collects materials in a learning space for a course; YouLearn parses, transcribes and indexes them, keeping the page, slide and timestamp of every passage; the tutor explains by text or voice; quizzes, exams and flashcards test the student on the same material; and spaced repetition and learning paths decide what to review next.

> **The central idea:** every answer is grounded in the student's own material, and every study tool is generated from it.

## The problem

A typical course produces material in many formats, and students spend much of their study time preparing to study instead of learning.

- **Slow manual prep:** writing flashcards and practice questions by hand can take longer than studying.
- **Unwatched recordings:** finding one explanation inside a 90-minute recording takes too long.
- **Untrustworthy AI answers:** chat assistants answer from general knowledge, not the course, and sources are hard to check.

## My role

I worked at YouLearn as an AI engineer and built three areas of the product: the content intake pipeline, the AI tutor (text chat and voice mode), and the AI-generated study tools. YouLearn set the product direction and owned growth, marketing and user research.

## What I built

### Content intake

- An intake pipeline that turns every material into text segments that keep their page, slide or timestamp.
- Gemini 2.5 Flash transcription for scanned pages and handwritten notes, and ElevenLabs Scribe lecture transcription with word timestamps.
- Structure-aware chunking, gemini-embedding-001 vectors in pgvector and PostgreSQL full-text search.

### AI tutor

- Tutor chat that searches only the student's own material and removes any reference not pointing to a passage retrieved in that turn.
- A model router: Gemini 2.5 Flash for chat, Claude Sonnet 4.5 for step-by-step science and math, and GPT-5 mini for quizzes and grading.
- Voice mode on LiveKit Agents: ElevenLabs Scribe v2 Realtime, Gemini 2.5 Flash with the text tutor's retrieval tools, gpt-4o-mini-tts and interruption handling.

### AI-generated study tools

- Section-by-section summaries and key terms, and AI-generated flashcards with FSRS spaced repetition.
- Quiz and exam generation with five question types, answer breakdowns linked to the source passage, and rubric grading for short answers.
- A podcast generator: a two-host script voiced with Gemini 2.5 Flash TTS.

## Results

- **References:** 92–98% of the tutor's references supported the sentence they were attached to.
- **Quiz quality:** 85–95% of generated quiz questions passed the answerability check on the first try.
- **Flashcards:** 70–85% of AI-generated flashcards were kept without edits.
- **Speed:** chat answers started in 0.6–1.2 seconds (median); voice mode replied 0.8–1.5 seconds after the student stopped speaking.
- **Transcription:** lecture word error rate of 5–10%.
- **AI cost:** AI cost per active student 30–50% lower after routing each task to a fitting model, compared with one large model for everything.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Web | Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, AI SDK UI, PDF.js, Tiptap, TanStack Query |
| Mobile | React Native, Expo, Expo Router, expo-sqlite, expo-audio, React Native Firebase, react-native-iap, EAS |
| Backend | Node.js, Express, Drizzle ORM, Zod, Python workers, Amazon SQS |
| AI | Vercel AI SDK, Gemini 2.5 Flash and Pro, Claude Sonnet 4.5, GPT-5 mini, Grok 4 Fast, gemini-embedding-001, LiveKit Agents, ElevenLabs Scribe, gpt-4o-mini-tts, ts-fsrs |
| Data | PostgreSQL + pgvector, Redis, Amazon S3, CloudFront |
| Infrastructure | AWS ECS Fargate, Amazon RDS, Terraform, GitHub Actions, Firebase, Stripe, PostHog, Sentry |
