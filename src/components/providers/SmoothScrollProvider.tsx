'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  prefersReducedMotion: boolean;
  lockScroll: (locked: boolean) => void;
  scrollTo: (target: string | number, immediate?: boolean) => void;
  refreshScrollTrigger: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  prefersReducedMotion: false,
  lockScroll: () => {},
  scrollTo: () => {},
  refreshScrollTrigger: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPrefersReducedMotion(media.matches);
    syncMotion();
    media.addEventListener('change', syncMotion);
    return () => media.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    const handleScroll = () => ScrollTrigger.update();
    lenis.on('scroll', handleScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(tick);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Recalculate ScrollTrigger positions cleanly whenever navigating between routes
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
      return () => window.clearTimeout(timer);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname]);

  const lockScroll = useCallback((locked: boolean) => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = locked ? 'hidden' : '';
    if (lenisRef.current) {
      if (locked) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
  }, []);

  const scrollTo = useCallback((target: string | number, immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { immediate });
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
      return;
    }
    const cleanSelector = target.startsWith('/#') ? target.slice(1) : target;
    const el = document.querySelector(cleanSelector);
    if (el) {
      el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
    }
  }, []);

  const refreshScrollTrigger = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  const value = useMemo(
    () => ({
      prefersReducedMotion,
      lockScroll,
      scrollTo,
      refreshScrollTrigger,
    }),
    [prefersReducedMotion, lockScroll, scrollTo, refreshScrollTrigger],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
