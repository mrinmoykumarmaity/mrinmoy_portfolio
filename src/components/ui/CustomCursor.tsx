'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

type CursorMode = 'default' | 'view' | 'interactive';

export function CustomCursor() {
  const glowRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    setEnabled(finePointer.matches);
    const onChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    finePointer.addEventListener('change', onChange);
    return () => finePointer.removeEventListener('change', onChange);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;

    const animate = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.18;
      currentY += dy * 0.18;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 180}px, ${currentY - 180}px, 0)`;
      }
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${currentX + 18}px, ${currentY - 16}px, 0)`;
      }

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      scheduleFrame();

      const el = e.target as HTMLElement | null;
      if (el?.closest('[data-cursor="view"]')) {
        setMode('view');
      } else if (el?.closest('a, button, [role="button"]')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => {
      setMode('default');
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 h-[360px] w-[360px] rounded-full transition-opacity duration-300 ${
          mode === 'interactive' ? 'opacity-20' : mode === 'view' ? 'opacity-50' : 'opacity-35'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(239, 0, 140, 0.24) 0%, rgba(146, 0, 255, 0.12) 38%, transparent 72%)',
          willChange: 'transform',
        }}
      />

      {/* Contextual minimal badge when hovering project showcase plates */}
      <div
        ref={badgeRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 flex items-center gap-1 rounded-full bg-[#100329]/90 px-3 py-1.5 text-[0.72rem] font-normal tracking-[0.04em] text-white backdrop-blur-md transition-opacity duration-200 ${
          mode === 'view' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform' }}
      >
        <span>View</span>
        <ArrowUpRight className="h-3 w-3 text-[#EF008C]" strokeWidth={1.8} />
      </div>
    </>
  );
}
