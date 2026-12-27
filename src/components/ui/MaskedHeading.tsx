'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface MaskedHeadingProps {
  id?: string;
  text: string;
  as?: 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  gradient?: boolean;
  start?: string;
}

export function MaskedHeading({
  id,
  text,
  as = 'h2',
  className = '',
  gradient = false,
  start = 'top 84%',
}: MaskedHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  const lines = text.split('\n');

  useGSAP(
    () => {
      if (prefersReducedMotion || !containerRef.current) return;
      const words = containerRef.current.querySelectorAll('.word-mask-inner');
      if (!words.length) return;

      gsap.fromTo(
        words,
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.04,
          scrollTrigger: {
            trigger: containerRef.current,
            start,
            once: true,
          },
        },
      );
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, start] },
  );

  const Tag = as;

  if (as === 'span') {
    return (
      <span ref={containerRef} className="block">
        <Tag id={id} className={className} aria-label={text.replace(/\n/g, ' ')}>
          {lines.map((line, lineIndex) => {
            const words = line.split(' ');
            return (
              <span key={lineIndex} className="block">
                {words.map((word, wordIndex) => (
                  <span key={`${lineIndex}-${wordIndex}`}>
                    <span className="word-mask" aria-hidden="true">
                      <span
                        className={`word-mask-inner ${gradient ? 'text-gradient-brand' : ''}`}
                      >
                        {word}
                      </span>
                    </span>
                    {wordIndex < words.length - 1 ? ' ' : null}
                  </span>
                ))}
              </span>
            );
          })}
        </Tag>
      </span>
    );
  }

  return (
    <div ref={containerRef}>
      <Tag id={id} className={className} aria-label={text.replace(/\n/g, ' ')}>
        {lines.map((line, lineIndex) => {
          const words = line.split(' ');
          return (
            <span key={lineIndex} className="block">
              {words.map((word, wordIndex) => (
                <span key={`${lineIndex}-${wordIndex}`}>
                  <span className="word-mask" aria-hidden="true">
                    <span
                      className={`word-mask-inner ${gradient ? 'text-gradient-brand' : ''}`}
                    >
                      {word}
                    </span>
                  </span>
                  {wordIndex < words.length - 1 ? ' ' : null}
                </span>
              ))}
            </span>
          );
        })}
      </Tag>
    </div>
  );
}
