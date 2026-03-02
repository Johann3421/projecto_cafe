"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Environment } from "@react-three/drei"
import { Suspense } from "react"
import * as THREE from "three"

function Bean({ position, speed, offset }: { position: [number, number, number]; speed: number; offset: number }) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime() * speed + offset
    ref.current.position.x = Math.cos(t) * position[0]
    ref.current.position.z = Math.sin(t) * position[0]
    ref.current.position.y = position[1] + Math.sin(t * 2) * 0.1
    ref.current.rotation.y = t
    ref.current.rotation.x = Math.sin(t * 0.5) * 0.3
  })

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.15, 16, 8]} />
      <meshStandardMaterial color="#3d1f0d" roughness={0.6} />
    </mesh>
  )
}

function BeanGroup() {
  const beans = [
    { position: [1.5, 0, 0] as [number, number, number], speed: 0.3, offset: 0 },
    { position: [1.8, 0.2, 0] as [number, number, number], speed: 0.25, offset: 1 },
    { position: [1.2, -0.1, 0] as [number, number, number], speed: 0.35, offset: 2 },
    { position: [2.0, 0.1, 0] as [number, number, number], speed: 0.2, offset: 3 },
    { position: [1.6, -0.2, 0] as [number, number, number], speed: 0.28, offset: 4 },
    { position: [1.3, 0.15, 0] as [number, number, number], speed: 0.32, offset: 5 },
  ]

  return (
    <group>
      {/* Center glow */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#d4a574" emissive="#d4a574" emissiveIntensity={0.3} transparent opacity={0.3} />
      </mesh>
      {beans.map((bean, i) => (
        <Bean key={i} {...bean} />
      ))}
    </group>
  )
}

export default function BeanOrbit() {
  return (
    <Canvas camera={{ position: [0, 1, 5], fov: 35 }} gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 3]} intensity={1} />
        <pointLight position={[-2, 2, 1]} color="#d4a574" intensity={1} />
        <Environment preset="apartment" />
        <BeanGroup />
      </Suspense>
    </Canvas>
  )
}
