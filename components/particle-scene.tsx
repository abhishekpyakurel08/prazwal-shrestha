"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { ErrorInfo, MutableRefObject, ReactNode } from "react";
import * as THREE from "three";

type Level = {
  level: string;
  kanji: string;
  reading: string;
  meaning: string;
};

function getParticleTargets(character: string, count: number) {
  if (typeof document === "undefined") return new Float32Array(count * 3);

  const canvas = document.createElement("canvas");
  const size = 512;
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  const points = new Float32Array(count * 3);
  if (!context) return points;

  context.fillStyle = "#000";
  context.fillRect(0, 0, size, size);
  context.fillStyle = "#fff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "600 390px 'Noto Serif JP', 'Hiragino Mincho ProN', serif";
  context.fillText(character, size / 2, size / 2 + 5);
  const image = context.getImageData(0, 0, size, size).data;
  const candidates: number[] = [];

  for (let y = 44; y < size - 44; y += 3) {
    for (let x = 44; x < size - 44; x += 3) {
      if (image[(y * size + x) * 4] > 128) candidates.push(x, y);
    }
  }

  for (let index = 0; index < count; index += 1) {
    const candidate = candidates.length > 0
      ? Math.floor(Math.random() * (candidates.length / 2)) * 2
      : 0;
    points[index * 3] = candidates.length > 0 ? (candidates[candidate] - size / 2) / 76 : 0;
    points[index * 3 + 1] = candidates.length > 0 ? -(candidates[candidate + 1] - size / 2) / 76 : 0;
    points[index * 3 + 2] = (Math.random() - 0.5) * 0.16;
  }
  return points;
}

function InkParticles({
  character,
  count,
  visible,
  reducedMotion,
  mouse,
  color
}: {
  character: string;
  count: number;
  visible: boolean;
  reducedMotion: boolean;
  mouse: MutableRefObject<THREE.Vector2>;
  color: string;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const { invalidate } = useThree();
  const targets = useMemo(() => getParticleTargets(character, count), [character, count]);
  const current = useMemo(() => {
    if (reducedMotion) return new Float32Array(targets);
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (Math.random() - 0.5) * 6;
      positions[index * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[index * 3 + 2] = (Math.random() - 0.5) * 1.5;
    }
    return positions;
  }, [count, reducedMotion, targets]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !visible) return;
    const position = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const array = position.array as Float32Array;
    const step = Math.min(1, delta * 2.8);
    let isMorphing = false;
    for (let index = 0; index < count; index += 1) {
      const offset = index * 3;
      if (
        Math.abs(targets[offset] - array[offset]) > 0.002 ||
        Math.abs(targets[offset + 1] - array[offset + 1]) > 0.002 ||
        Math.abs(targets[offset + 2] - array[offset + 2]) > 0.002
      ) {
        isMorphing = true;
      }
      array[offset] += (targets[offset] - array[offset]) * step;
      array[offset + 1] += (targets[offset + 1] - array[offset + 1]) * step;
      array[offset + 2] += (targets[offset + 2] - array[offset + 2]) * step;
    }
    position.needsUpdate = true;
    if (!reducedMotion) {
      pointsRef.current.rotation.y += (mouse.current.x * 0.11 - pointsRef.current.rotation.y) * 0.035;
      pointsRef.current.rotation.x += (-mouse.current.y * 0.08 - pointsRef.current.rotation.x) * 0.035;
      pointsRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.012;
      invalidate();
    } else if (isMorphing) {
      invalidate();
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[current, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={count > 1200 ? 0.026 : 0.035}
        sizeAttenuation
        transparent
        opacity={0.9}
        depthWrite={false}
      />
    </points>
  );
}

class SceneErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("The Japanese character scene could not be rendered.", error, info);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function ParticleScene({ level }: { level: Level }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouse = useRef(new THREE.Vector2());
  const [isInView, setIsInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isSmall, setIsSmall] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const updateTheme = () => setIsDark(document.documentElement.classList.contains("dark"));
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "-10% 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = containerRef.current?.parentElement;
    if (!stage) return;
    const handlePointer = (event: PointerEvent) => {
      const bounds = stage.getBoundingClientRect();
      mouse.current.set(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        -((event.clientY - bounds.top) / bounds.height) * 2 + 1
      );
    };
    const resetPointer = () => mouse.current.set(0, 0);
    stage.addEventListener("pointermove", handlePointer);
    stage.addEventListener("pointerleave", resetPointer);
    return () => {
      stage.removeEventListener("pointermove", handlePointer);
      stage.removeEventListener("pointerleave", resetPointer);
    };
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sizeQuery = window.matchMedia("(max-width: 600px)");
    const updatePreferences = () => {
      setReducedMotion(motionQuery.matches);
      setIsSmall(sizeQuery.matches);
    };
    updatePreferences();
    motionQuery.addEventListener("change", updatePreferences);
    sizeQuery.addEventListener("change", updatePreferences);
    return () => {
      motionQuery.removeEventListener("change", updatePreferences);
      sizeQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  const count = isSmall ? 650 : 1900;
  const fallback = <div className="scene-error-fallback" aria-hidden="true">{level.kanji}</div>;

  return (
    <div id="hero-scene" className="particle-canvas" ref={containerRef} aria-hidden="true">
      <SceneErrorBoundary fallback={fallback}>
        <Canvas
          frameloop={isInView && !reducedMotion ? "always" : "demand"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 8], fov: 40 }}
          fallback={fallback}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.8} />
            <InkParticles
              character={level.kanji}
              count={count}
              visible={isInView}
              reducedMotion={reducedMotion}
              mouse={mouse}
              color={isDark ? "#DCE5F4" : "#16336B"}
            />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
