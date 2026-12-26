'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  RAYMARCH_FRAGMENT_SHADER,
  RAYMARCH_VERTEX_SHADER,
} from '@/shaders/liquidShaders';

interface LiquidMeshProps {
  /** 0 = active preloader organic morph, 1 = settled hero dark liquid centerpiece */
  progressRef: React.MutableRefObject<number>;
  /** Whether intro is still running */
  introActive: boolean;
}

export function LiquidMesh({ progressRef, introActive }: LiquidMeshProps) {
  const { size } = useThree();
  const pointerSmoothed = useRef(new THREE.Vector2(0, 0));

  const geometry = useMemo(() => new THREE.PlaneGeometry(2, 2), []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: RAYMARCH_VERTEX_SHADER,
        fragmentShader: RAYMARCH_FRAGMENT_SHADER,
        depthWrite: false,
        depthTest: false,
        uniforms: {
          uTime: { value: 0 },
          uMorph: { value: 0 },
          uScroll: { value: 0 },
          uIntro: { value: 1 },
          uResolution: { value: new THREE.Vector2(Math.max(1, size.width), Math.max(1, size.height)) },
          uPointer: { value: new THREE.Vector2(0, 0) },
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    material.uniforms.uResolution.value.set(
      Math.max(1, size.width),
      Math.max(1, size.height),
    );
  }, [size.width, size.height, material]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    pointerSmoothed.current.lerp(state.pointer, 1 - Math.exp(-dt * 4.0));

    // Compute hero scroll progress directly from live scrollY so it can NEVER get stuck at 1
    const vh = Math.max(1, window.innerHeight);
    const liveScroll = Math.max(0, Math.min(1, window.scrollY / vh));

    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uMorph.value = progressRef.current;
    material.uniforms.uScroll.value = THREE.MathUtils.lerp(
      material.uniforms.uScroll.value,
      liveScroll,
      1 - Math.exp(-dt * 12),
    );
    material.uniforms.uIntro.value = THREE.MathUtils.lerp(
      material.uniforms.uIntro.value,
      introActive ? 1.0 : 0.0,
      1 - Math.exp(-dt * 3.5),
    );
    material.uniforms.uPointer.value.copy(pointerSmoothed.current);
  });

  return <mesh geometry={geometry} material={material} frustumCulled={false} />;
}
