'use client';

import { useRef } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PORTFOLIO } from '@/data/portfolio';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroSectionProps {
  introDone: boolean;
}

export function HeroSection({ introDone }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const footerBarRef = useRef<HTMLDivElement>(null);
  const { scrollTo, prefersReducedMotion } = useSmoothScroll();

  // Explicit fromTo guarantees scrollY === 0 ALWAYS renders opacity: 1, y: 0!
  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current || !contentRef.current) return;

      gsap.fromTo(
        contentRef.current,
        { opacity: 1, y: 0 },
        {
          opacity: 0,
          y: -44,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '72% top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      if (footerBarRef.current) {
        gsap.fromTo(
          footerBarRef.current,
          { opacity: 1 },
          {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '48% top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  // One-shot crisp masked entrance once intro completes (never alters contentRef opacity)
  useGSAP(
    () => {
      if (!introDone || prefersReducedMotion || !contentRef.current) return;
      gsap.fromTo(
        '.hero-line-inner',
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      );
    },
    { scope: sectionRef, dependencies: [introDone, prefersReducedMotion] },
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between px-6 pt-24 pb-8 sm:px-10 lg:px-14"
      aria-label="Hero introduction"
    >
      <div className="h-8" aria-hidden="true" />

      {/* Centered identity & two-line headline — always visible at scrollY = 0 */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto my-auto flex max-w-[1080px] flex-col items-center text-center"
      >
        <p className="mb-5 text-[0.82rem] font-normal tracking-[0.06em] text-white/75 sm:text-[0.9rem]">
          {PORTFOLIO.identity.name}
          <span className="mx-2.5 text-white/30" aria-hidden="true">
            ·
          </span>
          <span className="text-white/90">{PORTFOLIO.identity.role}</span>
        </p>

        <h1
          className="font-light tracking-[-0.032em] text-white"
          style={{
            fontSize: 'clamp(2.4rem, 5.2vw, 4.75rem)',
            lineHeight: 1.08,
          }}
        >
          <span className="block overflow-hidden pb-1">
            <span className="hero-line-inner block">{PORTFOLIO.identity.heroLineOne}</span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="hero-line-inner text-gradient-brand block font-light">
              {PORTFOLIO.identity.heroLineTwo}
            </span>
          </span>
        </h1>

        <p className="mt-5 max-w-[54ch] text-[0.96rem] font-normal tracking-[-0.01em] text-white/75 sm:text-[1.04rem]">
          {PORTFOLIO.identity.specialization}
        </p>

        <ul
          aria-label="Key verified qualifications"
          className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-white/82 drop-shadow-[0_1px_10px_rgba(12,0,46,0.9)] sm:text-[0.72rem]"
        >
          <li>BharatCares AI Intern</li>
          <li aria-hidden="true" className="hidden text-white/25 sm:inline">
            ·
          </li>
          <li>9 FastAPI + 14 Flask Routes</li>
          <li aria-hidden="true" className="hidden text-white/25 sm:inline">
            ·
          </li>
          <li>Local Ollama RAG</li>
          <li aria-hidden="true" className="hidden text-white/25 sm:inline">
            ·
          </li>
          <li>BCA Nov 2027</li>
        </ul>
      </div>

      {/* Minimal bottom utility bar with View Resume & Download Resume */}
      <div ref={footerBarRef} className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="h-px w-full bg-white/15" />

        <div className="grid grid-cols-1 items-center gap-3 pt-5 text-[0.84rem] font-normal tracking-[-0.005em] text-white/85 sm:grid-cols-3">
          <div className="text-left">
            <span>{PORTFOLIO.identity.roleLabel}</span>
          </div>

          <div className="sm:text-center">
            <MagneticButton strength={0.18}>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#projects');
                }}
                className="link-underline group text-white transition-colors hover:text-[#EF008C]"
              >
                <span>Explore my work</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            </MagneticButton>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:justify-end">
            <a
              href={PORTFOLIO.identity.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline group text-white/90 transition-colors hover:text-white"
            >
              <span>View Resume</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>
            <a
              href={PORTFOLIO.identity.resumeUrl}
              download={PORTFOLIO.identity.resumeDownloadName}
              className="link-underline group text-white/80 transition-colors hover:text-white"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
