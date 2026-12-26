'use client';

import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { LiquidMesh } from './LiquidMesh';
import { WebGLBoundary, useWebGLSupported } from './WebGLBoundary';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

interface LiquidSceneProps {
  progressRef: React.MutableRefObject<number>;
  introActive: boolean;
}

function StaticFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0C002E]">
      <div className="liquid-fallback-orb h-[min(68vw,480px)] w-[min(68vw,480px)] rounded-full opacity-75" />
    </div>
  );
}

export function LiquidScene({ progressRef, introActive }: LiquidSceneProps) {
  const webglSupported = useWebGLSupported();
  const { prefersReducedMotion } = useSmoothScroll();
  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const checkEnv = () => {
      setIsMobile(window.innerWidth < 768);
      const nav = navigator as Navigator & { deviceMemory?: number };
      const lowCores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2;
      const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
      setLowPower(lowCores || lowMem);
    };
    const onScroll = () => {
      const shouldRender = introActive || window.scrollY < window.innerHeight * 1.35;
      setInView(shouldRender);
    };
    checkEnv();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', checkEnv, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', checkEnv);
      window.removeEventListener('resize', onScroll);
    };
  }, [introActive]);

  if (!webglSupported || prefersReducedMotion || lowPower) {
    return <StaticFallback />;
  }

  return (
    <WebGLBoundary fallback={<StaticFallback />}>
      <div className="pointer-events-none absolute inset-0 h-full w-full">
        <Canvas
          style={{ width: '100%', height: '100%', display: 'block' }}
          dpr={isMobile ? [1, 1.2] : [1, 1.5]}
          frameloop={inView ? 'always' : 'demand'}
          orthographic
          camera={{ position: [0, 0, 1], zoom: 1 }}
          gl={{
            antialias: false,
            alpha: false,
            powerPreference: isMobile ? 'low-power' : 'high-performance',
          }}
        >
          <LiquidMesh
            progressRef={progressRef}
            introActive={introActive}
            isMobile={isMobile}
          />
        </Canvas>
      </div>
    </WebGLBoundary>
  );
}
