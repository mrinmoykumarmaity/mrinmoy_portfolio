'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PORTFOLIO, type ProjectCaseStudy } from '@/data/portfolio';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ProjectVisual } from './ProjectVisual';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function getLayoutClasses(variant: ProjectCaseStudy['layoutVariant']) {
  switch (variant) {
    case 'full-flagship':
      return { wrapper: 'lg:col-span-12', aspect: 'aspect-[16/10]' };
    case 'wide-left':
      return { wrapper: 'lg:col-span-7', aspect: 'aspect-[16/10]' };
    case 'tall-right':
      return { wrapper: 'lg:col-span-5 lg:mt-20', aspect: 'aspect-[4/4.2]' };
    case 'center-offset':
      return { wrapper: 'lg:col-span-5', aspect: 'aspect-[4/3.6]' };
    case 'wide-right':
    default:
      return { wrapper: 'lg:col-span-7 lg:mt-16', aspect: 'aspect-[16/9.8]' };
  }
}

export function ProjectsGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const cards = gsap.utils.toArray<HTMLElement>('.project-entry', sectionRef.current);
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          },
        );
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="scroll-mt-24 bg-white py-20 text-[#111111] sm:py-28 lg:py-32"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-14">
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#111111]/45">
              Featured work
            </p>
            <MaskedHeading
              id="projects-heading"
              text="Selected projects"
              as="h2"
              className="text-[clamp(2.15rem,4.4vw,4rem)] font-light leading-[1.05] tracking-[-0.038em] text-[#111111]"
            />
          </div>
          <p className="max-w-[40ch] text-[0.94rem] font-normal leading-[1.6] text-[#111111]/65">
            Five featured builds led by TracePilot, spanning agentic incident investigation, Generative AI assistants, local RAG search, candidate screening, and deep packet inspection.
          </p>
        </div>

        {/* Asymmetric editorial gallery with flagship spotlight first */}
        <div className="grid grid-cols-1 gap-y-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
          {PORTFOLIO.projects.map((project) => {
            const layout = getLayoutClasses(project.layoutVariant);

            if (project.flagship) {
              return (
                <article
                  key={project.slug}
                  className={`project-entry ${layout.wrapper} rounded-3xl border border-black/12 bg-[#FAFAFC] p-5 sm:p-8 lg:p-10`}
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                    <Link
                      href={`/projects/${project.slug}`}
                      data-cursor="view"
                      className="group block lg:col-span-7 focus-visible:outline-[#9200FF]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#100329]">
                        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                          <ProjectVisual project={project} />
                        </div>
                      </div>
                    </Link>

                    <div className="flex flex-col justify-between lg:col-span-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem] tracking-[0.1em]">
                          <span className="rounded-full bg-[#111111] px-2.5 py-0.5 text-white">
                            {project.number} · Flagship
                          </span>
                          {project.releaseTag ? (
                            <span className="rounded-full border border-[#7C3AED]/30 bg-[#F4EEFE] px-2.5 py-0.5 text-[#6D28D9]">
                              {project.releaseTag}
                            </span>
                          ) : null}
                        </div>

                        <Link
                          href={`/projects/${project.slug}`}
                          className="group mt-4 block focus-visible:outline-[#9200FF]"
                        >
                          <h3
                            className="font-light tracking-[-0.03em] text-[#111111] transition-colors group-hover:text-[#7C3AED]"
                            style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.15rem)', lineHeight: 1.14 }}
                          >
                            {project.title}
                          </h3>
                        </Link>

                        <p className="mt-3 text-[0.94rem] font-normal leading-[1.62] text-[#111111]/72">
                          {project.summary}
                        </p>

                        {/* Compact verified metrics row */}
                        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-black/10 py-4">
                          {(project.verifiedMetrics ?? []).slice(0, 4).map((m) => (
                            <div key={m.label}>
                              <dt className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[#111111]/52">
                                {m.label}
                              </dt>
                              <dd className="mt-0.5 text-[1.15rem] font-normal tracking-[-0.02em] text-[#111111] tabular-nums">
                                {m.value}
                              </dd>
                            </div>
                          ))}
                        </dl>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 8).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-black/10 bg-white px-2 py-0.5 font-mono text-[0.66rem] text-[#111111]/72"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.stack.length > 8 ? (
                            <span className="rounded-md border border-black/10 bg-white px-2 py-0.5 font-mono text-[0.66rem] text-[#111111]/55">
                              +{project.stack.length - 8} more
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <div className="mt-6 space-y-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-[0.8rem] font-normal text-white transition-colors hover:bg-[#7C3AED]"
                          >
                            <span>Read case study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                          </Link>
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#7C3AED]/45 bg-white px-4 py-2 text-[0.8rem] font-normal text-[#6D28D9] transition-colors hover:bg-[#F4EEFE]"
                            >
                              <span>Live Project</span>
                              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                            </a>
                          ) : null}
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 text-[0.8rem] font-normal text-[#111111] transition-colors hover:border-black/40"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                          </a>
                        </div>

                        {project.liveIsTemporary ? (
                          <p className="flex items-start gap-1.5 text-[0.74rem] leading-[1.45] text-[#111111]/58">
                            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED]" strokeWidth={1.7} aria-hidden="true" />
                            <span>
                              Live link uses a temporary Cloudflare tunnel; if offline, inspect all 6 repository screenshots inside the case study or run via Docker.
                            </span>
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article key={project.slug} className={`project-entry ${layout.wrapper}`}>
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="view"
                  className="group block focus-visible:outline-[#9200FF]"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-2xl border border-black/10 bg-[#100329] ${layout.aspect}`}
                  >
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                      <ProjectVisual project={project} />
                    </div>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-black/12 pb-5">
                    <div>
                      <div className="flex items-center gap-3 font-mono text-[0.72rem] tracking-[0.12em] text-[#111111]/48">
                        <span className="text-[#9200FF]">{project.number}</span>
                        <span>{project.category}</span>
                      </div>
                      <h3
                        className="mt-1.5 font-light tracking-[-0.025em] text-[#111111] transition-colors group-hover:text-[#9200FF]"
                        style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)', lineHeight: 1.15 }}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-2 max-w-[54ch] text-[0.92rem] font-normal leading-[1.6] text-[#111111]/70">
                        {project.subtitle}
                      </p>
                    </div>

                    <ArrowUpRight
                      className="mt-2 h-6 w-6 shrink-0 text-[#111111]/45 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#EF008C]"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                  </div>
                </Link>

                {/* Direct external repo / demo links */}
                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8rem] font-normal text-[#111111]/68">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="link-underline hover:text-[#111111]"
                  >
                    Read case study
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline hover:text-[#111111]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-[#9200FF] hover:text-[#EF008C]"
                    >
                      <span>Live demo</span>
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
