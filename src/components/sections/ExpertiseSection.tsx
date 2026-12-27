'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PORTFOLIO } from '@/data/portfolio';
import { MaskedHeading } from '../ui/MaskedHeading';
import { EngineeringVisualizer } from './EngineeringVisualizer';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ExpertiseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const items = gsap.utils.toArray<HTMLElement>('.expertise-step', sectionRef.current);

      items.forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="scroll-mt-24 border-t border-black/[0.08] bg-[#FAFAFA] pt-28 pb-24 text-[#111111] sm:pt-32 sm:pb-28"
      aria-labelledby="expertise-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-14">
        <div className="mb-14 max-w-2xl sm:mb-20">
          <p className="mb-4 font-mono text-[0.72rem] font-normal uppercase tracking-[0.16em] text-[#111111]/50">
            Engineering &amp; Skills
          </p>
          <MaskedHeading
            id="expertise-heading"
            text={'How I build systems\nend to end.'}
            as="h2"
            className="text-[clamp(2rem,3.8vw,3.35rem)] font-light leading-[1.08] tracking-[-0.035em] text-[#111111]"
          />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Desktop sticky meaningful technical visualization on the left */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-28 self-start">
              <EngineeringVisualizer activeIndex={activeIndex} />
            </div>
          </div>

          {/* Right column: scrollable numbered descriptions (each stacks its viz on mobile/tablet) */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-black/12 border-y border-black/12">
              {PORTFOLIO.expertise.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <article
                    key={item.id}
                    className={`expertise-step py-9 transition-opacity duration-300 sm:py-12 ${
                      isActive ? 'opacity-100' : 'opacity-100 lg:opacity-72 lg:hover:opacity-100'
                    }`}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    {/* Tablet & Mobile: stack each visualization right with its description */}
                    <div className="mb-7 lg:hidden">
                      <EngineeringVisualizer activeIndex={index} compact />
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs tracking-[0.14em] transition-colors ${
                            isActive ? 'text-[#7C3AED]' : 'text-[#111111]/45'
                          }`}
                        >
                          {item.number}
                        </span>
                        <h3
                          className="font-light tracking-[-0.025em] text-[#111111]"
                          style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)', lineHeight: 1.18 }}
                        >
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2 font-mono text-[0.68rem] text-[#111111]/60">
                        {item.tags.map((tag, tagIdx) => (
                          <span key={tag}>
                            {tag}
                            {tagIdx < item.tags.length - 1 ? (
                              <span className="ml-2 text-black/20">/</span>
                            ) : null}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-4 max-w-[58ch] text-[0.96rem] font-normal leading-[1.68] text-[#111111]/72">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-2 text-[0.86rem] text-[#111111]/65">
                      <span className="font-medium text-[#111111]">Example:</span>
                      <Link
                        href={`/projects/${item.exampleProjectSlug}`}
                        className="link-underline group text-[#111111]/80 transition-colors hover:text-[#7C3AED]"
                      >
                        <span>{item.exampleLabel}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
