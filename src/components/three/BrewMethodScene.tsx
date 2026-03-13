"use client"

import { useState } from "react"
import { Canvas } from "@react-three/fiber"
import { Float, Environment, OrbitControls } from "@react-three/drei"
import { Suspense } from "react"
import * as THREE from "three"
import { cn } from "@/lib/utils"

function V60() {
  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.5}>
      <group>
        {/* V60 cone */}
        <mesh position={[0, 0, 0]}>
          <coneGeometry args={[0.8, 1.2, 32, 1, true]} />
          <meshStandardMaterial color="#5a3e2b" roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
        {/* Base ring */}
        <mesh position={[0, -0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.4, 0.05, 8, 32]} />
          <meshStandardMaterial color="#3a2515" roughness={0.4} />
        </mesh>
        {/* Stand */}
        <mesh position={[0, -1, 0]}>
          <cylinderGeometry args={[0.5, 0.6, 0.3, 32]} />
          <meshStandardMaterial color="#d4a574" roughness={0.2} metalness={0.1} />
        </mesh>
      </group>
    </Float>
  )
}

function Chemex() {
  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.5}>
      <group>
        {/* Upper cone */}
        <mesh position={[0, 0.5, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.7, 1, 32, 1, true]} />
          <meshStandardMaterial color="#e8e0d4" roughness={0.1} transparent opacity={0.7} side={THREE.DoubleSide} />
        </mesh>
        {/* Lower body */}
        <mesh position={[0, -0.5, 0]}>
          <sphereGeometry args={[0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#e8e0d4" roughness={0.1} transparent opacity={0.7} />
        </mesh>
        {/* Neck collar */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.3, 16]} />
          <meshStandardMaterial color="#8B4513" roughness={0.6} />
        </mesh>
      </group>
    </Float>
  )
}

function Aeropress() {
  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.5}>
      <group>
        {/* Outer cylinder */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 1.6, 32]} />
          <meshStandardMaterial color="#4a4a4a" roughness={0.3} transparent opacity={0.6} />
        </mesh>
        {/* Inner plunger */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.8, 32]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.4} />
        </mesh>
        {/* Plunger handle */}
        <mesh position={[0, 1.0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.3} />
        </mesh>
        {/* Filter cap */}
        <mesh position={[0, -0.85, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.08, 32]} />
          <meshStandardMaterial color="#333" roughness={0.5} />
        </mesh>
      </group>
    </Float>
  )
}

export const methods = [
  {
    id: "v60",
    name: "V60",
    time: "3-4 min",
    notes: "Limpio, brillante, con notas florales y cítricas destacadas",
    description: "El método V60 produce una taza limpia y aromática que resalta las notas más delicadas del café de origen.",
  },
  {
    id: "chemex",
    name: "Chemex",
    time: "4-5 min",
    notes: "Suave, dulce, con cuerpo sedoso y notas a chocolate",
    description: "La Chemex con su filtro grueso entrega un café sin aceites, extremadamente limpio y dulce.",
  },
  {
    id: "aeropress",
    name: "Aeropress",
    time: "1-2 min",
    notes: "Concentrado, intenso, con acidez balanceada",
    description: "Versátil y rápido, el Aeropress ofrece una extracción intensa similar al espresso pero más suave.",
  },
]

interface BrewMethodSceneProps {
  activeMethod?: string
  onMethodChange?: (id: string) => void
}

export default function BrewMethodScene({ activeMethod: controlledMethod, onMethodChange }: BrewMethodSceneProps) {
  const [internalMethod, setInternalMethod] = useState("v60")
  const activeMethod = controlledMethod ?? internalMethod
  const setActiveMethod = onMethodChange ?? setInternalMethod
  const method = methods.find((m) => m.id === activeMethod)!

  return (
    <div className="space-y-6">
      {/* 3D Canvas */}
      <div className="h-[350px] lg:h-[400px] rounded-2xl overflow-hidden bg-bark-800/50 border border-bark-700/30">
        <Canvas camera={{ position: [0, 0, 3.5], fov: 40 }} gl={{ antialias: true, alpha: true }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[3, 5, 3]} intensity={1} />
            <pointLight position={[-2, 2, 1]} color="#d4a574" intensity={1} />
            <Environment preset="apartment" />
            {activeMethod === "v60" && <V60 />}
            {activeMethod === "chemex" && <Chemex />}
            {activeMethod === "aeropress" && <Aeropress />}
            <OrbitControls enableZoom={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 1.5} />
          </Suspense>
        </Canvas>
      </div>

      {/* Method Selector */}
      <div className="flex gap-2">
        {methods.map((m) => (
          <button
            key={m.id}
            onClick={() => setActiveMethod(m.id)}
            className={cn(
              "px-5 py-2.5 rounded-xl font-sans font-semibold text-sm transition-all duration-200",
              activeMethod === m.id
                ? "bg-espresso-500 text-cream-50 shadow-warm"
                : "bg-bark-800/50 text-cream-200/70 hover:bg-bark-700/50 hover:text-cream-100"
            )}
          >
            {m.name}
          </button>
        ))}
      </div>

      {/* Method Info */}
      <div className="space-y-3">
        <h3 className="font-serif text-2xl font-bold text-cream-50">{method.name}</h3>
        <p className="font-sans text-base font-light text-cream-200/70 leading-relaxed">
          {method.description}
        </p>
        <div className="flex gap-4 text-sm font-sans">
          <div className="px-3 py-2 rounded-xl bg-bark-800/50 border border-bark-700/30">
            <span className="text-cream-200/60">Tiempo: </span>
            <span className="font-semibold text-cream-100">{method.time}</span>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-sage-700/20 border border-sage-500/20">
          <p className="text-label-caption !text-sage-300 mb-1">Notas de sabor</p>
          <p className="font-sans text-sm font-medium text-cream-100">{method.notes}</p>
        </div>
      </div>
    </div>
  )
}
