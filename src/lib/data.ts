export const personal = {
  name: "James Franzo",
  title: "Senior AI Engineer",
  tagline: "Generative AI · Agentic AI · RAG · Computer Vision · MLOps · Full-Stack",
  location: "Pensacola, FL",
  email: "jfranzo144@gmail.com",
  phone: "(850) 943-1100",
  linkedin: "https://www.linkedin.com/in/james-franzo-a57a33344/",
  github: "https://github.com/LoopWanderer",
  domain: "jfranzo.com",
  // Clean URL of the resume PDF, built by `npm run resume:pdf`.
  resumePdf: "/James-Franzo-Resume.pdf",
  summary:
    "Senior AI Engineer with 8+ years taking AI products from research and prototype to production, with 40 production AI projects delivered across property, legal, lending, healthcare, retail, and media. Core expertise in generative AI and LLM applications (AI agents and multi-agent workflows, RAG, fine-tuning, and conversational and voice AI), plus computer vision, NLP, and the MLOps/LLMOps that keeps them reliable in production: evaluation, model serving, monitoring, and guardrails.",
  heroLines: [
    "I build AI systems that ship, not just demos.",
    "8+ years turning research into production — agents, RAG, and vision at scale.",
  ],
};

// Name the resume is saved under, so it stands out in a recruiter's Downloads
// folder: "James-Franzo-Resume (Senior AI Engineer, Remote or Pensacola FL).pdf".
// Set by the Download button's `download` attribute (a static host can't send a
// Content-Disposition header, so opening the PDF in the browser keeps its URL name).
// Windows forbids / \ : * ? " < > | in filenames, so keep them out of the title.
export const resumeDownloadName = `${personal.name.replace(/ /g, "-")}-Resume (${
  personal.title
}, Remote or ${personal.location.replace(/,/g, "")}).pdf`;

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Generative AI & LLMs",
    skills: [
      "RAG",
      "Fine-Tuning (LoRA, QLoRA, PEFT)",
      "Prompt Engineering",
      "Document AI & OCR",
      "Multimodal AI",
    ],
  },
  {
    category: "LLM Platforms",
    skills: [
      "OpenAI",
      "Anthropic Claude",
      "Google Gemini",
      "Azure OpenAI",
      "Amazon Bedrock",
      "Open-Weight Models (Llama, Qwen, Mistral)",
    ],
  },
  {
    category: "Agents & Orchestration",
    skills: [
      "Agentic AI",
      "Multi-Agent Workflows",
      "Tool Calling & MCP",
      "LangGraph",
      "LangChain",
      "LlamaIndex",
      "CrewAI",
      "AutoGen",
    ],
  },
  {
    category: "Voice & Conversational AI",
    skills: [
      "Voice Agents",
      "Speech-to-Text (Deepgram, Whisper)",
      "Text-to-Speech (ElevenLabs)",
      "LiveKit",
      "Twilio",
    ],
  },
  {
    category: "Computer Vision & Generative Media",
    skills: [
      "Object Detection (YOLO)",
      "Semantic Segmentation",
      "3D Reconstruction",
      "Diffusion Models (SD, FLUX, ControlNet)",
      "GANs & Image Translation",
      "HDR Fusion",
      "Edge AI (Jetson, TensorRT)",
    ],
  },
  {
    category: "Deep Learning & ML",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "scikit-learn",
      "XGBoost / CatBoost",
      "Recommendation Systems",
      "Forecasting",
    ],
  },
  {
    category: "MLOps / LLMOps",
    skills: [
      "ML Pipelines",
      "Model Serving (vLLM, Triton, ONNX)",
      "MLflow",
      "W&B",
      "LLM Evals (LangSmith, Langfuse, Ragas)",
      "Guardrails & Responsible AI",
      "Observability (OpenTelemetry)",
      "CI/CD for AI",
    ],
  },
  {
    category: "Data & Retrieval",
    skills: [
      "PostgreSQL + pgvector",
      "Redis",
      "OpenSearch",
      "Pinecone",
      "Qdrant",
      "MongoDB",
      "Kafka",
      "Airflow / ETL",
    ],
  },
  {
    category: "Languages",
    skills: [
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "Go",
      "Java",
      "Kotlin",
      "C#",
      "Ruby",
      "PHP",
      "Dart",
    ],
  },
  {
    category: "Web & Mobile",
    skills: [
      "FastAPI",
      "Django",
      "Node.js / NestJS",
      "React",
      "Next.js",
      "React Native",
      "Flutter",
    ],
  },
  {
    category: "Cloud & Infrastructure",
    skills: ["AWS", "GCP", "Azure", "Kubernetes", "Docker", "Terraform", "Serverless"],
  },
  {
    category: "AI Dev Tools",
    skills: ["Claude Code", "Cursor", "UX Pilot"],
  },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Lead AI Engineer – Agentic AI & LLMOps",
    company: "Belitsoft",
    period: "Jun 2024 – Aug 2026",
    location: "Remote · Alexandria, VA",
    summary:
      "Led agentic AI and LLMOps initiatives, architecting multi-agent systems and vertical AI products end-to-end for enterprise clients.",
    highlights: [
      "Architected multi-agent AI workflows (LangChain, AutoGen, CrewAI) — autonomous task decomposition, tool use, and orchestration across enterprise pipelines.",
      "Built vertical AI products end-to-end: domain-specific RAG pipelines, vector retrieval, and fine-tuned models (LoRA/PEFT) for industry-specific tasks.",
      "Deployed LLMOps infrastructure — model versioning, prompt evaluation, A/B testing, observability, and CI/CD for continuous model improvement.",
      "Implemented Responsible AI practices — output evaluation, bias monitoring, hallucination detection, and safety guardrails for enterprise deployments.",
      "Delivered full-stack AI apps (FastAPI, React/Next.js); leveraged Claude Code & Cursor for accelerated delivery.",
    ],
    stack: ["LangChain", "AutoGen", "CrewAI", "FastAPI", "Next.js", "LoRA/PEFT"],
  },
  {
    role: "AI Engineer – LLMs, RAG & Document Intelligence",
    company: "Harvey",
    period: "Jun 2022 – May 2024",
    location: "Remote · San Francisco, CA",
    summary:
      "Built the RAG and document-intelligence systems behind Harvey's cited legal answers, grounding every response in the matter's own documents.",
    highlights: [
      "Built the legal RAG pipeline behind document Q&A: semantic chunking that follows document structure, dense retrieval and re-ranking, reaching 88–94% recall@10.",
      "Shipped cited answers that link to the exact document, page and passage, and say so when retrieval finds no support instead of guessing.",
      "Built contract analysis and information extraction across PDFs, tables and scanned forms, checking agreements clause by clause against a firm's playbook.",
      "Fine-tuned GPT-3.5 Turbo as a clause classifier (macro-F1 0.90–0.94), scoring 3–6 points above prompted GPT-4 at 90–95% lower cost per clause.",
      "Ran evaluations on lawyer-labeled golden sets for every model and prompt change, tracking retrieval recall, citation accuracy and hallucination rate.",
    ],
    stack: [
      "RAG",
      "Azure OpenAI",
      "LLM Fine-Tuning",
      "Prompt Engineering",
      "LLM Evaluation",
      "FastAPI",
    ],
  },
  {
    role: "AI Engineer – Computer Vision",
    company: "Hover",
    period: "Oct 2018 – May 2022",
    location: "On-site · San Francisco, CA",
    summary:
      "Worked on the computer vision, 3D reconstruction and generative models behind Hover's phone-to-3D property platform, and the GPU serving that runs them in production.",
    highlights: [
      "Improved COLMAP 3D reconstruction with learned monocular depth (MiDaS, DPT) and built the measurement engine, reaching a 1–2% median roof-area error against laser-measured homes.",
      "Fine-tuned DeepLabv3+ to segment roof facets, walls, windows and trim (facet IoU 0.85–0.92), and built an HDR fusion model for facades in harsh light.",
      "Built design previews with GAN image translation (SPADE), conditioned on segmentation masks so only materials change, plus damage-detection suggestions that inspectors confirm or reject.",
      "Researched diffusion models (SR3, Palette) for enhancing low-quality smartphone captures.",
      "Built the retraining loop with slice-level release gates, and served models on NVIDIA Triton (TensorRT) with canary releases, handling 3,000–10,000 captures a day.",
    ],
    stack: [
      "PyTorch",
      "TensorFlow",
      "Segmentation",
      "3D Reconstruction",
      "GANs",
      "NVIDIA Triton",
    ],
  },
];

export const education = [
  {
    degree: "B.S. Computer Science",
    school: "James Madison University",
    period: "2012 – 2016",
  },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];
