"use client";

import { useCssVar } from "@/hooks/use-css-var";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const RING_RADIUS = 1.6;
// Radius of the avatar photo in world units (avatar ≈ 0.66 of the canvas size).
// An invisible disc of that size hides the back half of the ring behind the photo.
const AVATAR_RADIUS = 1.24;

function Orbit() {
  const tilt = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const foreground = useCssVar("--foreground", "#171717");
  const muted = useCssVar("--muted-foreground", "#6b6b6b");

  // Three spheres spread around the ring, different sizes
  const spheres = useMemo(
    () => [
      { angle: 0, size: 0.085 },
      { angle: (2 * Math.PI) / 3, size: 0.06 },
      { angle: (4 * Math.PI) / 3, size: 0.045 },
    ],
    []
  );

  useFrame((state, delta) => {
    if (spin.current) spin.current.rotation.z += delta * 0.35;
    if (tilt.current) {
      // Subtle pointer parallax around the base tilt
      const targetX = 1.15 + state.pointer.y * 0.18;
      const targetY = -0.35 + state.pointer.x * 0.25;
      tilt.current.rotation.x = THREE.MathUtils.lerp(tilt.current.rotation.x, targetX, 0.06);
      tilt.current.rotation.y = THREE.MathUtils.lerp(tilt.current.rotation.y, targetY, 0.06);
    }
  });

  return (
    <>
      {/* Occluder: writes depth only, so the ring's back half disappears behind the photo */}
      <mesh renderOrder={-1}>
        <circleGeometry args={[AVATAR_RADIUS, 64]} />
        <meshBasicMaterial colorWrite={false} />
      </mesh>
    <group ref={tilt} rotation={[1.15, -0.35, 0]}>
      {/* Main ring */}
      <mesh>
        <torusGeometry args={[RING_RADIUS, 0.012, 16, 160]} />
        <meshBasicMaterial color={foreground} transparent opacity={0.55} />
      </mesh>
      {/* Faint outer ring for depth */}
      <mesh>
        <torusGeometry args={[RING_RADIUS + 0.16, 0.005, 12, 160]} />
        <meshBasicMaterial color={muted} transparent opacity={0.35} />
      </mesh>
      <group ref={spin}>
        {spheres.map(({ angle, size }) => (
          <mesh
            key={angle}
            position={[Math.cos(angle) * RING_RADIUS, Math.sin(angle) * RING_RADIUS, 0]}
          >
            <sphereGeometry args={[size, 24, 24]} />
            <meshBasicMaterial color={foreground} />
          </mesh>
        ))}
      </group>
    </group>
    </>
  );
}

export default function OrbitScene() {
  return (
    <Canvas
      aria-hidden
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 4.6], fov: 45 }}
      style={{ pointerEvents: "none" }}
    >
      <Orbit />
    </Canvas>
  );
}
