/**
 * HeroScene — Premium 3D background for the Hero section.
 *
 * Design intent:
 *   - A liquid chrome / frosted-glass icosahedron "neural core" floats
 *     at the right side of the hero, behind all content (opacity ~8–12%).
 *   - Surrounding it are three orbiting glass ring halos at offset angles.
 *   - A second, smaller distant sphere adds layered depth.
 *   - Mouse parallax tilts the group ≤4°.
 *   - Camera breathes slowly (45-second sine loop).
 *   - Rendering is paused when the browser tab is hidden.
 *   - On mobile: geometry is simplified, dpr is capped at 1.
 */

import { Suspense, useRef, useEffect, useState, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  MeshTransmissionMaterial,
  Environment,
  Float,
  MeshDistortMaterial,
} from "@react-three/drei";
import * as THREE from "three";

/* ─────────────────────────────────────────────
   Constants
───────────────────────────────────────────── */
const IS_MOBILE =
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 768px)").matches;

const ICOSA_DETAIL = IS_MOBILE ? 1 : 3;
const RING_SEGMENTS = IS_MOBILE ? 48 : 128;

/* ─────────────────────────────────────────────
   Mouse state shared across components
───────────────────────────────────────────── */
type MouseState = { x: number; y: number };

/* ─────────────────────────────────────────────
   Main neural core — liquid chrome icosahedron
───────────────────────────────────────────── */
function NeuralCore({ mouse }: { mouse: React.RefObject<MouseState> }) {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const g = groupRef.current;
    const m = mouse.current;

    if (!g) return;

    // Slow organic rotation
    g.rotation.y = t * 0.06 + (m?.x ?? 0) * 0.04;
    g.rotation.x = Math.sin(t * 0.04) * 0.18 + (m?.y ?? 0) * 0.04;
    g.rotation.z = Math.cos(t * 0.03) * 0.08;

    // Very gentle float offset (Float component handles most of this)
    g.position.y = Math.sin(t * 0.07) * 0.06;

    // Subtle morph via distortMaterial is handled internally
    if (meshRef.current) {
      // pulse scale slightly — feel alive
      const pulse = 1 + Math.sin(t * 0.5) * 0.008;
      meshRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={groupRef} position={[IS_MOBILE ? 0 : 2.2, 0, 0]}>
      {/* Primary glass sphere — MeshTransmissionMaterial */}
      <Float speed={0.6} rotationIntensity={0.05} floatIntensity={0.3}>
        <mesh ref={meshRef} castShadow>
          <icosahedronGeometry args={[1.35, ICOSA_DETAIL]} />
          <MeshTransmissionMaterial
            backside
            samples={IS_MOBILE ? 4 : 8}
            thickness={0.35}
            chromaticAberration={0.04}
            anisotropy={0.15}
            distortion={0.06}
            distortionScale={0.4}
            temporalDistortion={0.08}
            iridescence={0.3}
            iridescenceIOR={1.2}
            iridescenceThicknessRange={[0, 900]}
            color="#d8f0f8"
            transmission={0.96}
            roughness={0.04}
            metalness={0.0}
            ior={1.45}
            reflectivity={0.3}
            envMapIntensity={0.9}
            attenuationDistance={2.5}
            attenuationColor="#e8f8ff"
          />
        </mesh>

        {/* Inner chrome core — slightly smaller, solid metallic */}
        <mesh>
          <icosahedronGeometry args={[0.72, IS_MOBILE ? 1 : 2]} />
          <meshStandardMaterial
            color="#b8ccd4"
            metalness={0.95}
            roughness={0.06}
            envMapIntensity={1.2}
          />
        </mesh>
      </Float>

      {/* Ring halo 1 — horizontal */}
      <GlassRing
        radius={1.85}
        tube={0.015}
        rotation={[Math.PI / 2, 0, 0]}
        speed={0.11}
        opacity={0.22}
      />

      {/* Ring halo 2 — tilted 35° */}
      <GlassRing
        radius={2.2}
        tube={0.01}
        rotation={[Math.PI / 2 + 0.6, 0.3, 0]}
        speed={-0.07}
        opacity={0.14}
      />

      {/* Ring halo 3 — almost vertical */}
      <GlassRing
        radius={2.55}
        tube={0.008}
        rotation={[0.1, 0.5, Math.PI / 2 + 0.2]}
        speed={0.05}
        opacity={0.1}
      />
    </group>
  );
}

/* ─────────────────────────────────────────────
   Orbiting glass ring halo
───────────────────────────────────────────── */
function GlassRing({
  radius,
  tube,
  rotation,
  speed,
  opacity,
}: {
  radius: number;
  tube: number;
  rotation: [number, number, number];
  speed: number;
  opacity: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * speed;
    }
  });

  return (
    <mesh ref={ref} rotation={rotation as unknown as THREE.Euler}>
      <torusGeometry args={[radius, tube, 16, RING_SEGMENTS]} />
      <meshStandardMaterial
        color="#a8e8f8"
        metalness={0.6}
        roughness={0.1}
        transparent
        opacity={opacity}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

/* ─────────────────────────────────────────────
   Secondary distant small sphere
───────────────────────────────────────────── */
function DistantSphere({ mouse }: { mouse: React.RefObject<MouseState> }) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.x =
        (IS_MOBILE ? -1.2 : -2.8) + Math.sin(t * 0.04) * 0.3 + (mouse.current?.x ?? 0) * 0.08;
      ref.current.position.y = 0.4 + Math.cos(t * 0.05) * 0.2;
      ref.current.rotation.y = t * 0.1;
      ref.current.rotation.x = t * 0.06;
    }
  });

  return (
    <mesh ref={ref} position={[IS_MOBILE ? -1.2 : -2.8, 0.4, -1.5]}>
      <sphereGeometry args={[0.38, 32, 32]} />
      <MeshDistortMaterial
        color="#c4d8e8"
        metalness={0.88}
        roughness={0.08}
        distort={0.35}
        speed={1.4}
        transparent
        opacity={0.55}
        envMapIntensity={1.0}
      />
    </mesh>
  );
}

/* ─────────────────────────────────────────────
   Camera breathing + mouse parallax
───────────────────────────────────────────── */
function CameraRig({ mouse }: { mouse: React.RefObject<MouseState> }) {
  const { camera } = useThree();
  const vec = useRef(new THREE.Vector3());

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const m = mouse.current;

    // Camera breathe — 45s loop
    const breatheZ = 5.8 + Math.sin(t * (Math.PI * 2) / 45) * 0.18;
    const breatheY = Math.sin(t * (Math.PI * 2) / 55) * 0.06;

    // Mouse parallax — max ≤4°  →  at fov≈50, ≈0.14 units shift
    const targetX = (m?.x ?? 0) * 0.14;
    const targetY = -(m?.y ?? 0) * 0.10;

    vec.current.set(targetX, targetY + breatheY, breatheZ);

    camera.position.lerp(vec.current, 0.025);
    camera.lookAt(IS_MOBILE ? 0 : 1.0, 0, 0);
  });

  return null;
}

/* ─────────────────────────────────────────────
   Ambient soft point lights
───────────────────────────────────────────── */
function Lighting() {
  return (
    <>
      {/* Key light — soft warm-white from upper-right */}
      <directionalLight
        position={[4, 6, 3]}
        intensity={0.35}
        color="#e8f4ff"
      />
      {/* Fill — soft cyan tint from left */}
      <pointLight position={[-4, 2, 2]} intensity={0.25} color="#67E8F9" distance={12} decay={2} />
      {/* Rim — very soft purple from below-back */}
      <pointLight position={[2, -4, -3]} intensity={0.18} color="#C4B5FD" distance={10} decay={2} />
      {/* Ambient */}
      <ambientLight intensity={0.08} color="#ffffff" />
    </>
  );
}

/* ─────────────────────────────────────────────
   Inner scene — owns frame loop
───────────────────────────────────────────── */
function Scene({ mouse }: { mouse: React.RefObject<MouseState> }) {
  return (
    <>
      <CameraRig mouse={mouse} />
      <Lighting />
      <Environment preset="city" />
      <NeuralCore mouse={mouse} />
      <DistantSphere mouse={mouse} />
    </>
  );
}

/* ─────────────────────────────────────────────
   HeroScene — exported component
───────────────────────────────────────────── */
export function HeroScene() {
  const mouse = useRef<MouseState>({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);
  const frameloopRef = useRef<"always" | "demand" | "never">("always");
  const [frameloop, setFrameloop] = useState<"always" | "demand" | "never">("always");

  /* Pause when tab hidden */
  useEffect(() => {
    const onVisibility = () => {
      const next = document.hidden ? "demand" : "always";
      frameloopRef.current = next;
      setFrameloop(next);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  /* Mouse tracking — normalised -1…1 */
  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouse.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: (e.clientY / window.innerHeight) * 2 - 1,
    };
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  /* Intersection observer — only render when section in view */
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!containerRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-scene-host"
      aria-hidden="true"
    >
      <Canvas
        frameloop={isVisible ? frameloop : "demand"}
        dpr={IS_MOBILE ? [1, 1] : [1, 1.5]}
        camera={{ position: [0, 0, 5.8], fov: 50, near: 0.1, far: 40 }}
        gl={{
          antialias: !IS_MOBILE,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  );
}
