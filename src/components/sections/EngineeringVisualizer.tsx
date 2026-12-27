'use client';

import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Database,
  FileText,
  GitBranch,
  Globe,
  Play,
  Server,
} from 'lucide-react';

interface EngineeringVisualizerProps {
  activeIndex: number;
  compact?: boolean;
}

const REQUEST_MODES = [
  {
    id: 'parse',
    method: 'POST',
    route: '/analyze',
    schema: 'PacketInput',
    step: 'bounds_check()',
    response: '{ "parsed": 77, "errors": 0 }',
  },
  {
    id: 'match',
    method: 'POST',
    route: '/match',
    schema: 'JDMatchRequest',
    step: 'score_candidate()',
    response: '{ "score": "0..100", "missing_skills": "list[str]" }',
  },
  {
    id: 'health',
    method: 'GET',
    route: '/health',
    schema: 'None',
    step: 'read_status()',
    response: '{ "fastapi_routes": 9, "flask_routes": 14 }',
  },
] as const;

function PythonBackendViz() {
  const [modeIndex, setModeIndex] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);
  const mode = REQUEST_MODES[modeIndex];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {REQUEST_MODES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setModeIndex(idx);
                setPulseCount((c) => c + 1);
              }}
              className={`cursor-pointer px-2.5 py-1 font-mono text-[0.72rem] transition-colors ${
                idx === modeIndex
                  ? 'bg-[#111111] text-white'
                  : 'bg-[#F3F3F5] text-[#111111]/65 hover:text-[#111111]'
              }`}
            >
              {item.method} {item.route}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPulseCount((c) => c + 1)}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.7rem] text-[#7C3AED] transition-opacity hover:opacity-75"
        >
          <Play className="h-3 w-3" strokeWidth={2} />
          <span>Run trace</span>
        </button>
      </div>

      {/* Request -> Validation -> Logic -> JSON Response flow */}
      <div key={`${mode.id}-${pulseCount}`} className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        {[
          { step: '01', title: 'Request', detail: `${mode.method} ${mode.route}` },
          { step: '02', title: 'Pydantic', detail: mode.schema },
          { step: '03', title: 'Handler', detail: mode.step },
          { step: '04', title: 'Response', detail: '200 OK · JSON' },
        ].map((node, idx) => (
          <div key={node.step} className="relative pt-3">
            <div className="mb-2 h-[2px] w-full overflow-hidden bg-black/10">
              <div
                className="h-full origin-left bg-[#7C3AED]"
                style={{
                  animation: 'viz-fill 0.65s ease-out forwards',
                  animationDelay: `${idx * 130}ms`,
                  transform: 'scaleX(0)',
                }}
              />
            </div>
            <p className="font-mono text-[0.65rem] text-[#111111]/45">{node.step}</p>
            <p className="mt-0.5 text-[0.86rem] font-medium text-[#111111]">{node.title}</p>
            <p className="mt-0.5 truncate font-mono text-[0.7rem] text-[#111111]/60">
              {node.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-black/10 pt-4 font-mono text-[0.76rem] text-[#111111]/78">
        <span className="mr-2 text-[#7C3AED]">←</span>
        <span>{mode.response}</span>
      </div>
    </div>
  );
}

const DOC_SAMPLES = {
  pdf: {
    file: 'candidate_resume.pdf',
    parser: 'pypdf',
    lines: ['Skills & Tooling', 'Education History', 'Experience & Projects'],
    json: `// Pydantic output schema
{
  "skills": "list[str]",
  "education": "list[Education]",
  "experience": "list[Experience]",
  "projects": "list[Project]"
}`,
  },
  docx: {
    file: 'applicant_cv.docx',
    parser: 'python-docx',
    lines: ['Structured Paragraphs', 'Tables & Bullet Lists', 'Job Description Targets'],
    json: `// JD matching contract
{
  "score": "int (0..100)",
  "ranked": "bool",
  "missing_skills": "list[str]",
  "validated_by": "Pydantic"
}`,
  },
} as const;

function GenAIExtractionViz() {
  const [docType, setDocType] = useState<'pdf' | 'docx'>('pdf');
  const sample = DOC_SAMPLES[docType];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-2">
          {(['pdf', 'docx'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setDocType(type)}
              className={`cursor-pointer px-3 py-1 font-mono text-[0.72rem] uppercase transition-colors ${
                docType === type
                  ? 'bg-[#111111] text-white'
                  : 'bg-[#F3F3F5] text-[#111111]/65 hover:text-[#111111]'
              }`}
            >
              .{type}
            </button>
          ))}
        </div>
        <span className="font-mono text-[0.7rem] text-[#111111]/55">
          {sample.parser} → Llama 3.3 70B → Pydantic
        </span>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-[1fr_auto_1.25fr]">
        {/* Source document wireframe */}
        <div className="relative overflow-hidden border-l-2 border-[#111111] bg-[#F7F7F9] p-4">
          <div className="mb-3 flex items-center gap-2 text-[0.74rem] font-medium text-[#111111]">
            <FileText className="h-3.5 w-3.5 text-[#7C3AED]" strokeWidth={1.6} />
            <span className="truncate">{sample.file}</span>
          </div>
          <div className="space-y-2 font-mono text-[0.7rem] text-[#111111]/62">
            {sample.lines.map((line) => (
              <div key={line} className="truncate border-b border-black/[0.06] pb-1.5">
                {line}
              </div>
            ))}
          </div>
          <div
            key={docType}
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#7C3AED]/70"
            style={{ animation: 'viz-scan 2.4s ease-in-out infinite' }}
          />
        </div>

        <div className="hidden items-center justify-center sm:flex">
          <ArrowRight className="h-4 w-4 text-[#7C3AED]" strokeWidth={1.6} />
        </div>

        {/* Structured Pydantic JSON output */}
        <pre className="overflow-x-auto bg-[#111111] p-4 font-mono text-[0.72rem] leading-[1.55] text-[#F5F5F5]">
          {sample.json}
        </pre>
      </div>
    </div>
  );
}

const VEC_POINTS = [
  { id: 'c1', label: 'FastAPI routes', x: 78, y: 58, vec: [0.92, 0.25, 0.8] },
  { id: 'c2', label: 'Pydantic JSON', x: 112, y: 86, vec: [0.85, 0.36, 0.72] },
  { id: 'c3', label: 'Ollama Llama 3.2', x: 242, y: 54, vec: [0.22, 0.94, 0.45] },
  { id: 'c4', label: 'nomic-embed-text', x: 286, y: 146, vec: [0.18, 0.9, 0.56] },
  { id: 'c5', label: 'PCAP header read', x: 162, y: 152, vec: [0.35, 0.18, 0.95] },
  { id: 'c6', label: 'TLS SNI filter', x: 196, y: 140, vec: [0.32, 0.15, 0.91] },
  { id: 'c7', label: 'KD-tree index', x: 204, y: 94, vec: [0.42, 0.82, 0.5] },
] as const;

const RAG_QUERIES = [
  { id: 'rag', label: 'Local LLM embeddings', target: [0.2, 0.93, 0.5], qx: 256, qy: 78 },
  { id: 'api', label: 'Typed Python APIs', target: [0.9, 0.28, 0.76], qx: 96, qy: 70 },
  { id: 'dpi', label: 'Packet inspection', target: [0.34, 0.16, 0.94], qx: 180, qy: 140 },
] as const;

function cosine(a: readonly number[], b: readonly number[]) {
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const na = Math.hypot(a[0], a[1], a[2]);
  const nb = Math.hypot(b[0], b[1], b[2]);
  return dot / Math.max(1e-6, na * nb);
}

function RagVectorViz() {
  const [queryIdx, setQueryIdx] = useState(0);
  const query = RAG_QUERIES[queryIdx];

  const ranked = [...VEC_POINTS]
    .map((pt) => ({ ...pt, score: cosine(pt.vec, query.target) }))
    .sort((a, b) => b.score - a.score);
  const topIds = new Set(ranked.slice(0, 3).map((r) => r.id));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {RAG_QUERIES.map((q, idx) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setQueryIdx(idx)}
              className={`cursor-pointer px-2.5 py-1 text-[0.72rem] font-normal transition-colors ${
                idx === queryIdx
                  ? 'bg-[#111111] text-white'
                  : 'bg-[#F3F3F5] text-[#111111]/65 hover:text-[#111111]'
              }`}
            >
              “{q.label}”
            </button>
          ))}
        </div>
        <span className="font-mono text-[0.68rem] text-[#111111]/50">Cosine similarity</span>
      </div>

      <svg
        viewBox="0 0 360 185"
        className="w-full border-y border-black/10 bg-[#FAFAFC]"
        role="img"
        aria-label="Interactive vector embedding similarity plot"
      >
        <g stroke="rgba(17,17,17,0.06)" strokeWidth="1">
          {[46, 92, 138].map((y) => (
            <line key={y} x1="0" y1={y} x2="360" y2={y} />
          ))}
          {[90, 180, 270].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="185" />
          ))}
        </g>

        {ranked.slice(0, 3).map((pt) => (
          <line
            key={`line-${pt.id}`}
            x1={query.qx}
            y1={query.qy}
            x2={pt.x}
            y2={pt.y}
            stroke="#7C3AED"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
        ))}

        {VEC_POINTS.map((pt) => {
          const isMatch = topIds.has(pt.id);
          return (
            <g key={pt.id}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isMatch ? 5.5 : 3.5}
                fill={isMatch ? '#111111' : 'rgba(17,17,17,0.28)'}
              />
              {isMatch && (
                <text
                  x={pt.id === 'c7' || pt.x > 210 ? pt.x - 10 : pt.x + 9}
                  y={pt.y + 3}
                  textAnchor={pt.id === 'c7' || pt.x > 210 ? 'end' : 'start'}
                  fontSize="9"
                  fill="#111111"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  {pt.label}
                </text>
              )}
            </g>
          );
        })}

        <circle cx={query.qx} cy={query.qy} r="7" fill="#7C3AED" />
        <circle cx={query.qx} cy={query.qy} r="13" fill="none" stroke="#7C3AED" strokeOpacity="0.35" />
      </svg>

      <div className="grid grid-cols-3 gap-3 font-mono text-[0.72rem]">
        {ranked.slice(0, 3).map((item, idx) => (
          <div key={item.id} className="border-t border-black/10 pt-2">
            <p className="text-[0.65rem] text-[#7C3AED]">#{idx + 1} · {item.score.toFixed(2)}</p>
            <p className="truncate text-[#111111]/80">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const API_ROUTES = [
  { method: 'POST', path: '/api/chat/stream', server: 'FastAPI', store: 'Groq LLM', note: 'Streaming grounded Q&A' },
  { method: 'POST', path: '/api/match-jd', server: 'FastAPI', store: 'Pydantic', note: '0–100 score + skill gaps' },
  { method: 'POST', path: '/rag/search', server: 'Flask', store: 'Vector Index', note: 'Top-k cosine retrieval' },
  { method: 'GET', path: '/rag/docs', server: 'Flask', store: 'Chunk Store', note: '250-word passages' },
] as const;

function ApiFlowViz() {
  const [routeIdx, setRouteIdx] = useState(0);
  const route = API_ROUTES[routeIdx];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1.5">
        {API_ROUTES.map((item, idx) => (
          <button
            key={item.path}
            type="button"
            onClick={() => setRouteIdx(idx)}
            className={`cursor-pointer px-2.5 py-1 font-mono text-[0.7rem] transition-colors ${
              idx === routeIdx
                ? 'bg-[#111111] text-white'
                : 'bg-[#F3F3F5] text-[#111111]/65 hover:text-[#111111]'
            }`}
          >
            {item.method} {item.path}
          </button>
        ))}
      </div>

      {/* Client <-> Server <-> Database sequence */}
      <div key={route.path} className="space-y-4 py-1">
        <div className="grid grid-cols-3 text-center font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#111111]/55">
          <span>Client</span>
          <span>{route.server}</span>
          <span>{route.store}</span>
        </div>

        <div className="relative space-y-4 border-y border-black/10 py-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#111111]" />
            <div className="relative h-[1.5px] flex-1 bg-black/15">
              <div
                className="h-full origin-left bg-[#7C3AED]"
                style={{ animation: 'viz-fill 0.7s ease-out forwards', transform: 'scaleX(0)' }}
              />
            </div>
            <span className="font-mono text-[0.68rem] text-[#111111]/75">{route.method}</span>
            <div className="relative h-[1.5px] flex-1 bg-black/15">
              <div
                className="h-full origin-left bg-[#7C3AED]"
                style={{ animation: 'viz-fill 0.7s ease-out 0.2s forwards', transform: 'scaleX(0)' }}
              />
            </div>
            <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#111111]/35" />
            <div className="relative h-[1.5px] flex-1 bg-black/10">
              <div
                className="h-full origin-right bg-[#111111]/70"
                style={{ animation: 'viz-fill 0.7s ease-out 0.5s forwards', transform: 'scaleX(0)' }}
              />
            </div>
            <span className="font-mono text-[0.68rem] text-[#111111]/60">200 OK</span>
            <div className="relative h-[1.5px] flex-1 bg-black/10">
              <div
                className="h-full origin-right bg-[#111111]/70"
                style={{ animation: 'viz-fill 0.7s ease-out 0.35s forwards', transform: 'scaleX(0)' }}
              />
            </div>
            <span className="h-2 w-2 rounded-full bg-[#111111]/35" />
          </div>
        </div>

        <p className="font-mono text-[0.75rem] text-[#111111]/70">
          {route.note} · <span className="text-[#7C3AED]">Pydantic / REST validated</span>
        </p>
      </div>
    </div>
  );
}

const DATASETS = {
  packets: {
    caption: 'Verified DPI test capture (77 packets)',
    bars: [
      { label: 'Forwarded', value: 71, max: 77, accent: true },
      { label: 'Dropped', value: 6, max: 77, accent: false },
      { label: 'Flows', value: 27, max: 77, accent: false },
      { label: 'Apps', value: 19, max: 77, accent: false },
    ],
  },
  architecture: {
    caption: 'Verified counts across featured projects',
    bars: [
      { label: 'Flask API', value: 14, max: 27, accent: false },
      { label: 'FastAPI', value: 9, max: 27, accent: true },
      { label: '16-D Vecs', value: 20, max: 27, accent: false },
      { label: 'DPI Tests', value: 5, max: 27, accent: false },
    ],
  },
} as const;

function DataAnalyticsViz() {
  const [datasetKey, setDatasetKey] = useState<'packets' | 'architecture'>('packets');
  const [hovered, setHovered] = useState<string | null>(null);
  const data = DATASETS[datasetKey];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {([
            ['packets', 'Packet Capture'],
            ['architecture', 'Repo Counts'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setDatasetKey(key)}
              className={`cursor-pointer px-2.5 py-1 text-[0.72rem] transition-colors ${
                datasetKey === key
                  ? 'bg-[#111111] text-white'
                  : 'bg-[#F3F3F5] text-[#111111]/65 hover:text-[#111111]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[0.68rem] text-[#111111]/50">{data.caption}</span>
      </div>

      <div className="grid grid-cols-4 items-end gap-4 border-b border-black/15 pt-6 pb-2" style={{ height: 185 }}>
        {data.bars.map((bar) => {
          const pct = Math.max(8, Math.round((bar.value / bar.max) * 100));
          const active = hovered === bar.label || bar.accent;
          return (
            <div
              key={bar.label}
              onMouseEnter={() => setHovered(bar.label)}
              onMouseLeave={() => setHovered(null)}
              className="flex h-full flex-col items-center justify-end gap-2"
            >
              <span className="font-mono text-[0.72rem] tabular-nums text-[#111111]">
                {bar.value}
              </span>
              <div
                className="w-full transition-all duration-500"
                style={{
                  height: `${pct}%`,
                  backgroundColor: active ? '#7C3AED' : '#1F1F24',
                  opacity: active ? 1 : 0.72,
                }}
              />
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-4 gap-4 text-center font-mono text-[0.7rem] text-[#111111]/65">
        {data.bars.map((bar) => (
          <span key={bar.label}>{bar.label}</span>
        ))}
      </div>
    </div>
  );
}

const DEPLOY_NODES = [
  { id: 'github', title: 'GitHub', sub: 'main branch push', icon: GitBranch, note: 'Version control & CI trigger' },
  { id: 'vercel', title: 'Vercel', sub: 'React / Vite UI', icon: Globe, note: 'Hosts frontend at own-ai-drab.vercel.app' },
  { id: 'render', title: 'Render', sub: 'FastAPI backend', icon: Server, note: 'Serves 9 Pydantic-validated endpoints' },
  { id: 'llm', title: 'Groq / Ollama', sub: 'LLM inference', icon: Database, note: 'Cloud Llama 3.3 or local Llama 3.2' },
] as const;

function CloudDeployViz() {
  const [selectedId, setSelectedId] = useState<string>('vercel');
  const current = DEPLOY_NODES.find((n) => n.id === selectedId) ?? DEPLOY_NODES[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-[0.72rem] font-mono text-[#111111]/55">
        <span>Split cloud deployment</span>
        <span className="inline-flex items-center gap-1 text-[#111111]/75">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#7C3AED]" strokeWidth={1.7} />
          Live architecture
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {DEPLOY_NODES.map((node) => {
          const Icon = node.icon;
          const isSelected = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`cursor-pointer border-t-2 p-3 text-left transition-colors ${
                isSelected
                  ? 'border-[#7C3AED] bg-[#F7F5FC]'
                  : 'border-black/12 bg-[#F8F8F8] hover:border-black/35'
              }`}
            >
              <Icon
                className={`h-4 w-4 ${isSelected ? 'text-[#7C3AED]' : 'text-[#111111]/65'}`}
                strokeWidth={1.6}
              />
              <p className="mt-2.5 text-[0.86rem] font-medium text-[#111111]">{node.title}</p>
              <p className="mt-0.5 font-mono text-[0.68rem] text-[#111111]/55">{node.sub}</p>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2.5 border-t border-black/10 pt-4 text-[0.84rem] text-[#111111]/75">
        <Cloud className="h-4 w-4 shrink-0 text-[#7C3AED]" strokeWidth={1.6} />
        <span>
          <strong className="font-medium text-[#111111]">{current.title}:</strong> {current.note}
        </span>
      </div>
    </div>
  );
}

export function EngineeringVisualizer({
  activeIndex,
  compact = false,
}: EngineeringVisualizerProps) {
  const labels = [
    '01 · Python Backend Development',
    '02 · Generative AI and Extraction',
    '03 · RAG and Vector Databases',
    '04 · API Development',
    '05 · Data Analytics',
    '06 · Cloud and Deployment',
  ];

  const renderDiagram = () => {
    switch (activeIndex) {
      case 0:
        return <PythonBackendViz />;
      case 1:
        return <GenAIExtractionViz />;
      case 2:
        return <RagVectorViz />;
      case 3:
        return <ApiFlowViz />;
      case 4:
        return <DataAnalyticsViz />;
      case 5:
      default:
        return <CloudDeployViz />;
    }
  };

  return (
    <div
      className={`w-full border-y border-black/12 bg-white px-5 sm:px-7 ${
        compact ? 'py-6' : 'py-7 lg:flex lg:min-h-[395px] lg:flex-col lg:justify-between'
      }`}
    >
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-black/[0.08] pb-3">
        <span className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#111111]/60">
          {labels[activeIndex] ?? labels[0]}
        </span>
        <span className="font-mono text-[0.7rem] text-[#7C3AED]">
          Interactive
        </span>
      </div>

      <div key={activeIndex} style={{ animation: 'viz-enter 0.35s ease-out both' }}>
        {renderDiagram()}
      </div>
    </div>
  );
}
