export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  tags: readonly string[];
  description: string;
  exampleLabel: string;
  exampleProjectSlug: string;
  geometry: 'icosahedron' | 'torusKnot' | 'octahedron' | 'torus' | 'dodecahedron' | 'sphereCluster';
  primaryColor: string;
  secondaryColor: string;
  noiseFreq: number;
  noiseAmp: number;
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
  visualKey: 'own-ai' | 'vectordb-rag' | 'resumeparser-ai' | 'packet-analyzer';
  screenshotSrc?: string;
  layoutVariant: 'wide-left' | 'tall-right' | 'center-offset' | 'wide-right';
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
      'I am a Junior AI/ML Engineer specializing in Generative AI, Python, and AI Agents, currently pursuing a Bachelor of Computer Applications (Computer Science) at Kharagpur College, West Bengal (expected November 2027).',
      'During my six-week AI Automation and Intelligent Solutions internship with BharatCares (AICTE and IBM SkillsBuild), I strengthened my focus on turning practical workflows into reliable software. Across my recent projects, I have built FastAPI and Flask backends, local RAG pipelines running on Ollama without cloud API keys, Pydantic-validated LLM screening engines, and pure-Python deep packet inspection tooling.',
    ],
    focusAreas: [
      {
        number: '01',
        title: 'Generative AI & Agents',
        description:
          'Building grounded LLM assistants, prompt-engineered extraction pipelines, LangChain/LangGraph workflows, and Pydantic-validated JSON outputs.',
      },
      {
        number: '02',
        title: 'Backend Engineering',
        description:
          'Shipping 23 typed API endpoints across FastAPI (9) and Flask (14), paired with React, Vite, streaming responses, and cloud deployments on Vercel and Render.',
      },
      {
        number: '03',
        title: 'Search, Data & Systems',
        description:
          'Implementing local RAG embeddings, vector index comparisons (brute-force, KD-tree, HNSW-style), SQL/MySQL analytics, and bounds-checked PCAP parsing with unittest.',
      },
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
      geometry: 'icosahedron',
      primaryColor: '#9200FF',
      secondaryColor: '#EF008C',
      noiseFreq: 1.5,
      noiseAmp: 0.24,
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
      geometry: 'torusKnot',
      primaryColor: '#EF008C',
      secondaryColor: '#FF1744',
      noiseFreq: 1.8,
      noiseAmp: 0.16,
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
      geometry: 'sphereCluster',
      primaryColor: '#9200FF',
      secondaryColor: '#4A00E0',
      noiseFreq: 2.2,
      noiseAmp: 0.2,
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
      geometry: 'torus',
      primaryColor: '#C800FF',
      secondaryColor: '#EF008C',
      noiseFreq: 1.4,
      noiseAmp: 0.18,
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
      geometry: 'octahedron',
      primaryColor: '#FF1744',
      secondaryColor: '#9200FF',
      noiseFreq: 1.6,
      noiseAmp: 0.2,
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
      geometry: 'dodecahedron',
      primaryColor: '#6D00FF',
      secondaryColor: '#FF1744',
      noiseFreq: 1.2,
      noiseAmp: 0.22,
    },
  ] satisfies ExpertiseItem[],

  /** Prioritized exact order requested by the user, grounded verbatim in public/resume.pdf */
  projects: [
    {
      slug: 'candidate-ai-representative',
      number: '01',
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
      number: '02',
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
      number: '03',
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
      number: '04',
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
