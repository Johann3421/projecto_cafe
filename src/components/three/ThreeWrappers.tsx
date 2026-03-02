"use client"

import dynamic from "next/dynamic"

const CoffeeCupScene = dynamic(() => import("@/components/three/CoffeeCupScene"), { ssr: false })
const BrewMethodScene = dynamic(() => import("@/components/three/BrewMethodScene"), { ssr: false })
const BeanOrbit = dynamic(() => import("@/components/three/BeanOrbit"), { ssr: false })

export function CoffeeCupHero() {
  return (
    <div className="h-[400px] lg:h-[500px] relative">
      <CoffeeCupScene />
    </div>
  )
}

export function BrewMethodsSection() {
  return (
    <div className="h-[400px]">
      <BrewMethodScene />
    </div>
  )
}

export function BeanOrbitBackground() {
  return (
    <div className="absolute inset-0 opacity-10">
      <BeanOrbit />
    </div>
  )
}
