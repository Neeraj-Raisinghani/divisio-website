"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

// Literal hex (Three.js materials don't read CSS vars): --brand, --surface, --on-brand.
const BRAND = "#FF5E1F";
const NODE_COLOR = "#FFFFFF";

// Same 5 people and settled ("after") transfers already used in DebtGraph.tsx
// — 10 people / 45 possible transfers scales down to this 5-person / 9-edge
// example consistently used across the site, reduced to 3 settling payments.
const NODES = [
  { id: "A", label: "Arjun", pos: [-2.2, 0.6, 0.4] as const },
  { id: "P", label: "Priya", pos: [0.6, 1.3, -0.6] as const },
  { id: "R", label: "Rohan", pos: [2.3, 0.2, 0.3] as const },
  { id: "S", label: "Sneha", pos: [-1.3, -1.2, -0.3] as const },
  { id: "Y", label: "You", pos: [1.4, -1.1, 0.5] as const },
];
const AFTER_EDGES: [string, string][] = [["Y", "A"], ["R", "P"], ["S", "Y"]];
const nm = Object.fromEntries(NODES.map((n) => [n.id, n]));

function Scene({ reduceMotion }: { reduceMotion: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reduceMotion || !group.current) return;
    group.current.rotation.y = state.clock.getElapsedTime() * 0.12;
  });

  const edgePoints = useMemo(
    () => AFTER_EDGES.map(([a, b]) => [new THREE.Vector3(...nm[a].pos), new THREE.Vector3(...nm[b].pos)] as const),
    []
  );

  return (
    <group ref={group}>
      {edgePoints.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color={BRAND} lineWidth={2} transparent opacity={0.8} />
      ))}
      {NODES.map((n) => (
        <group key={n.id} position={n.pos}>
          <mesh>
            <sphereGeometry args={[0.26, 24, 24]} />
            <meshStandardMaterial color={NODE_COLOR} roughness={0.4} metalness={0.05} />
          </mesh>
          <Html center distanceFactor={8} style={{ pointerEvents: "none" }}>
            <div style={{ fontFamily: "var(--font-body)", fontSize: 11, color: "var(--text-2)", whiteSpace: "nowrap", transform: "translateY(22px)" }}>
              {n.label}
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}

/**
 * Standalone 3D centerpiece visualizing the already-settled ("after") state
 * of the debt-simplification example used elsewhere on the site (same 5
 * people, same 3 settling transfers as DebtGraph.tsx / DebtPeakCard). This
 * is additive — the scroll-scrubbed 2D DebtGraph in DebtPeakCard stays as
 * the page's engineered peak; this is a separate, auto-rotating visual.
 */
export default function DebtGraph3D() {
  const shouldReduceMotion = !!useReducedMotion();

  return (
    <div style={{ width: "100%", height: 360 }}>
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.9} />
        <pointLight position={[4, 4, 4]} intensity={0.6} />
        <Scene reduceMotion={shouldReduceMotion} />
      </Canvas>
    </div>
  );
}
