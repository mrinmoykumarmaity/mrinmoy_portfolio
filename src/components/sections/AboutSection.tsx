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
      className="scroll-mt-24 bg-white py-20 text-[#111111] sm:py-28 lg:py-32"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-5 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#111111]/55">
              About
            </p>
            <MaskedHeading
              id="about-heading"
              text={PORTFOLIO.identity.bioHeadline}
              as="h2"
              className="text-[clamp(2rem,4vw,3.45rem)] font-light leading-[1.08] tracking-[-0.035em] text-[#111111]"
              start="top 82%"
            />
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <div className="space-y-5 text-[1.02rem] font-normal leading-[1.72] text-[#111111]/80 sm:text-[1.1rem]">
              {PORTFOLIO.identity.bioParagraphs.map((paragraph) => (
                <p key={paragraph} className="about-reveal max-w-[62ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Technical skills organized into the 7 requested categories */}
            <div className="about-reveal mt-12 border-t border-black/12 pt-8">
              <p className="mb-5 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#111111]/55">
                Technical skills
              </p>
              <dl className="grid grid-cols-1 gap-x-6 gap-y-4 text-[0.92rem] sm:grid-cols-[235px_1fr]">
                {PORTFOLIO.skillGroups.map((group) => (
                  <Fragment key={group.category}>
                    <dt className="font-medium text-[#111111]">{group.category}</dt>
                    <dd className="font-normal leading-[1.58] text-[#111111]/72">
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
