'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Navbar } from './layout/Navbar';
import { Preloader } from './sections/Preloader';
import { HeroSection } from './sections/HeroSection';
import { TechMarquee } from './sections/TechMarquee';
import { AboutSection } from './sections/AboutSection';
import { ExpertiseSection } from './sections/ExpertiseSection';
import { ProjectsGallery } from './sections/ProjectsGallery';
import { EducationSection } from './sections/EducationSection';
import { Footer } from './layout/Footer';
import { useSmoothScroll } from './providers/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LiquidScene = dynamic(
  () => import('./three/LiquidScene').then((mod) => mod.LiquidScene),
  {
    ssr: false,
    loading: () => (
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0C002E]">
        <div className="liquid-fallback-orb h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full opacity-70" />
      </div>
    ),
  },
);

export function PortfolioExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [introActive, setIntroActive] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const { prefersReducedMotion, refreshScrollTrigger } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion) {
      progressRef.current = 1;
      setIntroActive(false);
      setIntroDone(true);
      return;
    }

    let seen = false;
    try {
      seen = sessionStorage.getItem('mm_intro_seen') === '1';
    } catch {
      seen = false;
    }

    if (seen) {
      progressRef.current = 1;
      setIntroActive(false);
      setIntroDone(true);
    } else {
      progressRef.current = 0;
      setIntroActive(true);
      setIntroDone(false);
    }
  }, [prefersReducedMotion]);

  const handleIntroComplete = useCallback(() => {
    setIntroActive(false);
    setIntroDone(true);
    window.setTimeout(() => {
      refreshScrollTrigger();
    }, 100);
  }, [refreshScrollTrigger]);

  useGSAP(
    () => {
      if (prefersReducedMotion || !rootRef.current) return;

      gsap.fromTo(
        '.white-transition-sheet',
        { borderTopLeftRadius: '44px', borderTopRightRadius: '44px' },
        {
          borderTopLeftRadius: '0px',
          borderTopRightRadius: '0px',
          ease: 'none',
          scrollTrigger: {
            trigger: '.white-transition-sheet',
            start: 'top 96%',
            end: 'top 18%',
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        '.white-transition-sheet',
        { borderBottomLeftRadius: '0px', borderBottomRightRadius: '0px' },
        {
          borderBottomLeftRadius: '44px',
          borderBottomRightRadius: '44px',
          ease: 'none',
          scrollTrigger: {
            trigger: '.white-transition-sheet',
            start: 'bottom 95%',
            end: 'bottom 25%',
            scrub: true,
          },
        },
      );
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#0C002E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#111111] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div
        className="pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden bg-[#0C002E]"
        aria-hidden="true"
      >
        <LiquidScene progressRef={progressRef} introActive={introActive} />
      </div>

      <Preloader
        active={introActive}
        progressRef={progressRef}
        onComplete={handleIntroComplete}
      />

      <div
        className={`transition-opacity duration-500 ${
          introActive ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <Navbar />
      </div>

      <main id="main-content" className="relative z-10">
        <div
          className={`transition-opacity duration-500 ${
            introActive ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          <HeroSection introDone={introDone} />
        </div>

        <div
          className="white-transition-sheet relative z-20 overflow-x-clip bg-white shadow-[0_-24px_80px_rgba(12,0,46,0.4)]"
          style={{ borderTopLeftRadius: '44px', borderTopRightRadius: '44px' }}
        >
          <TechMarquee />
          <AboutSection />
          <ProjectsGallery />
          <ExpertiseSection />
          <EducationSection />
        </div>

        <div className="relative z-20">
          <Footer />
        </div>
      </main>
    </div>
  );
}
