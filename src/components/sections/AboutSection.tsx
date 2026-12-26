'use client';

import { Fragment, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PORTFOLIO } from '@/data/portfolio';
import { MaskedHeading } from '../ui/MaskedHeading';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      gsap.fromTo(
        '.about-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-white py-24 text-[#111111] sm:py-32 lg:py-36"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#111111]/45">
              About
            </p>
            <MaskedHeading
              text={PORTFOLIO.identity.bioHeadline}
              as="h2"
              className="text-[clamp(2.1rem,4.1vw,3.6rem)] font-light leading-[1.07] tracking-[-0.035em] text-[#111111]"
              start="top 82%"
            />
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <div className="space-y-5 text-[1.06rem] font-light leading-[1.7] text-[#111111]/80 sm:text-[1.15rem]">
              {PORTFOLIO.identity.bioParagraphs.map((paragraph) => (
                <p key={paragraph} className="about-reveal max-w-[64ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-14 border-t border-black/12">
              {PORTFOLIO.identity.focusAreas.map((area) => (
                <div
                  key={area.number}
                  className="about-reveal grid grid-cols-1 gap-3 border-b border-black/12 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-xs tracking-[0.14em] text-[#9200FF] sm:col-span-2">
                    {area.number}
                  </span>
                  <h3 className="text-[1.15rem] font-normal tracking-[-0.02em] text-[#111111] sm:col-span-4">
                    {area.title}
                  </h3>
                  <p className="text-[0.94rem] font-normal leading-[1.6] text-[#111111]/68 sm:col-span-6">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Technical skills organized into the 7 requested categories */}
            <div className="about-reveal mt-14 border-t border-black/12 pt-8">
              <p className="mb-5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#111111]/45">
                Technical skills
              </p>
              <dl className="grid grid-cols-1 gap-x-6 gap-y-3.5 text-[0.92rem] sm:grid-cols-[235px_1fr]">
                {PORTFOLIO.skillGroups.map((group) => (
                  <Fragment key={group.category}>
                    <dt className="font-medium text-[#111111]">{group.category}</dt>
                    <dd className="font-normal leading-[1.55] text-[#111111]/70">
                      {group.items.join(', ')}
                    </dd>
                  </Fragment>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
