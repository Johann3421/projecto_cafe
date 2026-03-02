"use client"

import { formatPrice } from "@/lib/utils"
import type { LoyaltyPointsType } from "@/types"
import { POINTS_VALUE } from "@/lib/loyalty"

interface LoyaltyCardProps {
  loyalty: LoyaltyPointsType
  userName: string
}

export default function LoyaltyCard({ loyalty, userName }: LoyaltyCardProps) {
  const discountValue = loyalty.points * 0.01

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-espresso-700 to-espresso-900 p-6 text-cream-50 shadow-cup">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-espresso-500/20 rounded-full -translate-y-8 translate-x-8" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-espresso-300/10 rounded-full translate-y-6 -translate-x-6" />

      <div className="relative z-10">
        <p className="text-label-caption !text-espresso-300">Programa de Fidelidad</p>
        <p className="font-serif text-xl italic text-cream-100 mt-1">{userName}</p>

        <div className="mt-6">
          <p className="text-5xl font-sans font-700">{loyalty.points}</p>
          <p className="text-sm text-cream-200 font-sans font-300 mt-1">
            puntos acumulados
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-espresso-500/30">
          <p className="font-sans text-sm text-cream-200">
            = <span className="font-600 text-cream-50">{formatPrice(discountValue)}</span> en descuentos disponibles
          </p>
        </div>
      </div>
    </div>
  )
}
