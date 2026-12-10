import type {
  Experience,
  Project,
  SkillGroup,
  Publication,
  EducationItem,
  CommunityItem,
} from "./types";

export const experience: Experience[] = [
  {
    role: "AI Agent Developer",
    type: "Internship",
    company: "Swastya.ai",
    location: "Remote",
    dates: "Jul 2026 – Dec 2026",
    bullets: [
      [
        { text: "Built a " },
        { text: "LangGraph + Gemini", bold: true },
        { text: " pipeline that generates and publishes LinkedIn/X posts for 3 team members via a Slack approval loop." },
      ],
      [
        { text: "Added Tavily/DuckDuckGo source verification, an AI-tell linter with retry caps, and voice grounding from past posts, backed by a full test suite." },
      ],
      [
        { text: "Verified " },
        { text: "2 production Google & Meta Ads pipelines", bold: true },
        { text: " (10+ steps each) with " },
        { text: "200+ automated tests at 100% pass rate", bold: true },
        { text: ", benchmarked on real APIs." },
      ],
    ],
    tags: ["Python", "LangGraph", "MongoDB", "FastAPI", "Google Ads API", "MCP", "Git", "LLM Orchestration"],
  },
  {
    role: "Full Stack Developer",
    type: "Internship",
    company: "SRDT Pvt. Ltd.",
    location: "On-site, Lucknow",
    dates: "Sep 2025 – Oct 2025",
    bullets: [
      [
        { text: "Built the " },
        { text: "Pethub", bold: true },
        { text: " frontend: 9 pages across 4 core modules (pet adoption, community posts, vet-finder, emergency/stray-help)." },
      ],
      [
        { text: "Integrated the React frontend with REST API endpoints via Axios, consuming endpoints across 4 backend modules (SQL)." },
      ],
      [
        { text: "Implemented adoption listing, community discussion, and veterinary clinic discovery flows end-to-end, from design to API integration." },
      ],
    ],
    tags: ["React", "Tailwind CSS", "Vite", "Axios", "SQL"],
  },
];

export const projects: Project[] = [
  {
    name: "PolicyLens",
    tagline: "Cited Q&A over policy documents",
    status: "In progress",
    dates: "Oct 2026 – Present",
    bullets: [
      [
        { text: "Cited Q&A system over 2 policy wordings (139 pages), starting with a streaming LLM client with 3-attempt retries and timeouts." },
      ],
      [
        { text: "Tool-calling agent built from scratch and in LangChain, with a 5-step cap and middleware so a failing tool never crashes the run." },
      ],
      [
        { text: "Pydantic-validated extraction with retries plus Langfuse tracing; one agent question costs " },
        { text: "~$0.0005", bold: true },
        { text: " across 3 model calls." },
      ],
      [
        { text: "Tokens, latency and cost logged per call to JSONL, with pytest tests; API keys kept out of git via secrets and history scans." },
      ],
    ],
    tags: ["Python", "LangChain", "Pydantic", "Gemini API", "Langfuse", "Ruff", "uv"],
    repoUrl: "#",
  },
  {
    name: "Meditrack",
    tagline: "Patient management system",
    status: "Shipped",
    dates: "Oct 2026",
    bullets: [
      [
        { text: "Full-stack app (React, Tailwind, FastAPI) with JWT auth and full CRUD across 6 REST endpoints." },
      ],
      [
        { text: "Automatic BMI calculation and health classification on every patient record, with Pydantic request validation." },
      ],
      [
        { text: "Sortable patient table, BMI distribution dashboard chart, and a responsive UI for managing records." },
      ],
      [
        { text: "Create/edit/delete secured by bcrypt-hashed login and 60-minute JWTs; inputs validated (age 1–119, positive height/weight)." },
      ],
    ],
    tags: ["React", "Tailwind CSS", "FastAPI", "Pydantic", "JWT", "Vite"],
    repoUrl: "#",
  },
  {
    name: "MultiMind",
    tagline: "Local multimodal RAG system",
    status: "Shipped",
    dates: "Aug 2026 – Sep 2026",
    bullets: [
      [
        { text: "Multimodal RAG (React, FastAPI, LangGraph) running locally with a 3-stage retrieve → assemble → generate pipeline." },
      ],
      [
        { text: "Dense + BM25 retrieval (top 50 each) fused with Reciprocal Rank Fusion, then cross-encoder reranking to pick up to 8 cited chunks." },
      ],
      [
        { text: "Local Ollama LLM with extractive fallback and inline citations, using ChromaDB and MongoDB for vectors and sessions." },
      ],
      [
        { text: "Indexes PDFs, images (CLIP + Tesseract OCR) and audio (Whisper) with page, timestamp and bounding-box citations." },
      ],
    ],
    tags: ["React", "FastAPI", "LangGraph", "ChromaDB", "MongoDB", "Ollama", "PyMuPDF", "Sentence-Transformers"],
    repoUrl: "#",
  },
];

export const skillGroups: SkillGroup[] = [
  { title: "Programming Languages", skills: ["Java", "Python", "JavaScript", "SQL"] },
  { title: "Frameworks & Libraries", skills: ["React", "FastAPI", "Tailwind CSS", "Vite", "MongoDB"] },
  { title: "AI & RAG", skills: ["LangGraph", "RAG"] },
  { title: "Tools & Platforms", skills: ["Git", "GitHub", "Docker"] },
];

export const publication: Publication = {
  title: "GenAI vs Traditional AI: A Comparative Framework Across Five Domains",
  venue: "Co-Author · I2CACIS 2026, Kuala Lumpur, Malaysia",
  summary:
    "Co-authored a paper comparing discriminative and generative AI across 5 domains (cybersecurity, cognition, creativity, information retrieval, hallucination benchmarking), analysing 4 architectures: GAN, VAE, Transformer and Diffusion.",
};

export const education: EducationItem = {
  degree: "B.Tech — Information Technology",
  school: "SRMCEM · Lucknow, Uttar Pradesh, India",
  dates: "Sep 2023 – Present · CGPA 7.7",
};

export const community: CommunityItem = {
  org: "GDG on Campus SRMCEM",
  summary: "Progressed from Social Media Coordinator to Head, contributing to the developer community.",
};
