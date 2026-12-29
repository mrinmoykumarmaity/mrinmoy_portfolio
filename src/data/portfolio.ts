export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  tags: readonly string[];
  description: string;
  exampleLabel: string;
  exampleProjectSlug: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  title: string;
  caption: string;
  isPortrait?: boolean;
}

export interface ProjectVerifiedMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  period: string;
  category: string;
  githubUrl: string;
  liveUrl?: string;
  releaseTag?: string;
  flagship?: boolean;
  liveIsTemporary?: boolean;
  liveAvailabilityNote?: string;
  visualKey: 'tracepilot' | 'own-ai' | 'vectordb-rag' | 'resumeparser-ai' | 'packet-analyzer';
  screenshotSrc?: string;
  layoutVariant: 'full-flagship' | 'wide-left' | 'tall-right' | 'center-offset' | 'wide-right';
  summary: string;
  resumeBullets: readonly string[];
  problem: string;
  solution: string;
  architecture: readonly string[];
  features: readonly string[];
  stack: readonly string[];
  contribution: string;
  verificationNote: string;
  highlights: readonly { label: string; value: string }[];
  verifiedMetrics?: readonly ProjectVerifiedMetric[];
  gallery?: readonly ProjectScreenshot[];
}

export interface SkillGroup {
  category: string;
  items: readonly string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  association: string;
  period: string;
  detail: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  date: string;
}

export const PORTFOLIO = {
  identity: {
    name: 'Mrinmoy Kumar Maity',
    monogram: 'mm',
    role: 'Junior AI/ML Engineer',
    specialization: 'Generative AI, Python and AI Agents',
    resumeTitleLine: 'Junior AI/ML Engineer, Generative AI and Python',
    heroLineOne: 'I build intelligent systems',
    heroLineTwo: 'with Python and AI.',
    roleLabel: 'Kolkata, West Bengal, India',
    location: 'Kolkata, West Bengal, India',
    cityNote: 'Kolkata, West Bengal, India',
    email: 'maitymrinmoy65@gmail.com',
    phone: '+91-8927469163',
    githubUrl: 'https://github.com/mrinmoykumarmaity',
    linkedinUrl: 'https://www.linkedin.com/in/mrinmoykumarmaity',
    resumeUrl: '/resume.pdf',
    resumeDownloadName: 'Mrinmoy_Kumar_Maity_Resume.pdf',
    resumePagePath: '/resume',
    bioHeadline: 'From complex problems\nto working software.',
    bioParagraphs: [
      'I study Computer Applications (BCA) at Kharagpur College, West Bengal, graduating in November 2027, and focus on Python backend systems and applied AI.',
      'During a six-week internship with BharatCares (AICTE and IBM SkillsBuild), I worked on AI automation and practical problem-solving workflows. My recent projects include a deployed multilingual assistant on FastAPI and Groq, an offline RAG search engine running on Ollama, a Pydantic-validated résumé screening pipeline, and a pure-Python deep packet inspector ported from C++.',
    ],
  },

  /** Organized strictly into the 7 requested categories using actual résumé skills */
  skillGroups: [
    {
      category: 'Programming',
      items: ['Python', 'SQL', 'unittest'],
    },
    {
      category: 'Generative AI and Machine Learning',
      items: [
        'LLMs',
        'Prompt Engineering',
        'Structured LLM Outputs',
        'Groq API',
        'Ollama',
        'Llama 3.2',
        'Llama 3.3 70B',
        'Scikit-learn',
        'Pandas',
        'NumPy',
      ],
    },
    {
      category: 'AI Agents and RAG',
      items: [
        'AI Agents',
        'RAG',
        'Embeddings',
        'Vector Databases',
        'Semantic Search',
        'LangChain',
        'LangGraph',
      ],
    },
    {
      category: 'Backend Development',
      items: ['FastAPI', 'Flask', 'Pydantic', 'REST APIs', 'React', 'Vite'],
    },
    {
      category: 'Databases and Data Analytics',
      items: ['MySQL', 'Tableau', 'Power BI', 'Excel', 'Matplotlib', 'EDA', 'Data Cleaning'],
    },
    {
      category: 'Networking',
      items: [
        'Deep Packet Inspection',
        'PCAP',
        'TCP/IP',
        'TLS SNI',
        'HTTP Host',
        'DNS',
        'Flow Tracking',
      ],
    },
    {
      category: 'Cloud and Deployment',
      items: ['Git', 'GitHub', 'Streamlit', 'Vercel', 'Render'],
    },
  ] satisfies SkillGroup[],

  /** Original résumé skill rows for exact 1-page PDF fidelity on /resume */
  resumeOriginalSkillRows: [
    { category: 'Programming', items: 'Python, SQL, unittest' },
    {
      category: 'Generative AI and NLP',
      items:
        'LLMs, Prompt Engineering, RAG, AI Agents, Embeddings, Vector Databases, Semantic Search, Structured LLM Outputs',
    },
    {
      category: 'Frameworks and Libraries',
      items: 'LangChain, LangGraph, FastAPI, Flask, Pydantic, Scikit-learn, Pandas, NumPy, React',
    },
    { category: 'LLM Platforms', items: 'Groq API, Ollama, Llama 3.2' },
    {
      category: 'Networking',
      items: 'Deep Packet Inspection, PCAP, TCP/IP, TLS SNI, DNS, Flow Tracking',
    },
    {
      category: 'Data and Analytics',
      items: 'MySQL, Tableau, Power BI, Excel, Matplotlib, EDA, Data Cleaning',
    },
    {
      category: 'Tools and Deployment',
      items: 'Git, GitHub, REST APIs, Streamlit, Vercel, Render',
    },
  ] as const,

  preloaderSteps: [
    'Initializing portfolio',
    'Loading projects',
    'Preparing visuals',
    'Rendering interface',
    'Ready',
  ] as const,

  navigation: [
    { number: '01', label: 'Home', href: '/#home' },
    { number: '02', label: 'About', href: '/#about' },
    { number: '03', label: 'Projects', href: '/#projects' },
    { number: '04', label: 'Expertise', href: '/#expertise' },
    { number: '05', label: 'Experience & Education', href: '/#education' },
    { number: '06', label: 'Contact', href: '/#contact' },
  ] as const,

  marqueeTechnologies: [
    { name: 'Python', icon: 'python' },
    { name: 'FastAPI', icon: 'fastapi' },
    { name: 'Flask', icon: 'flask' },
    { name: 'LangChain', icon: 'supabase' },
    { name: 'LangGraph', icon: 'supabase' },
    { name: 'Ollama', icon: 'tensorflow' },
    { name: 'Groq API', icon: 'fastapi' },
    { name: 'React', icon: 'react' },
    { name: 'MySQL', icon: 'postgresql' },
    { name: 'Vercel', icon: 'aws' },
  ] as const,

  expertise: [
    {
      id: 'python-backend',
      number: '01',
      title: 'Python Backend Development',
      tags: ['Python', 'Pydantic', 'unittest'],
      description:
        'Clean server-side logic, binary parsing, strict schema validation, and standard-library tooling verified with automated unit tests.',
      exampleLabel: 'Python DPI Packet Analyzer: 0 parse errors on 77 packets, 5 unittest cases passing',
      exampleProjectSlug: 'python-dpi-packet-analyzer',
    },
    {
      id: 'ai-agents',
      number: '02',
      title: 'Generative AI & Extraction',
      tags: ['Groq API', 'LangChain', 'LangGraph'],
      description:
        'Grounded LLM assistants and structured PDF/DOCX extraction pipelines returning Pydantic-validated JSON and ranked match scores.',
      exampleLabel: 'ResumeParser AI: Llama 3.3 70B on Groq with 0–100 candidate scoring',
      exampleProjectSlug: 'resumeparser-ai',
    },
    {
      id: 'rag-vectordb',
      number: '03',
      title: 'RAG and Vector Databases',
      tags: ['Ollama', 'nomic-embed-text', 'Llama 3.2'],
      description:
        'Offline document Q&A with overlapping chunking (250 words, 30 overlap) comparing brute-force, KD-tree, and HNSW-style indexes.',
      exampleLabel: 'AI-Powered Vector Database and RAG System: live 2D cluster over 20 16-D vectors',
      exampleProjectSlug: 'ai-vectordb-rag-system',
    },
    {
      id: 'api-development',
      number: '04',
      title: 'API Development',
      tags: ['FastAPI', 'Flask', 'REST APIs'],
      description:
        'Typed streaming and REST endpoints for candidate Q&A, interview question generation, vector search, benchmarking, and document management.',
      exampleLabel: '23 endpoints across FastAPI (9) and Flask (14) services',
      exampleProjectSlug: 'candidate-ai-representative',
    },
    {
      id: 'data-analytics',
      number: '05',
      title: 'Data Analytics & Inspection',
      tags: ['MySQL', 'Pandas', 'Power BI'],
      description:
        'SQL modeling, exploratory data analysis, vector distance metrics, and flow-level TLS SNI, HTTP Host, and DNS inspection.',
      exampleLabel: '19 applications classified across 27 flows (short-domain bug fixed for t.co)',
      exampleProjectSlug: 'python-dpi-packet-analyzer',
    },
    {
      id: 'cloud-deployment',
      number: '06',
      title: 'Cloud and Deployment',
      tags: ['Vercel', 'Render', 'GitHub'],
      description:
        'Deploying React and Vite frontends on Vercel paired with FastAPI backends on Render, Streamlit utilities, and clean Git workflows.',
      exampleLabel: 'Candidate AI Representative deployed live on Vercel and Render',
      exampleProjectSlug: 'candidate-ai-representative',
    },
  ] satisfies ExpertiseItem[],

  /** TracePilot flagship first, followed by the 4 existing featured projects */
  projects: [
    {
      slug: 'tracepilot-ai',
      number: '01',
      title: 'TracePilot — AI-Powered Incident Investigation and Root Cause Analysis Platform',
      subtitle: 'Flagship · 9-Node LangGraph Workflow, Isolation Forest ML & Evidence-Backed RAG',
      period: 'v7.0.0-release-stable',
      category: 'Flagship · AI Agents · Full-Stack',
      releaseTag: 'v7.0.0-release-stable',
      flagship: true,
      githubUrl: 'https://github.com/mrinmoykumarmaity/tracepilot-ai',
      liveUrl: 'https://dare-acute-charity-steam.trycloudflare.com',
      liveIsTemporary: true,
      liveAvailabilityNote:
        'Temporary Cloudflare HTTP/2 tunnel active only while the host machine runs (sample-only guest access with daily AI quota and automatic rules-only fallback). If unreachable, explore the verified screenshots below or run the Docker Compose stack from GitHub.',
      visualKey: 'tracepilot',
      screenshotSrc: '/projects/tracepilot/06_ai_comparison.png',
      layoutVariant: 'full-flagship',
      summary:
        'Evidence-backed incident investigation platform that correlates JSONL application logs and optional offline PCAP captures using deterministic rules first, Isolation Forest anomaly detection, ChromaDB runbook RAG, and a 9-node LangGraph workflow with strict citation verification and PDF report export.',
      resumeBullets: [
        'Architected a 9-node LangGraph agentic investigation workflow coordinating log parsing, offline PCAP analysis, Isolation Forest anomaly detection (iforest-v1.2.0), ChromaDB runbook retrieval, hybrid AI root-cause analysis, recommendation generation, evidence verification, and PDF export.',
        'Enforced triple-layer privacy boundaries keeping private uploaded logs strictly on local Ollama while restricting Groq API calls exclusively to verified synthetic samples, with automatic rules-only fallback when citations fail validation.',
        'Built a FastAPI + SQLAlchemy + Alembic backend across 16 database tables (MySQL 8.4 and SQLite) paired with a dedicated Python worker daemon using 15 s renewable leases, cross-container heartbeats, and cross-process atomic AI quota buckets.',
        'Validated against 270 independent synthetic evaluation windows (95.19% accuracy, 96.81% F1-score, 0.00% FPR; dns_failures 20/30 noted as limitation) and 97/97 automated tests passing with 91% statement coverage (with documented exclusions).',
      ],
      problem:
        'During production outages, engineers spend critical minutes correlating noisy JSON logs, packet captures, and troubleshooting runbooks. Feeding raw logs straight to external LLMs risks hallucinated root causes and leaking sensitive data.',
      solution:
        'TracePilot runs deterministic Python rules first across 8 canonical failure classes (plus healthy and inconclusive abstentions), adds an independent Isolation Forest anomaly gate trained on healthy baselines, retrieves versioned runbooks from ChromaDB, and requires every LLM sentence to cite verified evidence IDs (E01–E03) and runbook sections (R01–R08) or fall back automatically to the rules-only report.',
      architecture: [
        'Frontend & Proxy: React 19, Vite 6, TypeScript, Tailwind CSS (light/dark tokens), Recharts, and Nginx serving desktop and mobile workspaces',
        'FastAPI REST API (/api/v1) with Pydantic v2, Argon2id password hashing, HS256 JWT (exp/iat/iss/aud), sliding-window rate limiting, and secret-scrubbing JSON logs',
        'Dedicated Python worker daemon with 15 s renewable leases, 5 s heartbeat, SELECT ... FOR UPDATE SKIP LOCKED on MySQL, exponential backoff, and atomic SQL AI quota buckets',
        'Persistence & AI: 16 database tables (MySQL 8.4 via Docker Compose or SQLite standalone), Alembic migrations (0001–0004), ChromaDB persistent vector store, Isolation Forest (iforest-v1.2.0), local Ollama (llama3.2 + nomic-embed-text), and Groq (synthetic samples only)',
      ],
      features: [
        '9-node LangGraph investigation pipeline with strict evidence-verification gate',
        'Hybrid AI router supporting Auto, Ollama (private offline), Groq (synthetic samples only), and side-by-side Compare Both',
        '7 built-in synthetic incident scenarios (INC-042 + PCAP, 503, 401, NXDOMAIN, Timeout, Healthy, Ambiguous)',
        'Downloadable ReportLab PDF incident reports and incident-specific cited AI chatbot',
      ],
      stack: [
        'Python',
        'FastAPI',
        'React',
        'TypeScript',
        'LangGraph',
        'Groq',
        'Ollama',
        'ChromaDB',
        'MySQL',
        'Docker',
        'Isolation Forest',
        'RAG',
      ],
      contribution:
        'Designed and implemented the full-stack platform end to end: FastAPI REST API, 16-table MySQL/SQLite schema with Alembic migrations, dedicated worker daemon, 9-node LangGraph pipeline, Isolation Forest evaluation harness, ChromaDB RAG, triple-layer privacy isolation, React/TypeScript UI, Docker Compose stacks, and 97 automated tests.',
      verificationNote:
        'Metrics extracted directly from the tracepilot-ai repository README and v7.0.0-release-stable evaluation reports. All ML evaluations are synthetic (no production traffic claimed); dns_failures recall is 20/30 (66.7%), and 91% statement coverage excludes __init__.py, seed.py, and worker/app_worker/main.py.',
      highlights: [
        { label: 'Agentic workflow', value: '9 nodes' },
        { label: 'Synthetic ML F1', value: '96.81%' },
        { label: 'Automated tests', value: '97 / 97' },
      ],
      verifiedMetrics: [
        {
          label: 'Agentic workflow',
          value: '9-node',
          note: 'LangGraph investigation pipeline with strict citation gate',
        },
        {
          label: 'Synthetic ML accuracy',
          value: '95.19%',
          note: 'iforest-v1.2.0 on held-out synthetic validation (seed 91827364)',
        },
        {
          label: 'Synthetic ML F1-score',
          value: '96.81%',
          note: '1.0000 precision · 0.9381 recall · 0.00% FPR (DNS: 20/30)',
        },
        {
          label: 'Validation windows',
          value: '270',
          note: 'Independent synthetic validation windows (not live traffic)',
        },
        {
          label: 'Automated tests',
          value: '97 / 97',
          note: 'Unit, integration, router & cross-process quota tests passing',
        },
        {
          label: 'Statement coverage',
          value: '91%',
          note: '4,424 stmts, 393 missed (excludes __init__.py, seed.py, worker main)',
        },
        {
          label: 'Database tables',
          value: '16',
          note: 'MySQL 8.4 (Docker default) & SQLite via Alembic 0001–0004',
        },
        {
          label: 'Incident scenarios',
          value: '7',
          note: 'Built-in synthetic logs (+ TCP .pcap) for zero-setup demos',
        },
      ],
      gallery: [
        {
          src: '/projects/tracepilot/06_ai_comparison.png',
          alt: 'TracePilot side-by-side AI comparison on synthetic incident INC-042',
          title: 'Side-by-Side AI Comparison (INC-042)',
          caption:
            'Verified Groq report citing E01–E03 and R01:v1:s1–s3 next to graceful Ollama timeout fallback and Isolation Forest (iforest-v1.2.0) findings.',
        },
        {
          src: '/projects/tracepilot/03_dashboard.png',
          alt: 'TracePilot investigation workspace showing 7 built-in synthetic scenarios',
          title: 'Investigation Workspace & 7 Scenarios',
          caption:
            'Live provider status bar (Ollama, Groq synthetic-only, ChromaDB RAG 24 chunks) and all 7 curated synthetic incident scenarios.',
        },
        {
          src: '/projects/tracepilot/12_dark_mode.png',
          alt: 'TracePilot dark mode workspace interface',
          title: 'Dark Mode Workspace',
          caption:
            'Theme-token dark interface supporting Auto, Ollama (private offline), Groq (synthetic only), and Compare Both analysis modes.',
        },
        {
          src: '/projects/tracepilot/01_landing_page.png',
          alt: 'TracePilot full landing page overview',
          title: 'Platform Landing Page (Synthetic Snapshot)',
          caption:
            'Overview of pipeline stages, privacy boundaries, and architecture. Earlier repository snapshot shows pre-v7.0.0 test counts (89/89 vs v7.0.0 97/97).',
          isPortrait: true,
        },
        {
          src: '/projects/tracepilot/09_analytics.png',
          alt: 'TracePilot analytics and ML evaluation dashboard',
          title: 'Analytics & ML Evaluation (Synthetic Snapshot)',
          caption:
            'SQL telemetry, anomaly logs, confusion matrix, and provider latency comparisons. Earlier repository snapshot shows 200 windows prior to the 270-window v7.0.0 run.',
          isPortrait: true,
        },
        {
          src: '/projects/tracepilot/11_mobile_dashboard.png',
          alt: 'TracePilot mobile responsive dashboard at 390x844 viewport',
          title: 'Mobile Responsive Layout (390×844)',
          caption:
            'Compact mobile workspace displaying live provider latency badges, investigation KPIs, and stacked scenario launcher.',
          isPortrait: true,
        },
      ],
    },
    {
      slug: 'candidate-ai-representative',
      number: '02',
      title: 'Candidate AI Representative (Own AI)',
      subtitle: 'Full-Stack Generative AI Assistant · FastAPI & Groq',
      period: 'Aug 2026 – Sep 2026',
      category: 'Generative AI · FastAPI',
      githubUrl: 'https://github.com/mrinmoykumarmaity/own_ai',
      liveUrl: 'https://own-ai-drab.vercel.app',
      visualKey: 'own-ai',
      screenshotSrc: '/projects/own-ai.png',
      layoutVariant: 'wide-left',
      summary:
        'Full-stack Generative AI assistant built with FastAPI, React, Vite, and Groq API LLMs, streaming answers grounded in résumé and structured profile data with voice support in English, Hindi, and Bengali.',
      resumeBullets: [
        'Built and deployed a full-stack Generative AI assistant with FastAPI, React, Vite and the Groq API LLMs, streaming answers grounded in resume and structured profile data, hosted on Vercel and Render.',
        'Developed 9 Pydantic-validated FastAPI endpoints for streaming Q&A, resume-based interview question generation, 0–100 job-description match scoring and a "Why Hire This Candidate?" mode.',
        'Added speech-to-text and text-to-speech with the Web Speech API, English/Hindi/Bengali support, in-session conversation history and PDF chat export with jsPDF.',
      ],
      problem:
        'Static PDF résumés require recruiters to manually scan for role fit, stack details, and project context across different hiring criteria and languages.',
      solution:
        'Engineered a deployed AI representative grounded strictly in résumé and structured profile data, delivering streaming answers via FastAPI and Groq API LLMs, 0–100 job-description match scoring, a "Why Hire This Candidate?" mode, and multilingual voice Q&A.',
      architecture: [
        '9 Pydantic-validated FastAPI endpoints for streaming Q&A, interview question generation, 0–100 JD matching, and "Why Hire This Candidate?" mode',
        'Groq API LLM inference grounded in résumé and structured profile data',
        'React + Vite frontend with Web Speech API speech-to-text and text-to-speech (English, Hindi, Bengali)',
        'In-session conversation history and PDF chat transcript export with jsPDF, hosted across Vercel and Render',
      ],
      features: [
        'Streaming résumé-grounded Q&A powered by FastAPI and Groq API LLMs',
        '9 Pydantic-validated endpoints including interview question generation and 0–100 JD match scoring',
        'Multilingual voice input/output (English, Hindi, Bengali) using the Web Speech API',
        'In-session conversation history and one-click PDF chat export via jsPDF',
      ],
      stack: [
        'Python',
        'FastAPI',
        'Pydantic',
        'Groq API',
        'React',
        'Vite',
        'Web Speech API',
        'jsPDF',
        'Vercel',
        'Render',
      ],
      contribution:
        'Built and deployed the full-stack application end to end: 9 Pydantic-validated FastAPI endpoints, Groq LLM streaming, React + Vite UI, multilingual Web Speech API integration, jsPDF export, and Vercel/Render hosting.',
      verificationNote:
        'All metrics, endpoints, and links extracted verbatim from your résumé PDF (own_ai / own-ai-drab.vercel.app).',
      highlights: [
        { label: 'FastAPI endpoints', value: '9' },
        { label: 'Voice languages', value: 'EN · HI · BN' },
        { label: 'JD match score', value: '0–100' },
      ],
    },
    {
      slug: 'ai-vectordb-rag-system',
      number: '03',
      title: 'AI-Powered Vector Database and RAG System',
      subtitle: 'Local RAG Pipeline & Vector Search Dashboard',
      period: 'Jul 2026 – Present',
      category: 'RAG · Ollama · Flask',
      githubUrl: 'https://github.com/mrinmoykumarmaity/ai-vectordb-rag-system',
      visualKey: 'vectordb-rag',
      layoutVariant: 'tall-right',
      summary:
        'Local RAG pipeline running completely without a cloud API key by chunking documents (250 words, 30 overlap), embedding with Ollama nomic-embed-text, answering with Llama 3.2, and exposing 14 Flask REST routes.',
      resumeBullets: [
        'Designed a local RAG pipeline in Python that chunks documents (250 words, 30 overlap), embeds them with Ollama nomic-embed-text and answers with Llama 3.2 without any cloud API key.',
        'Built a Flask and JavaScript vector search dashboard with brute-force, KD-tree and HNSW-style indexes, three distance metrics and live 2D cluster visualization over 20 sample 16-D vectors.',
        'Developed 14 Flask REST routes for vector search, document management, semantic retrieval, benchmarking and Q&A.',
      ],
      problem:
        'Cloud-hosted RAG stacks obscure how chunk overlap, embeddings, distance metrics, and index structures impact semantic retrieval — and require external API keys.',
      solution:
        'Designed a fully local Python + Ollama RAG pipeline with 250-word chunks (30-word overlap), nomic-embed-text embeddings, and Llama 3.2 generation, paired with a Flask/JavaScript dashboard benchmarking three vector index algorithms.',
      architecture: [
        'Document ingestion chunking text into 250-word passages with 30-word overlap',
        'Local embeddings via Ollama nomic-embed-text and grounded answer generation via Llama 3.2 (zero cloud API key)',
        'Brute-force, KD-tree, and HNSW-style indexes evaluated across three distance metrics over 20 sample 16-D vectors',
        '14 Flask REST routes serving vector search, document management, semantic retrieval, benchmarking, and Q&A',
      ],
      features: [
        'Zero-cloud-API-key local RAG using Ollama nomic-embed-text and Llama 3.2',
        'Brute-force, KD-tree, and HNSW-style index comparison with live 2D cluster visualization',
        'Three distance metrics (Cosine, Euclidean, Manhattan) over 20 sample 16-D vectors',
        '14 Flask REST routes for document management, retrieval, benchmarking, and Q&A',
      ],
      stack: [
        'Python',
        'Flask',
        'JavaScript',
        'Ollama',
        'nomic-embed-text',
        'Llama 3.2',
        'REST APIs',
      ],
      contribution:
        'Designed the local chunking and RAG pipeline, implemented the brute-force, KD-tree, and HNSW-style indexes, built the 14 Flask REST routes, and created the live 2D cluster visualization dashboard.',
      verificationNote:
        'All specifications and counts extracted verbatim from your résumé PDF (ai-vectordb-rag-system).',
      highlights: [
        { label: 'Flask REST routes', value: '14' },
        { label: 'Chunk / overlap', value: '250 / 30' },
        { label: 'Sample vectors', value: '20 (16-D)' },
      ],
    },
    {
      slug: 'resumeparser-ai',
      number: '04',
      title: 'ResumeParser AI — Candidate Screening System',
      subtitle: 'NLP Extraction & 0–100 Job-Description Matching',
      period: 'Jul 2026',
      category: 'LLMs · Pydantic · Groq',
      githubUrl: 'https://github.com/mrinmoykumarmaity/resume_persour',
      visualKey: 'resumeparser-ai',
      layoutVariant: 'center-offset',
      summary:
        'NLP résumé-screening pipeline parsing PDF/DOCX résumés with pypdf and python-docx, extracting four sections via Llama 3.3 70B on Groq into Pydantic-validated JSON, and scoring 0–100 against structured job descriptions.',
      resumeBullets: [
        'Built an NLP resume-screening pipeline in Python that parses PDF/DOCX resumes with pypdf and python-docx and extracts skills, education, experience and projects using Llama 3.3 70B on the Groq API into Pydantic-validated JSON.',
        'Developed a Generative AI matching engine that scores each resume 0–100 against a structured job description, ranks candidates and lists missing skills.',
      ],
      problem:
        'Initial candidate screening across mixed PDF and DOCX résumés is repetitive, inconsistent, and makes it easy to miss missing required skills.',
      solution:
        'Built an automated Python screening pipeline combining pypdf and python-docx parsing, Llama 3.3 70B structured extraction on Groq API, Pydantic JSON validation, and a 0–100 matching engine that ranks candidates and highlights missing skills.',
      architecture: [
        'PDF and DOCX document parsing using pypdf and python-docx',
        'Structured extraction of skills, education, experience, and projects via Llama 3.3 70B on Groq API',
        'Pydantic validation ensuring strictly typed JSON outputs',
        'Generative AI matching engine computing 0–100 scores against structured job descriptions with missing-skill lists',
      ],
      features: [
        'Parses both PDF and DOCX résumés into four validated JSON sections',
        'Extracts structured candidate profiles with Llama 3.3 70B on the Groq API',
        'Scores each résumé 0–100 against a structured job description and ranks candidates',
        'Explicitly lists missing skills per candidate for faster screening review',
      ],
      stack: ['Python', 'pypdf', 'python-docx', 'Llama 3.3 70B', 'Groq API', 'Pydantic', 'JSON', 'NLP'],
      contribution:
        'Built the PDF/DOCX NLP ingestion pipeline, Groq Llama 3.3 70B extraction prompts, Pydantic output schemas, and 0–100 candidate ranking and missing-skill matching engine.',
      verificationNote:
        'All details extracted verbatim from your résumé PDF (resume_persour).',
      highlights: [
        { label: 'Validated JSON', value: '4 sections' },
        { label: 'Match scale', value: '0–100' },
        { label: 'LLM model', value: 'Llama 3.3 70B' },
      ],
    },
    {
      slug: 'python-dpi-packet-analyzer',
      number: '05',
      title: 'Python DPI Packet Analyzer',
      subtitle: 'Pure-Python Deep Packet Inspection & PCAP Rule Engine',
      period: 'Aug 2026',
      category: 'Networking · unittest',
      githubUrl: 'https://github.com/mrinmoykumarmaity/-python-dpi-packet-analyzer',
      visualKey: 'packet-analyzer',
      layoutVariant: 'wide-right',
      summary:
        'Ported a C++ DPI analyzer to pure Python using only the standard library — 0 parse errors on 77 packets, 19 applications classified across 27 flows, false matches fixed on short domains like t.co, and 5 passing unittest cases.',
      resumeBullets: [
        'Ported a C++ deep packet inspection (DPI) analyzer to pure Python using only the standard library, parsing classic PCAP files with Ethernet, VLAN, IPv4, TCP and UDP headers and bounds-checked reads, with 0 parse errors on a 77-packet test capture.',
        'Implemented TLS SNI, HTTP Host and DNS extraction with bidirectional five-tuple flow tracking, classifying 19 applications (YouTube, Netflix, GitHub, TikTok) across 27 flows and fixing false matches on short domains such as t.co.',
        'Built a CLI rule engine that blocks traffic by source IP, application or domain and writes a filtered PCAP and JSON report; the end-to-end test dropped 6 of 77 packets and forwarded 71, with 5 unittest cases passing.',
      ],
      problem:
        'Analyzing classic PCAP captures and filtering application traffic commonly depends on compiled C++ toolchains or third-party packet libraries.',
      solution:
        'Ported the C++ DPI analyzer into pure Python using only the standard library, added bounds-checked header decoding, extracted TLS SNI / HTTP Host / DNS metadata with bidirectional five-tuple flow tracking, fixed short-domain false positives (such as t.co), and verified blocking rules end to end.',
      architecture: [
        'Standard-library classic PCAP reader decoding Ethernet, VLAN, IPv4, TCP, and UDP headers with bounds-checked reads',
        'TLS SNI, HTTP Host, and DNS extraction paired with bidirectional five-tuple flow tracking',
        'Short-domain matching precision fix preventing false positives on domains such as t.co',
        'CLI blocking rule engine (by source IP, application, or domain) outputting filtered PCAP and JSON report',
      ],
      features: [
        '0 parse errors on a 77-packet test capture using only the Python standard library',
        '19 applications (YouTube, Netflix, GitHub, TikTok) classified across 27 flows',
        'Fixed false matches on short domains such as t.co',
        'End-to-end filtering test dropped 6 of 77 packets and forwarded 71, with 5 passing unittest cases',
      ],
      stack: [
        'Python',
        'Standard Library',
        'PCAP',
        'TCP/IP',
        'TLS SNI',
        'HTTP Host',
        'DNS',
        'Flow Tracking',
        'unittest',
      ],
      contribution:
        'Ported the C++ analyzer to pure Python, implemented bounds-checked header parsing, bidirectional flow tracking, short-domain match fix, CLI filtering with PCAP/JSON output, and 5 unit tests.',
      verificationNote:
        'All metrics and verification counts extracted verbatim from your résumé PDF (-python-dpi-packet-analyzer).',
      highlights: [
        { label: 'Parse errors', value: '0 / 77' },
        { label: 'Apps / flows', value: '19 / 27' },
        { label: 'Filter / tests', value: '71 fwd · 6 drop' },
      ],
    },
  ] satisfies ProjectCaseStudy[],

  experience: {
    role: 'AI Automation and Intelligent Solutions Intern',
    organization: 'BharatCares',
    association: 'AICTE and IBM SkillsBuild',
    period: 'June 2026 – July 2026',
    detail:
      'Completed a 6-week AI Automation and Intelligent Solutions internship (22 Jun – 31 Jul 2026) in association with AICTE and IBM SkillsBuild.',
  } satisfies ExperienceEntry,

  education: [
    {
      degree: 'Bachelor of Computer Applications (BCA), Computer Science',
      institution: 'Kharagpur College',
      location: 'West Bengal',
      period: 'Expected November 2027',
    },
    {
      degree: 'Higher Secondary (Class XII), Computer Science',
      institution: 'Jhargram Kumud Kumari Institution',
      location: 'West Bengal',
      period: '2023',
    },
  ] satisfies EducationEntry[],

  certifications: [
    {
      title: 'Introduction to Agent Skills and Claude 101',
      issuer: 'Anthropic',
      date: 'Jul 2026',
    },
    {
      title: 'Make Agentic AI Work for You',
      issuer: 'IBM',
      date: 'Jun 2026',
    },
    {
      title: 'Google for Education Certifications',
      issuer: 'Google',
      date: 'Oct 2025',
    },
    {
      title: 'Data Analysis Using Python',
      issuer: 'IBM',
      date: 'Aug 2025',
    },
    {
      title: 'GenAI in Data Analytics',
      issuer: 'Meta',
      date: 'Jul 2025',
    },
  ] satisfies CertificationEntry[],
} as const;

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PORTFOLIO.projects.find((project) => project.slug === slug);
}
