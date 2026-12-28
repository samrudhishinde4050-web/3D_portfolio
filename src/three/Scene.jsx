
import React from "react";
import { Canvas } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Stars,
  Sparkles
} from "@react-three/drei";

// Main 3D Globe
function Globe() {
  return (
    <group>

      {/* Main Globe */}
      <mesh>
        <sphereGeometry args={[1.35, 64, 64]} />
        <meshStandardMaterial
          color="#171044"
          roughness={0.3}
          metalness={0.8}
          emissive="#351080"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Wireframe Globe */}
      <mesh>
        <sphereGeometry args={[1.37, 24, 24]} />
        <meshBasicMaterial
          color="#a78bfa"
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Outer Glowing Ring */}
      <mesh rotation={[1.1, 0.3, 0.2]}>
        <torusGeometry args={[1.75, 0.025, 16, 120]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#9333ea"
          emissiveIntensity={2}
        />
      </mesh>

      {/* Second Ring */}
      <mesh rotation={[0.5, 1.1, 0.4]}>
        <torusGeometry args={[1.95, 0.012, 16, 120]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={2}
        />
      </mesh>

      {/* Small Floating Planet */}
      <mesh position={[2, 0.9, 0]}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshStandardMaterial
          color="#c084fc"
          emissive="#9333ea"
          emissiveIntensity={1.5}
          metalness={0.8}
        />
      </mesh>

      {/* Pink Planet */}
      <mesh position={[-1.9, -0.9, 0.2]}>
        <dodecahedronGeometry args={[0.25]} />
        <meshStandardMaterial
          color="#ec4899"
          emissive="#be185d"
          emissiveIntensity={0.8}
          roughness={0.2}
        />
      </mesh>

    </group>
  );
}

// Floating 3D Object
function TechObject() {
  return (
    <Float
      speed={1.5}
      rotationIntensity={0.4}
      floatIntensity={0.5}
    >
      <Globe />
    </Float>
  );
}

// Main Scene
function Scene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 6],
        fov: 45
      }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true
      }}
    >

      {/* Lighting */}
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[3, 3, 5]}
        intensity={2}
        color="#ffffff"
      />

      <pointLight
        position={[-3, -2, 3]}
        color="#a855f7"
        intensity={30}
      />

      <pointLight
        position={[3, 2, -2]}
        color="#6366f1"
        intensity={20}
      />

      {/* Background Stars */}
      <Stars
        radius={50}
        depth={50}
        count={1500}
        factor={3}
        saturation={0}
        fade
        speed={1}
      />

      {/* Glowing Particles */}
      <Sparkles
        count={100}
        scale={7}
        size={2}
        speed={0.4}
        color="#c084fc"
      />

      {/* Main Object */}
      <TechObject />

      {/* Mouse Controls */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.8}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI * 2 / 3}
      />

    </Canvas>
  );
}

export default Scene;
