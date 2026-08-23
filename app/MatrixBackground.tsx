"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function RegalParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate 1,800 particles for a dense, high-end matrix field
  const particleCount = 1800;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 22;     // X
    positions[i + 1] = (Math.random() - 0.5) * 22; // Y
    positions[i + 2] = (Math.random() - 0.5) * 22; // Z
  }

  // Smooth buttery rotation loop
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.02;
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#d4af37" // Regal Champagne Gold
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </points>
  );
}

export default function MatrixBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <color attach="background" args={["#030712"]} /> {/* Deep Obsidian Slate */}
        <RegalParticleField />
      </Canvas>
    </div>
  );
}