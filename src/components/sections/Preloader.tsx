'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { PORTFOLIO } from '@/data/portfolio';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

interface PreloaderProps {
  active: boolean;
  progressRef: React.MutableRefObject<number>;
  onComplete: () => void;
}

const SEGMENTS = 10;

const BOOT_LOGS = [
  { verb: 'init', scope: 'portfolio/core', meta: 'next 15' },
  { verb: 'load', scope: 'projects/github', meta: '5 projects' },
  { verb: 'compile', scope: 'shaders/liquid', meta: 'webgl sdf' },
  { verb: 'prepare', scope: 'motion/scroll', meta: 'gsap + lenis' },
  { verb: 'verify', scope: 'layout/ui', meta: 'ready' },
] as const;

export function Preloader({ active, progressRef, onComplete }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);
  const [percent, setPercent] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const { lockScroll, prefersReducedMotion } = useSmoothScroll();

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    timelineRef.current?.kill();
    progressRef.current = 1;
    setPercent(100);
    setStepIndex(PORTFOLIO.preloaderSteps.length - 1);

    try {
      sessionStorage.setItem('mm_intro_seen', '1');
    } catch {
      // ignore storage restrictions
    }

    if (overlayRef.current && !prefersReducedMotion) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.55,
        ease: 'power3.inOut',
        onComplete: () => {
          lockScroll(false);
          onComplete();
        },
      });
    } else {
      lockScroll(false);
      onComplete();
    }
  }, [lockScroll, onComplete, prefersReducedMotion, progressRef]);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion) {
      finishIntro();
      return;
    }

    lockScroll(true);
    const proxy = { value: 0 };

    const tl = gsap.timeline({
      onComplete: finishIntro,
    });
    timelineRef.current = tl;

    tl.to(proxy, {
      value: 100,
      duration: 1.35,
      ease: 'power2.inOut',
      onUpdate: () => {
        const rounded = Math.round(proxy.value);
        progressRef.current = proxy.value / 100;
        setPercent(rounded);
        const idx = Math.min(
          PORTFOLIO.preloaderSteps.length - 1,
          Math.floor((proxy.value / 100) * PORTFOLIO.preloaderSteps.length),
        );
        setStepIndex(idx);
      },
    });

    const safetyTimer = window.setTimeout(finishIntro, 2400);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener('keydown', onKeyDown);
      tl.kill();
    };
  }, [active, finishIntro, lockScroll, prefersReducedMotion, progressRef]);

  if (!active) return null;

  const filledSegments = Math.floor((percent / 100) * SEGMENTS);

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Portfolio loading sequence"
      className="fixed inset-0 z-[60] flex flex-col justify-between px-6 py-6 sm:px-10 lg:px-14"
    >
      {/* Top right — clean pill with ESC hint */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-end">
        <button
          type="button"
          onClick={finishIntro}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-1.5 text-[0.76rem] font-normal tracking-[0.01em] text-white/85 backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10 hover:text-white"
        >
          <span>Skip intro</span>
          <span className="rounded border border-white/20 px-1.5 py-0.5 font-mono text-[0.62rem] uppercase text-white/60">
            ESC
          </span>
        </button>
      </div>

      {/* Bottom engineering sequence + large light counter */}
      <div className="mx-auto w-full max-w-[1440px] pb-2">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <ul className="mb-3 hidden space-y-1 font-mono text-[0.72rem] sm:block" aria-hidden="true">
              {BOOT_LOGS.map((entry, idx) => {
                if (idx > stepIndex) return null;
                const done = idx < stepIndex || percent >= 100;
                return (
                  <li
                    key={entry.verb}
                    className={`flex items-center gap-4 ${done ? 'text-white/40' : 'text-white/85'}`}
                  >
                    <span className="w-24 shrink-0 whitespace-nowrap">
                      {done ? '✓' : '→'} {entry.verb}
                    </span>
                    <span className="w-32 shrink-0 text-white/50">{entry.scope}</span>
                    <span className={done ? 'text-white/35' : 'text-[#EF008C]'}>
                      {done ? entry.meta : 'running'}
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="text-[1.45rem] font-light tracking-[-0.03em] text-white sm:text-[2.1rem] leading-none">
              {PORTFOLIO.preloaderSteps[stepIndex]}
              <span className="text-white/35">...</span>
            </p>
          </div>

          <div
            className="self-end font-light tabular-nums leading-none tracking-[-0.05em] text-white sm:self-auto"
            style={{ fontSize: 'clamp(2.85rem, 6.2vw, 4.75rem)' }}
          >
            {String(percent).padStart(2, '0')}
            <span className="ml-0.5 text-[0.42em] font-normal text-white/60">%</span>
          </div>
        </div>

        {/* Thin 10-segment progress line along the bottom */}
        <div className="grid grid-cols-10 gap-1.5" aria-hidden="true">
          {Array.from({ length: SEGMENTS }).map((_, idx) => {
            const isFilled = idx < filledSegments;
            const isActive = idx === filledSegments && percent < 100;
            const segProgress = isActive
              ? Math.max(0, Math.min(1, (percent - idx * 10) / 10))
              : isFilled
                ? 1
                : 0;
            return (
              <div
                key={idx}
                className="relative h-[1.5px] w-full overflow-hidden bg-white/15"
              >
                <div
                  className="h-full origin-left bg-white/90 transition-transform duration-100"
                  style={{ transform: `scaleX(${segProgress})` }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
