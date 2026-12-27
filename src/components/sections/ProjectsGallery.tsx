'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
          <p className="max-w-[38ch] text-[0.94rem] font-normal leading-[1.6] text-[#111111]/65">
            Four featured builds spanning Generative AI assistants, local RAG search, structured candidate screening, and pure-Python deep packet inspection.
          </p>
        </div>

        {/* Asymmetric editorial gallery */}
        <div className="grid grid-cols-1 gap-y-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
          {PORTFOLIO.projects.map((project) => {
            const layout = getLayoutClasses(project.layoutVariant);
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
