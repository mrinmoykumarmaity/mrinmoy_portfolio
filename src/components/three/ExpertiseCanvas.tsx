'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { PORTFOLIO, type ExpertiseItem } from '@/data/portfolio';
import { WebGLBoundary, useWebGLSupported } from './WebGLBoundary';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

function SmoothGlassSculpture({ activeItem }: { activeItem: ExpertiseItem }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointerSmooth = useRef(new THREE.Vector2(0, 0));
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const targetColor = useMemo(() => new THREE.Color(), []);
  const targetAtten = useMemo(() => new THREE.Color(), []);

  // Calm, smooth architectural glass forms — zero aggressive noise spikes
  const geometries = useMemo(
    () => ({
      icosahedron: new THREE.SphereGeometry(1.18, 64, 64),
      torusKnot: new THREE.TorusKnotGeometry(0.8, 0.27, 160, 36, 2, 3),
      sphereCluster: new THREE.SphereGeometry(0.88, 48, 48),
      torus: new THREE.TorusGeometry(0.92, 0.34, 48, 128),
      octahedron: new THREE.CapsuleGeometry(0.76, 0.85, 32, 64),
      dodecahedron: new THREE.TorusGeometry(0.85, 0.22, 48, 128),
    }),
    [],
  );

  const satGeo = useMemo(() => new THREE.SphereGeometry(0.36, 36, 36), []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      satGeo.dispose();
    };
  }, [geometries, satGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    pointerSmooth.current.lerp(state.pointer, 1 - Math.exp(-dt * 3.5));

    if (matRef.current) {
      targetColor.set('#2c1b45');
      targetAtten.set(activeItem.primaryColor).lerp(new THREE.Color('#7a4b9e'), 0.55);
      matRef.current.color.lerp(targetColor, dt * 3);
      matRef.current.emissive.lerp(targetAtten, dt * 3);
      matRef.current.emissiveIntensity = 0.14;
    }

    if (groupRef.current) {
      const breathe = 1 + Math.sin(t * 0.65) * 0.025;
      groupRef.current.scale.setScalar(breathe);
      groupRef.current.rotation.y += dt * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.24 + pointerSmooth.current.y * 0.22 + Math.sin(t * 0.35) * 0.08,
        dt * 2.5,
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        pointerSmooth.current.x * -0.14,
        dt * 2.5,
      );
    }
  });

  const activeGeo = geometries[activeItem.geometry];

  return (
    <group ref={groupRef}>
      <mesh geometry={activeGeo}>
        <meshPhysicalMaterial
          ref={matRef}
          color="#2c1b45"
          emissive="#5b3478"
          emissiveIntensity={0.16}
          roughness={0.34}
          metalness={0.14}
          clearcoat={0.85}
          clearcoatRoughness={0.28}
          reflectivity={0.85}
          iridescence={0.62}
          iridescenceIOR={1.32}
          iridescenceThicknessRange={[140, 380]}
        />
      </mesh>

      {activeItem.geometry === 'sphereCluster' && (
        <>
          <mesh geometry={satGeo} position={[1.05, 0.48, 0.35]}>
            <meshPhysicalMaterial
              color="#3a2359"
              roughness={0.12}
              metalness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.06}
              iridescence={0.5}
              iridescenceIOR={1.3}
            />
          </mesh>
          <mesh geometry={satGeo} position={[-0.95, -0.45, 0.42]} scale={0.78}>
            <meshPhysicalMaterial
              color="#3a2359"
              roughness={0.12}
              metalness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.06}
              iridescence={0.5}
              iridescenceIOR={1.3}
            />
          </mesh>
        </>
      )}

      {activeItem.geometry === 'dodecahedron' && (
        <mesh geometry={geometries.dodecahedron} rotation={[Math.PI * 0.42, 0.4, 0]} scale={0.82}>
          <meshPhysicalMaterial
            color="#35204f"
            roughness={0.14}
            metalness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.6}
            iridescenceIOR={1.3}
          />
        </mesh>
      )}
    </group>
  );
}

function ExpertiseFallback({ activeItem }: { activeItem: ExpertiseItem }) {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-3xl bg-[#0C002E]">
      <div
        className="h-56 w-56 rounded-full transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 35% 30%, rgba(212, 184, 232, 0.55), transparent 56%), radial-gradient(circle at 68% 68%, ${activeItem.primaryColor}45, #1b0e33 78%)`,
          boxShadow: 'inset 0 0 40px rgba(255,255,255,0.12)',
        }}
      />
    </div>
  );
}

export function ExpertiseCanvas({ activeIndex }: { activeIndex: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const webglSupported = useWebGLSupported();
  const { prefersReducedMotion } = useSmoothScroll();

  const activeItem = PORTFOLIO.expertise[activeIndex] ?? PORTFOLIO.expertise[0];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[460px] w-full overflow-hidden rounded-3xl border border-black/[0.08] bg-[#0C002E]"
    >
      {/* Subtle calm plum atmospheric light */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(122, 70, 148, 0.28), transparent 64%)',
        }}
      />

      {!webglSupported || prefersReducedMotion ? (
        <ExpertiseFallback activeItem={activeItem} />
      ) : (
        <WebGLBoundary fallback={<ExpertiseFallback activeItem={activeItem} />}>
          <Canvas
            style={{ width: '100%', height: '100%', display: 'block' }}
            dpr={[1, 1.5]}
            frameloop={inView ? 'always' : 'demand'}
            camera={{ position: [0, 0, 4.15], fov: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={0.28} />
            <directionalLight position={[4, 5, 5]} intensity={1.15} color="#f7eeff" />
            <directionalLight position={[-4, -3, 3]} intensity={0.45} color="#e5a0c8" />
            <Environment resolution={256} frames={1}>
              <Lightformer
                form="circle"
                intensity={1.6}
                color="#f3e8ff"
                position={[0, 7, 4]}
                scale={16}
                rotation={[Math.PI / 2, 0, 0]}
              />
              <Lightformer
                form="circle"
                intensity={1.25}
                color="#ffc7e6"
                position={[-8, 2, 4]}
                scale={14}
                rotation={[0, Math.PI / 2.2, 0]}
              />
              <Lightformer
                form="circle"
                intensity={0.95}
                color="#c79bff"
                position={[8, -3, 3]}
                scale={12}
                rotation={[0, -Math.PI / 2, 0]}
              />
            </Environment>
            <SmoothGlassSculpture activeItem={activeItem} />
          </Canvas>
        </WebGLBoundary>
      )}

      {/* Minimal active state metadata */}
      <div className="pointer-events-none absolute inset-x-6 bottom-5 flex items-end justify-between text-[0.68rem] uppercase tracking-[0.14em] text-white/60">
        <span className="font-mono">{activeItem.number} / 06</span>
        <span className="text-right font-normal text-white/80">{activeItem.title}</span>
      </div>
    </div>
  );
}
