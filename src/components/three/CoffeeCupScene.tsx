"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Environment, MeshDistortMaterial } from "@react-three/drei"
import { Suspense, useRef } from "react"
import * as THREE from "three"

function SteamParticle({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (!ref.current) return
    ref.current.position.y += 0.005
    const mat = ref.current.material as THREE.MeshStandardMaterial
    mat.opacity = Math.max(0, mat.opacity - 0.002)
    if (mat.opacity <= 0) {
      ref.current.position.set(...position)
      mat.opacity = 0.6
    }
  })

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshStandardMaterial color="#f5deb3" transparent opacity={0.6} />
    </mesh>
  )
}

function CoffeeCup() {
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <group>
        {/* Cup body */}
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.7, 0.5, 1.2, 32]} />
          <meshStandardMaterial color="#fdfbf7" roughness={0.1} metalness={0.05} />
        </mesh>
        {/* Coffee surface */}
        <mesh position={[0, 0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.68, 32]} />
          <MeshDistortMaterial color="#3d1f0d" distort={0.1} speed={1.5} roughness={0.8} />
        </mesh>
        {/* Saucer */}
        <mesh position={[0, -0.75, 0]}>
          <cylinderGeometry args={[1, 0.9, 0.12, 32]} />
          <meshStandardMaterial color="#fdfbf7" roughness={0.1} />
        </mesh>
        {/* Handle */}
        <mesh position={[0.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.22, 0.06, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#fdfbf7" roughness={0.1} />
        </mesh>
        {/* Steam particles */}
        {(
          [
            [-0.1, 0.8, 0],
            [0.1, 1.0, 0.05],
            [-0.05, 1.2, -0.05],
            [0.15, 0.9, -0.03],
          ] as [number, number, number][]
        ).map((p, i) => (
          <SteamParticle key={i} position={p} />
        ))}
      </group>
    </Float>
  )
}

export default function CoffeeCupScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 4], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 5, 3]} intensity={1.2} castShadow />
        <pointLight position={[-2, 2, 1]} color="#d4a574" intensity={1.5} />
        <Environment preset="apartment" />
        <CoffeeCup />
      </Suspense>
    </Canvas>
  )
}
