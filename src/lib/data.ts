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
  summary:
    "Senior AI Engineer with 8+ years building production Generative AI, Agentic AI, and Computer Vision systems. Specialized in LLM fine-tuning, RAG, multi-agent orchestration, multimodal AI, and end-to-end MLOps/LLMOps pipelines. Deep hands-on expertise in PyTorch, TensorFlow, diffusion models, and applied deep learning across NLP, vision, and multimodal domains.",
  heroLines: [
    "I build AI systems that ship, not just demos.",
    "8+ years turning research into production — agents, RAG, and vision at scale.",
  ],
};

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
      "Leading agentic AI and LLMOps initiatives, architecting multi-agent systems and vertical AI products end-to-end for enterprise clients.",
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
      "Built RAG and document-intelligence systems that ground legal AI workflows in real source documents, at enterprise SaaS scale.",
    highlights: [
      "Engineered RAG pipelines for legal document understanding — dense retrieval, semantic chunking, and re-ranking to ground LLM outputs.",
      "Built Conversational AI & Document AI for legal workflows: contract analysis, research, multi-doc summarization, and information extraction.",
      "Applied prompt engineering & fine-tuning to adapt LLMs to legal domain tasks, improving accuracy and reducing hallucinations.",
      "Contributed Multimodal AI capabilities processing mixed document types (PDFs, tables, scanned forms) in unified AI-assisted workflows.",
      "Developed reliable, scalable APIs and frontend interfaces supporting asynchronous AI processing for a rapidly growing enterprise SaaS platform.",
    ],
    stack: ["RAG", "Vector DBs", "Prompt Engineering", "Document AI", "APIs"],
  },
  {
    role: "AI Engineer - Computer Vision",
    company: "Hover",
    period: "Oct 2018 – May 2022",
    location: "On-site · San Francisco, CA",
    summary:
      "Built deep learning and computer vision systems that turned smartphone photos into precise 3D property models at production scale.",
    highlights: [
      "Developed deep learning models (PyTorch/TF) for property CV: semantic segmentation, image translation, HDR fusion, and 3D reconstruction.",
      "Researched diffusion-model generative techniques for image enhancement and synthesis, improving smartphone-captured property imagery.",
      "Built end-to-end ML pipelines from data ingestion → training → evaluation → model serving for reliable production deployment at scale.",
      "Balanced model accuracy with inference cost and reliability in a high-volume production environment.",
    ],
    stack: ["PyTorch", "TensorFlow", "Segmentation", "3D Reconstruction", "Diffusion Models"],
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
