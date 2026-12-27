import Image from 'next/image';
import type { ProjectCaseStudy } from '@/data/portfolio';

interface ProjectVisualProps {
  project: ProjectCaseStudy;
  className?: string;
}

/**
 * Displays real captured screenshots for deployed projects, paired with
 * restrained, crisp editorial plates for CLI / local-only / repo projects.
 */
export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  if (project.screenshotSrc) {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#F2F2F5] p-3.5 sm:p-6 ${className}`}>
        <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_18px_48px_rgba(12,0,46,0.1)]">
          <div className="flex h-7 shrink-0 items-center justify-between border-b border-black/[0.07] bg-[#FAFAFC] px-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-black/15" />
              <span className="h-2 w-2 rounded-full bg-black/15" />
              <span className="h-2 w-2 rounded-full bg-black/15" />
            </div>
            <span className="truncate font-mono text-[0.62rem] text-[#111111]/45">
              {project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '') : project.title}
            </span>
            <span className="w-6" aria-hidden="true" />
          </div>
          <div className="relative min-h-0 w-full flex-1">
            <Image
              src={project.screenshotSrc}
              alt={`${project.title} live interface`}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-left-top"
            />
          </div>
        </div>
      </div>
    );
  }

  switch (project.visualKey) {
    case 'vectordb-rag':
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F5F5F7] p-5 text-[#111111] sm:p-7 ${className}`}
        >
          <div className="flex items-center justify-between border-b border-black/10 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#111111]/55">
            <span>VectorDB RAG · Local Flask</span>
            <span>Ollama · nomic-embed-text</span>
          </div>

          <div className="my-auto grid grid-cols-1 gap-4 py-4">
            <div className="overflow-hidden rounded-xl border border-black/10 bg-white p-4 shadow-[0_8px_24px_rgba(17,17,17,0.05)]">
              <div className="mb-3 flex items-center justify-between text-[0.72rem]">
                <span className="font-medium text-[#111111]/85">2D Vector Space (20 × 16-dim)</span>
                <span className="font-mono text-[#6E35B8]">Cosine · Euclidean · Manhattan</span>
              </div>
              <svg viewBox="0 0 360 175" className="h-auto w-full" aria-hidden="true">
                <g stroke="rgba(17,17,17,0.06)" strokeWidth="1">
                  <line x1="0" y1="44" x2="360" y2="44" />
                  <line x1="0" y1="88" x2="360" y2="88" />
                  <line x1="0" y1="132" x2="360" y2="132" />
                  <line x1="90" y1="0" x2="90" y2="175" />
                  <line x1="180" y1="0" x2="180" y2="175" />
                  <line x1="270" y1="0" x2="270" y2="175" />
                </g>
                <g stroke="rgba(110,53,184,0.28)" strokeWidth="1.2">
                  <line x1="78" y1="62" x2="138" y2="96" />
                  <line x1="138" y1="96" x2="205" y2="54" />
                  <line x1="205" y1="54" x2="282" y2="82" />
                  <line x1="138" y1="96" x2="188" y2="136" />
                  <line x1="205" y1="54" x2="248" y2="128" />
                </g>
                {[
                  [78, 62, 5, '#0C002E'],
                  [102, 42, 4, '#6E35B8'],
                  [138, 96, 7.5, '#EF008C'],
                  [106, 138, 4.5, '#0C002E'],
                  [164, 68, 4, '#6E35B8'],
                  [205, 54, 6, '#9200FF'],
                  [188, 136, 4.5, '#EF008C'],
                  [248, 128, 5, '#0C002E'],
                  [282, 82, 6, '#6E35B8'],
                  [312, 120, 4, '#0C002E'],
                ].map(([cx, cy, r, fill], idx) => (
                  <circle
                    key={idx}
                    cx={cx as number}
                    cy={cy as number}
                    r={r as number}
                    fill={fill as string}
                    opacity="0.88"
                  />
                ))}
              </svg>
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-[0.68rem] text-[#111111]/70">
              <span className="rounded-md border border-black/10 bg-white px-2.5 py-1">Brute Force</span>
              <span className="rounded-md border border-black/10 bg-white px-2.5 py-1">KD-Tree</span>
              <span className="rounded-md border border-black/10 bg-white px-2.5 py-1">HNSW-style</span>
              <span className="rounded-md border border-black/10 bg-white px-2.5 py-1">14 REST routes</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-3 font-mono text-[0.68rem] text-[#111111]/55">
            <span>250-word chunks · 30 overlap</span>
            <span>Llama 3.2 local Q&amp;A</span>
          </div>
        </div>
      );

    case 'resumeparser-ai':
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F5F5F7] p-5 text-[#111111] sm:p-7 ${className}`}
        >
          <div className="flex items-center justify-between border-b border-black/10 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#111111]/55">
            <span>ResumeParser AI · Groq</span>
            <span>Llama 3.3 70B · Pydantic</span>
          </div>

          <div className="my-auto space-y-4 py-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {['Skills', 'Education', 'Experience', 'Projects'].map((sec) => (
                <div
                  key={sec}
                  className="rounded-lg border border-black/10 bg-white px-3 py-2 text-center text-[0.74rem] font-medium text-[#111111]/85 shadow-[0_4px_14px_rgba(17,17,17,0.04)]"
                >
                  {sec}
                </div>
              ))}
            </div>

            <div className="space-y-2 rounded-xl border border-black/10 bg-white p-4 shadow-[0_8px_24px_rgba(17,17,17,0.05)]">
              <div className="mb-1 flex items-center justify-between text-[0.72rem]">
                <span className="font-medium text-[#111111]/85">Validated JSON schema</span>
                <span className="font-mono text-[#6E35B8]">Pydantic typed</span>
              </div>
              {[
                ['Skills extraction', 'JSON'],
                ['Education', 'JSON'],
                ['Experience', 'JSON'],
                ['Projects', 'JSON'],
              ].map(([label, badge]) => (
                <div key={label} className="flex items-center justify-between border-b border-black/[0.06] py-1.5 text-[0.74rem] last:border-b-0">
                  <span className="text-[#111111]/78">{label}</span>
                  <span className="font-mono text-[0.66rem] text-[#6E35B8]">{badge}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-3 font-mono text-[0.68rem] text-[#111111]/55">
            <span>pypdf &amp; python-docx extraction</span>
            <span>0–100 score · missing-skill flags</span>
          </div>
        </div>
      );

    case 'packet-analyzer':
    default:
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0F1016] p-5 text-white sm:p-7 ${className}`}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="ml-2 font-mono text-[0.7rem] text-white/50">
                python main.py filter test_dpi.pcap filtered.pcap
              </span>
            </div>
            <span className="font-mono text-[0.68rem] text-white/40">stdlib</span>
          </div>

          <div className="my-auto space-y-2.5 py-5 font-mono text-[0.78rem] leading-relaxed text-white/80">
            <p className="text-white/45">$ py main.py analyze test_dpi.pcap --limit 0</p>
            <p>
              <span className="text-[#8be9b5]">OK</span> parsed{' '}
              <span className="text-white">77 / 77</span> packets · 0 errors
            </p>
            <p>
              <span className="text-[#c79bff]">FLOW</span> tracked{' '}
              <span className="text-white">27</span> bidirectional flows ·{' '}
              <span className="text-white">19</span> applications
            </p>
            <p>
              <span className="text-[#f48cb8]">META</span> TLS SNI · HTTP Host · DNS Query
            </p>
            <div className="pt-3">
              <div className="mb-1.5 flex justify-between text-[0.7rem] text-white/60">
                <span>71 forwarded (92.2%)</span>
                <span>6 dropped (7.8%)</span>
              </div>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full bg-[#c79bff]" style={{ width: '92.2%' }} />
                <div className="h-full bg-[#ff5a7a]" style={{ width: '7.8%' }} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[0.68rem] text-white/45">
            <span>Classic PCAP · Ethernet / IPv4 / TCP / UDP</span>
            <span>5 unit tests passing</span>
          </div>
        </div>
      );
  }
}
