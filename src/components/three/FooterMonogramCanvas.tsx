'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  FOOTER_MONOGRAM_FRAGMENT,
  FOOTER_MONOGRAM_VERTEX,
} from '@/shaders/expertiseShaders';
import { WebGLBoundary, useWebGLSupported } from './WebGLBoundary';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

function MonogramPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointerSmooth = useRef(new THREE.Vector2(0.5, 0.5));
  const hoverTarget = useRef(0);

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 420;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '300 390px "Geist", system-ui, -apple-system, sans-serif';
      ctx.fillText('MM', canvas.width / 2, canvas.height / 2 + 12);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  const geometry = useMemo(() => new THREE.PlaneGeometry(8.8, 3.6, 48, 24), []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: FOOTER_MONOGRAM_VERTEX,
        fragmentShader: FOOTER_MONOGRAM_FRAGMENT,
        transparent: true,
        uniforms: {
          uTexture: { value: texture },
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0.5, 0.5) },
          uHover: { value: 0 },
        },
      }),
    [texture],
  );

  useEffect(() => {
    return () => {
      texture.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [texture, geometry, material]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    material.uniforms.uTime.value = state.clock.elapsedTime;
    const uvTargetX = state.pointer.x * 0.5 + 0.5;
    const uvTargetY = state.pointer.y * 0.5 + 0.5;
    pointerSmooth.current.x = THREE.MathUtils.lerp(pointerSmooth.current.x, uvTargetX, dt * 6);
    pointerSmooth.current.y = THREE.MathUtils.lerp(pointerSmooth.current.y, uvTargetY, dt * 6);
    material.uniforms.uPointer.value.copy(pointerSmooth.current);
    material.uniforms.uHover.value = THREE.MathUtils.lerp(
      material.uniforms.uHover.value,
      hoverTarget.current,
      dt * 4,
    );
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      onPointerOver={() => {
        hoverTarget.current = 1;
      }}
      onPointerOut={() => {
        hoverTarget.current = 0;
      }}
    />
  );
}

function MonogramFallback() {
  return (
    <div
      className="select-none text-center font-light leading-[0.82] tracking-[-0.06em] text-white/[0.08]"
      style={{ fontSize: 'clamp(7rem, 26vw, 22rem)' }}
      aria-hidden="true"
    >
      MM
    </div>
  );
}

export function FooterMonogramCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const webglSupported = useWebGLSupported();
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '150px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[clamp(140px,22vw,280px)] w-full overflow-hidden"
      aria-hidden="true"
    >
      {!webglSupported || prefersReducedMotion ? (
        <MonogramFallback />
      ) : (
        <WebGLBoundary fallback={<MonogramFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={inView ? 'always' : 'demand'}
            camera={{ position: [0, 0, 4.4], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          >
            <MonogramPlane />
          </Canvas>
        </WebGLBoundary>
      )}
    </div>
  );
}
