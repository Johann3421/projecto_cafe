"use client"

import { Coffee } from "lucide-react"
import { cn } from "@/lib/utils"

interface StampGridProps {
  stamps: number
  threshold?: number
}

export default function StampGrid({ stamps, threshold = 10 }: StampGridProps) {
  const currentCycle = stamps % threshold
  const completed = Math.floor(stamps / threshold)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-sans text-base font-600 text-bark">Tarjeta de Sellos</h3>
        {completed > 0 && (
          <span className="text-sm font-sans text-sage-500 font-600">
            🎉 {completed} bebida{completed > 1 ? "s" : ""} gratis ganada{completed > 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* Stamps Grid */}
      <div className="grid grid-cols-5 gap-3">
        {Array.from({ length: threshold }).map((_, i) => {
          const isFilled = i < currentCycle
          const isNext = i === currentCycle

          return (
            <div
              key={i}
              className={cn(
                "aspect-square rounded-xl flex items-center justify-center border-2 transition-all duration-300",
                isFilled
                  ? "bg-espresso-500 border-espresso-500 text-cream-50 scale-100"
                  : isNext
                  ? "border-espresso-300 border-dashed bg-cream-50 text-espresso-300"
                  : "border-cream-300 bg-cream-50 text-cream-300"
              )}
            >
              <Coffee
                className={cn(
                  "w-6 h-6",
                  isFilled ? "text-cream-50" : isNext ? "text-espresso-300" : "text-cream-300"
                )}
              />
            </div>
          )
        })}
      </div>

      {/* Progress bar */}
      <div className="relative h-2 rounded-full bg-cream-200 overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-espresso-500 to-espresso-300 transition-all duration-700 ease-out"
          style={{ width: `${(currentCycle / threshold) * 100}%` }}
        />
      </div>

      <p className="text-center font-sans text-sm text-steam-600">
        {currentCycle === 0
          ? "¡Empecemos! Compra un café para empezar a sellar."
          : currentCycle === threshold - 1
          ? "¡Solo 1 sello más para tu bebida gratis! 🎉"
          : `${threshold - currentCycle} sellos más para tu bebida gratis`}
      </p>

      {currentCycle === 0 && stamps > 0 && (
        <div className="text-center py-3 px-4 bg-emerald-50 text-emerald-700 rounded-xl font-sans text-sm font-600 animate-fade-up">
          🎉 ¡Bebida gratis desbloqueada! Canjeala en tu próximo pedido.
        </div>
      )}
    </div>
  )
}
