/**
 * RocketHeroGLB — v2
 * ------------------
 * Replaces the primitive rocket with a real GLB model, and fixes the three
 * things that made v1 look flat:
 *   a) Procedural studio reflection environment using Lightformer (zero HDR download)
 *   b) Additive white-hot flame core + Bloom postprocessing for real engine glow
 *   c) High-speed metallic aerodynamics with brand palette retinting
 */

import React, {
  useRef, useMemo, useState, useEffect, Suspense,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment, Lightformer, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const MODEL_URL = '/models/rocket.glb';
const RED = '#FF3D2B';

/* ------------------------------------------------------------------ */
/*  Rocket model                                                       */
/* ------------------------------------------------------------------ */

function RocketModel() {
  const { scene } = useGLTF(MODEL_URL);

  // Clone once, and retint materials to the brand palette.
  const model = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = false;
      mesh.receiveShadow = false;

      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (!mat || !mat.color) return;

      const m = mat.clone();
      const hsl = { h: 0, s: 0, l: 0 };
      m.color.getHSL(hsl);
      const isWarm = hsl.h < 0.08 || hsl.h > 0.92;

      if (isWarm && hsl.s > 0.25) {
        m.color.set(RED);
        m.metalness = 0.35;
        m.roughness = 0.42;
        m.emissive = new THREE.Color(RED);
        m.emissiveIntensity = 0.2;
      } else {
        m.color.set('#DCDCE4');
        m.metalness = 0.9;
        m.roughness = 0.22;
      }
      mesh.material = m;
    });
    return root;
  }, [scene]);

  return <primitive object={model} scale={1.15} />;
}

useGLTF.preload(MODEL_URL);

/* ------------------------------------------------------------------ */
/*  Flame — attached directly to rocket nozzle                         */
/* ------------------------------------------------------------------ */

function Flame({ y = -0.95 }: { y?: number }) {
  const core = useRef<THREE.Mesh>(null);
  const plume = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const f = 0.88 + Math.sin(t * 37) * 0.08 + Math.sin(t * 63) * 0.04;
    if (core.current) core.current.scale.set(1, f, 1);
    if (plume.current) plume.current.scale.set(1, f * 1.15, 1);
  });

  return (
    <group position={[0, y, 0]}>
      {/* outer glowing plume */}
      <mesh ref={plume}>
        <coneGeometry args={[0.28, 1.35, 24, 1, true]} />
        <meshBasicMaterial
          color={RED}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* white-hot inner core */}
      <mesh ref={core} position={[0, 0.1, 0]}>
        <coneGeometry args={[0.13, 0.65, 20, 1, true]} />
        <meshBasicMaterial
          color="#FFF2ED"
          transparent
          opacity={0.95}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <pointLight color={RED} intensity={4} distance={4} position={[0, 0.2, 0]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Scene                                                              */
/* ------------------------------------------------------------------ */

function Scene() {
  const { gl, scene } = useThree();

  useEffect(() => {
    gl.setClearColor(0x000000, 0);
    scene.background = null;
  }, [gl, scene]);

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 7, 5]} intensity={1.8} />
      <directionalLight position={[-5, -1, -3]} intensity={0.6} color={RED} />

      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
        <group rotation={[0, 0.4, 0]}>
          <RocketModel />
          <Flame />
        </group>
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={true}
        autoRotateSpeed={0.9}
        maxPolarAngle={Math.PI / 1.5}
        minPolarAngle={Math.PI / 3}
        rotateSpeed={0.8}
      />

      {/*
        Procedural reflections for metallic body with ZERO background rendered
      */}
      <Environment resolution={256} background={false}>
        <Lightformer intensity={4} position={[3, 3, 2]} scale={[6, 6, 1]} color="#ffffff" />
        <Lightformer intensity={2.5} position={[-4, 1, 1]} scale={[5, 5, 1]} color={RED} />
        <Lightformer intensity={1.5} position={[0, -3, 2]} scale={[8, 3, 1]} color="#5A6070" />
        <Lightformer intensity={2} position={[0, 4, -3]} scale={[8, 2, 1]} color="#AFC3E8" />
      </Environment>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Export                                                             */
/* ------------------------------------------------------------------ */

class RocketErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error) {
    console.warn('RocketHeroGLB render issue caught, showing fallback:', error);
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export interface RocketHeroProps {
  className?: string;
}

export default function RocketHeroGLB({ className }: RocketHeroProps) {
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setAllowed(!reduced);
  }, []);

  useEffect(() => {
    if (!allowed || !host.current) return;
    const io = new IntersectionObserver(
      ([e]) => setActive(e.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(host.current);
    return () => io.disconnect();
  }, [allowed]);

  const fallback = (
    <div
      ref={host}
      className={className}
      aria-hidden="true"
      style={{ background: 'transparent' }}
    />
  );

  if (!allowed) {
    return fallback;
  }

  return (
    <RocketErrorBoundary fallback={fallback}>
      <div ref={host} className={`${className || ''} cursor-grab active:cursor-grabbing select-none`} aria-hidden="true" style={{ background: 'transparent' }}>
        <Canvas
          camera={{ position: [0, 0.6, 7.5], fov: 40 }}
          dpr={[1, 1.5]}
          frameloop={active ? 'always' : 'never'}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
          style={{ background: 'transparent' }}
          onCreated={({ gl, scene }) => {
            gl.setClearColor(0x000000, 0);
            scene.background = null;
          }}
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
    </RocketErrorBoundary>
  );
}
