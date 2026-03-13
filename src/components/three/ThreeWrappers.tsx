"use client"

import dynamic from "next/dynamic"

const CoffeeCupScene = dynamic(() => import("@/components/three/CoffeeCupScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
      <div className="w-16 h-16 rounded-full bg-espresso-500/20 animate-pulse" />
      <span className="text-cream-200/40 text-sm font-sans">Cargando escena 3D…</span>
    </div>
  ),
})

const BrewMethodScene = dynamic(() => import("@/components/three/BrewMethodScene"), {
  ssr: false,
  loading: () => (
    <div className="space-y-6">
      <div className="h-[350px] lg:h-[400px] rounded-2xl overflow-hidden animate-shimmer" />
      <div className="flex gap-2">
        {["V60", "Chemex", "Aeropress"].map((m) => (
          <div key={m} className="px-5 py-2.5 rounded-xl bg-bark-800/50 text-cream-200/40 text-sm font-sans">
            {m}
          </div>
        ))}
      </div>
      <div className="h-24 rounded-xl animate-shimmer" />
    </div>
  ),
})

const BeanOrbit = dynamic(() => import("@/components/three/BeanOrbit"), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
})

export function CoffeeCupHero() {
  return (
    <div className="h-[400px] lg:h-[500px] relative">
      <CoffeeCupScene />
    </div>
  )
}

export function BrewMethodsSection() {
  return <BrewMethodScene />
}

export function BeanOrbitBackground() {
  return (
    <div className="absolute inset-0 opacity-10">
      <BeanOrbit />
    </div>
  )
}
