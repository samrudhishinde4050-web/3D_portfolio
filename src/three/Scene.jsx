
import React from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";

function TechObject() {
  return (
    <group>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial
            color="#8b5cf6"
            roughness={0.2}
            metalness={0.7}
            wireframe
          />
        </mesh>

        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[1.5, 0.025, 16, 100]} />
          <meshStandardMaterial color="#c4b5fd" />
        </mesh>

        <mesh position={[1.7, 1, 0]}>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshStandardMaterial
            color="#a78bfa"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[-1.6, -1, 0]}>
          <dodecahedronGeometry args={[0.3]} />
          <meshStandardMaterial color="#ec4899" />
        </mesh>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 3, 5]} intensity={2} />
      <pointLight position={[-3, -2, 3]} color="#a855f7" intensity={20} />

      <Stars radius={50} count={100} factor={3} fade speed={1} />

      <TechObject />

      <OrbitControls
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1.5}
      />
    </Canvas>
  );
}

export default Scene;
