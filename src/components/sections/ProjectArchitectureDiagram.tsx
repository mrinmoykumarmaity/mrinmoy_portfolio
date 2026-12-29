import type { ProjectCaseStudy } from '@/data/portfolio';

interface DiagramNode {
  title: string;
  sub: string;
  accent?: boolean;
}

const TRACEPILOT_AGENTS = [
  { num: '01', name: 'Incident Investigation' },
  { num: '02', name: 'Log Analysis' },
  { num: '03', name: 'Network Analysis (PCAP)' },
  { num: '04', name: 'Anomaly Detection (IForest)' },
  { num: '05', name: 'RAG Retrieval (ChromaDB)' },
  { num: '06', name: 'Root Cause Analysis (Hybrid)' },
  { num: '07', name: 'Recommendation' },
  { num: '08', name: 'Evidence Verification Gate' },
  { num: '09', name: 'Report Generation (PDF)' },
] as const;

const ARCHITECTURE_FLOWS: Record<
  ProjectCaseStudy['visualKey'],
  { caption: string; ariaLabel: string; nodes: readonly DiagramNode[] }
> = {
  tracepilot: {
    caption: 'Docker Compose · FastAPI + Worker + MySQL + ChromaDB + Hybrid AI',
    ariaLabel:
      'TracePilot system architecture: Browser connects through Nginx to the FastAPI REST API, which persists data across 16 MySQL or SQLite tables and queues jobs for a dedicated Python worker daemon running the 9-node LangGraph workflow with Isolation Forest, ChromaDB RAG, local Ollama, and sample-only Groq, producing a verified incident report and downloadable PDF.',
    nodes: [
      { title: 'React + Nginx', sub: 'Desktop & mobile UI' },
      { title: 'FastAPI API', sub: '/api/v1 · JWT · RBAC', accent: true },
      { title: 'MySQL + Worker', sub: '16 tables · 15s lease' },
      { title: 'LangGraph AI', sub: '9 nodes · RAG · ML' },
      { title: 'Verified Report', sub: 'Citations + PDF' },
    ],
  },
  'own-ai': {
    caption: 'Split Vercel + Render streaming architecture',
    ariaLabel:
      'Own AI architecture diagram: React and Vite UI on Vercel connects to 9 FastAPI endpoints on Render, which call Groq API LLM inference and return streaming answers with Web Speech API and jsPDF export.',
    nodes: [
      { title: 'React + Vite', sub: 'Vercel · Voice UI' },
      { title: 'FastAPI', sub: 'Render · 9 routes', accent: true },
      { title: 'Groq API LLM', sub: 'Grounded context' },
      { title: 'Stream Output', sub: 'EN/HI/BN · jsPDF' },
    ],
  },
  'vectordb-rag': {
    caption: 'Offline RAG pipeline (no cloud API key required)',
    ariaLabel:
      'VectorDB RAG architecture diagram: Documents are split into 250-word chunks with 30-word overlap, embedded via Ollama nomic-embed-text, indexed with Brute-force, KD-tree, or HNSW-style indexes, and answered by Llama 3.2 through 14 Flask REST routes.',
    nodes: [
      { title: 'Chunking', sub: '250 words · 30 ovlp' },
      { title: 'Embeddings', sub: 'nomic-embed-text', accent: true },
      { title: 'Vector Index', sub: 'BF / KD / HNSW' },
      { title: 'Llama 3.2', sub: 'Ollama · 14 routes' },
    ],
  },
  'resumeparser-ai': {
    caption: 'Structured PDF/DOCX extraction and candidate ranking',
    ariaLabel:
      'ResumeParser AI architecture diagram: PDF and DOCX resumes are parsed via pypdf and python-docx, extracted by Llama 3.3 70B on Groq API, validated into 4-section Pydantic JSON, and scored 0 to 100 against a structured job description with missing skills.',
    nodes: [
      { title: 'PDF / DOCX', sub: 'pypdf · python-docx' },
      { title: 'Llama 3.3 70B', sub: 'Groq API extract', accent: true },
      { title: 'Pydantic JSON', sub: '4 typed sections' },
      { title: 'Match Engine', sub: '0–100 · missing' },
    ],
  },
  'packet-analyzer': {
    caption: 'Pure-Python standard-library deep packet inspection',
    ariaLabel:
      'Python DPI Packet Analyzer architecture diagram: Classic PCAP capture of 77 packets flows through a bounds-checked Ethernet, IPv4, TCP, and UDP header parser, TLS SNI, HTTP Host, and DNS metadata extraction with short-domain fix, 5-tuple flow tracking across 27 flows and 19 apps, and a CLI rule engine that forwards 71 and drops 6 packets.',
    nodes: [
      { title: 'PCAP Input', sub: '77 packets · stdlib' },
      { title: 'Header Parse', sub: 'Eth · IPv4 · TCP/UDP' },
      { title: 'DPI Extract', sub: 'SNI · Host · DNS', accent: true },
      { title: 'Rule Engine', sub: '71 fwd · 6 dropped' },
    ],
  },
};

export function ProjectArchitectureDiagram({
  visualKey,
}: {
  visualKey: ProjectCaseStudy['visualKey'];
}) {
  const flow = ARCHITECTURE_FLOWS[visualKey];
  const isCompactFive = flow.nodes.length === 5;
  const nodeWidth = isCompactFive ? 164 : 176;
  const gap = isCompactFive ? 18 : 28;
  const startX = 12;
  const totalWidth = startX * 2 + flow.nodes.length * nodeWidth + (flow.nodes.length - 1) * gap;

  return (
    <figure className="mt-5 overflow-hidden rounded-xl border border-black/10 bg-[#FAFAFC] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#111111]/55">
        <span>System flow</span>
        <span>{flow.caption}</span>
      </div>

      {/* Desktop / wide SVG flow */}
      <svg
        viewBox={`0 0 ${totalWidth} 106`}
        className="hidden h-auto w-full sm:block"
        role="img"
        aria-label={flow.ariaLabel}
      >
        {flow.nodes.map((node, idx) => {
          const x = startX + idx * (nodeWidth + gap);
          const isAccent = Boolean(node.accent);
          return (
            <g key={node.title}>
              <rect
                x={x}
                y={14}
                width={nodeWidth}
                height={76}
                rx={10}
                fill={isAccent ? '#111111' : '#FFFFFF'}
                stroke={isAccent ? '#111111' : 'rgba(17,17,17,0.14)'}
                strokeWidth={1.25}
              />
              <text
                x={x + 14}
                y={36}
                fontSize="10"
                fontFamily="var(--font-geist-mono), monospace"
                fill={isAccent ? '#C79BFF' : '#7C3AED'}
              >
                0{idx + 1}
              </text>
              <text
                x={x + 14}
                y={58}
                fontSize="14.5"
                fontWeight="500"
                fontFamily="var(--font-geist), sans-serif"
                fill={isAccent ? '#FFFFFF' : '#111111'}
              >
                {node.title}
              </text>
              <text
                x={x + 12}
                y={76}
                fontSize={isCompactFive ? '9.6' : '10.5'}
                fontFamily="var(--font-geist-mono), monospace"
                fill={isAccent ? 'rgba(255,255,255,0.72)' : 'rgba(17,17,17,0.58)'}
              >
                {node.sub}
              </text>

              {idx < flow.nodes.length - 1 ? (
                <g>
                  <line
                    x1={x + nodeWidth + 2}
                    y1={52}
                    x2={x + nodeWidth + gap - 6}
                    y2={52}
                    stroke="#7C3AED"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points={`${x + nodeWidth + gap - 9},47 ${x + nodeWidth + gap - 2},52 ${x + nodeWidth + gap - 9},57`}
                    fill="#7C3AED"
                  />
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>

      {/* Mobile stacked flow for clean legibility at 320px */}
      <ol className="space-y-2 sm:hidden" aria-label={flow.ariaLabel}>
        {flow.nodes.map((node, idx) => (
          <li
            key={node.title}
            className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${
              node.accent
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-black/12 bg-white text-[#111111]'
            }`}
          >
            <div className="min-w-0">
              <p
                className={`font-mono text-[0.65rem] ${
                  node.accent ? 'text-[#C79BFF]' : 'text-[#7C3AED]'
                }`}
              >
                0{idx + 1} · {node.title}
              </p>
              <p
                className={`mt-0.5 truncate font-mono text-[0.72rem] ${
                  node.accent ? 'text-white/75' : 'text-[#111111]/62'
                }`}
              >
                {node.sub}
              </p>
            </div>
            {idx < flow.nodes.length - 1 ? (
              <span className="ml-3 shrink-0 font-mono text-xs text-[#7C3AED]" aria-hidden="true">
                ↓
              </span>
            ) : null}
          </li>
        ))}
      </ol>

      {visualKey === 'tracepilot' ? (
        <div className="mt-5 border-t border-black/10 pt-4">
          <p className="mb-3 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[#111111]/55">
            9-node LangGraph agentic investigation workflow
          </p>
          <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {TRACEPILOT_AGENTS.map((agent) => {
              const isGate = agent.num === '08';
              return (
                <li
                  key={agent.num}
                  className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 font-mono text-[0.7rem] ${
                    isGate
                      ? 'border-[#7C3AED]/45 bg-[#F6F2FE] text-[#111111]'
                      : 'border-black/10 bg-white text-[#111111]/82'
                  }`}
                >
                  <span className="shrink-0 text-[#7C3AED]">{agent.num}</span>
                  <span className="truncate font-sans text-[0.76rem] font-normal">
                    {agent.name}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}
    </figure>
  );
}
