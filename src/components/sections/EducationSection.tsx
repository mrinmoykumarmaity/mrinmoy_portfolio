'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PORTFOLIO } from '@/data/portfolio';
import { MaskedHeading } from '../ui/MaskedHeading';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;
      gsap.fromTo(
        '.edu-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      id="education"
      ref={sectionRef}
      className="scroll-mt-24 border-t border-black/[0.08] bg-[#F8F8F8] py-20 text-[#111111] sm:py-28"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#111111]/45">
              Experience &amp; Education
            </p>
            <MaskedHeading
              id="education-heading"
              text={'Practical training\n& academic foundation.'}
              as="h2"
              className="text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[1.08] tracking-[-0.035em] text-[#111111]"
            />
          </div>

          <div className="space-y-14 lg:col-span-7">
            {/* Experience */}
            <div>
              <p className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#111111]/45">
                Experience
              </p>
              <div className="edu-reveal border-l border-[#EF008C]/55 pl-6 sm:pl-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9200FF]">
                  {PORTFOLIO.experience.period}
                </p>
                <h3
                  className="mt-2 font-light tracking-[-0.025em] text-[#111111]"
                  style={{ fontSize: 'clamp(1.3rem, 2.1vw, 1.75rem)', lineHeight: 1.2 }}
                >
                  {PORTFOLIO.experience.role}
                </h3>
                <p className="mt-1 text-[0.98rem] font-normal text-[#111111]/82">
                  {PORTFOLIO.experience.organization} — {PORTFOLIO.experience.association}
                </p>
                <p className="mt-2 max-w-[60ch] text-[0.94rem] font-normal leading-[1.6] text-[#111111]/66">
                  {PORTFOLIO.experience.detail}
                </p>
              </div>
            </div>

            {/* Education timeline */}
            <div>
              <p className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#111111]/45">
                Education
              </p>
              <div className="space-y-6">
                {PORTFOLIO.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="edu-reveal border-l border-[#9200FF]/45 pl-6 sm:pl-8"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9200FF]">
                      {edu.period}
                    </p>
                    <h3 className="mt-1.5 text-[1.22rem] font-light tracking-[-0.02em] text-[#111111] sm:text-[1.4rem]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-[0.94rem] font-normal text-[#111111]/68">
                      {edu.institution}, {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* All 5 certifications from public/resume.pdf */}
            <div>
              <p className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#111111]/45">
                Certifications
              </p>
              <div className="divide-y divide-black/12 border-y border-black/12">
                {PORTFOLIO.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="edu-reveal grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#111111]/50 sm:col-span-3">
                      {cert.date}
                    </span>
                    <div className="sm:col-span-7">
                      <h4 className="text-[0.98rem] font-normal tracking-[-0.012em] text-[#111111]">
                        {cert.title}
                      </h4>
                    </div>
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#9200FF] sm:col-span-2 sm:text-right">
                      {cert.issuer}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
