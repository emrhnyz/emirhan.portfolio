"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import type { Mesh } from "three";

function FloatingShape() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.5}>
      <mesh ref={meshRef} scale={2.2}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#10b981"
          attach="material"
          distort={0.35}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          emissive="#064e3b"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

function SecondaryRing() {
  const ringRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    ringRef.current.rotation.x = Math.PI / 3;
  });

  return (
    <mesh ref={ringRef} position={[2.5, -0.5, -2]} scale={1.2}>
      <torusGeometry args={[1, 0.15, 16, 64]} />
      <meshStandardMaterial
        color="#3b82f6"
        metalness={0.9}
        roughness={0.1}
        emissive="#1e3a8a"
        emissiveIntensity={0.2}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

export default function HeroSceneInner() {
  return (
    <div className="absolute inset-0 -z-10 opacity-60">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#10b981" />
        <Stars radius={80} depth={50} count={2000} factor={3} fade speed={1} />
        <FloatingShape />
        <SecondaryRing />
      </Canvas>
    </div>
  );
}
