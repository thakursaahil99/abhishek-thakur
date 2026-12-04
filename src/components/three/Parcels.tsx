"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

type ParcelProps = {
  position: [number, number, number];
  scale: number;
  body: string;
  tape: string;
  speed: number;
  phase: number;
};

function Parcel({ position, scale, body, tape, speed, phase }: ParcelProps) {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime * speed + phase;
    g.rotation.x = phase + t * 0.35;
    g.rotation.y = phase * 0.5 + t * 0.45;
    g.position.y = position[1] + Math.sin(t * 1.3) * 0.28;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh>
        <boxGeometry args={[1.25, 0.9, 1]} />
        <meshStandardMaterial color={body} roughness={0.88} metalness={0.02} />
      </mesh>
      {/* packing tape across the lid */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.262, 0.912, 0.2]} />
        <meshStandardMaterial color={tape} roughness={0.45} metalness={0.05} />
      </mesh>
      {/* shipping label */}
      <mesh position={[0.32, 0.12, 0.503]}>
        <planeGeometry args={[0.42, 0.3]} />
        <meshStandardMaterial color="#f7f4ee" roughness={0.9} />
      </mesh>
    </group>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const scroll = typeof window !== "undefined" ? Math.min(window.scrollY / window.innerHeight, 1.5) : 0;
    const k = 1 - Math.pow(0.001, dt);
    g.rotation.y += (state.pointer.x * 0.3 - g.rotation.y) * k;
    g.rotation.x += (-state.pointer.y * 0.2 + scroll * 0.4 - g.rotation.x) * k;
    g.rotation.z += (scroll * 0.5 - g.rotation.z) * k;
  });
  return <group ref={ref}>{children}</group>;
}

const KRAFT = "#c99a62";
const KRAFT_D = "#a97c47";
const TAPE = "#e9d4ad";
const ACCENT = "#ffd23f";
const INK = "#0f3b2c";

// Arranged around the edges so they frame the portrait card in the middle.
const parcels: ParcelProps[] = [
  { position: [1.95, 2.2, 0.4], scale: 0.95, body: KRAFT, tape: TAPE, speed: 0.55, phase: 0.2 },
  { position: [-2.05, 1.5, -0.6], scale: 0.7, body: ACCENT, tape: "#fff1b8", speed: 0.7, phase: 1.3 },
  { position: [-1.9, -2.15, 0.6], scale: 0.9, body: KRAFT_D, tape: TAPE, speed: 0.6, phase: 2.4 },
  { position: [2.1, -1.0, -0.8], scale: 0.6, body: INK, tape: ACCENT, speed: 0.8, phase: 3.1 },
  { position: [0.2, -2.75, -1.2], scale: 0.55, body: KRAFT, tape: ACCENT, speed: 0.65, phase: 4.2 },
  { position: [-0.5, 2.8, -1.6], scale: 0.5, body: INK, tape: TAPE, speed: 0.9, phase: 5.0 },
];

/** Floating parcels — the hero's 3D scene. Pauses when scrolled off-screen. */
export default function Parcels() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 10.5], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 5]} intensity={2.1} />
        <directionalLight position={[-5, -2, -3]} intensity={0.5} color={ACCENT} />
        <Rig>
          {parcels.map((p, i) => (
            <Parcel key={i} {...p} />
          ))}
        </Rig>
      </Canvas>
    </div>
  );
}
