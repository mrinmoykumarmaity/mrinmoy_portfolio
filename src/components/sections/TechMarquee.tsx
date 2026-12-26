'use client';

import {
  Blocks,
  Boxes,
  Cloud,
  Code2,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Layers,
  Zap,
} from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

function TechGlyph({ name }: { name: string }) {
  const cls = 'h-4 w-4 shrink-0 opacity-75';
  const props = { strokeWidth: 1.5, 'aria-hidden': true as const };

  switch (name) {
    case 'python':
      return <Code2 className={cls} {...props} />;
    case 'fastapi':
      return <Zap className={cls} {...props} />;
    case 'flask':
      return <Flame className={cls} {...props} />;
    case 'react':
      return <Blocks className={cls} {...props} />;
    case 'postgresql':
      return <Database className={cls} {...props} />;
    case 'docker':
      return <Boxes className={cls} {...props} />;
    case 'github':
      return <GitBranch className={cls} {...props} />;
    case 'tensorflow':
      return <Cpu className={cls} {...props} />;
    case 'supabase':
      return <Layers className={cls} {...props} />;
    case 'aws':
      return <Cloud className={cls} {...props} />;
    default:
      return <Code2 className={cls} {...props} />;
  }
}

export function TechMarquee() {
  const items = [...PORTFOLIO.marqueeTechnologies, ...PORTFOLIO.marqueeTechnologies];

  return (
    <section
      aria-label="Technologies I work with"
      className="relative border-y border-black/[0.08] bg-white py-10 sm:py-12"
    >
      <div className="mx-auto mb-5 max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#111111]/45">
          Core stack &amp; tools
        </p>
      </div>

      <div className="marquee-wrapper marquee-mask overflow-hidden">
        <div className="marquee-track flex items-center gap-12 sm:gap-16">
          {items.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className="flex shrink-0 items-center gap-2.5 text-[#111111]/55 transition-opacity duration-300 hover:text-[#111111]"
            >
              <TechGlyph name={tech.icon} />
              <span className="whitespace-nowrap text-[1.05rem] font-light tracking-[-0.02em] sm:text-[1.2rem]">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
