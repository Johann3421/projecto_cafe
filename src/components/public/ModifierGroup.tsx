"use client"

import { cn } from "@/lib/utils"
import { formatPrice } from "@/lib/utils"
import type { ModifierGroup as ModGroupType, Modifier } from "@/types"

interface ModifierGroupProps {
  group: ModGroupType
  selectedIds: string[]
  onChange: (groupId: string, modifierId: string, selected: boolean) => void
}

export default function ModifierGroup({ group, selectedIds, onChange }: ModifierGroupProps) {
  const handleSelect = (modifierId: string) => {
    if (group.multiSelect) {
      const isSelected = selectedIds.includes(modifierId)
      if (!isSelected && selectedIds.length >= group.maxSelect) return
      onChange(group.id, modifierId, !isSelected)
    } else {
      onChange(group.id, modifierId, true)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <h3 className="font-sans text-base font-600 text-bark">{group.name}</h3>
        {group.required ? (
          <span className="px-2 py-0.5 bg-espresso-100 text-espresso-700 text-[10px] font-600 font-sans uppercase tracking-wider rounded-full">
            Requerido
          </span>
        ) : (
          <span className="px-2 py-0.5 bg-cream-200 text-steam-600 text-[10px] font-600 font-sans uppercase tracking-wider rounded-full">
            Opcional
          </span>
        )}
        {group.multiSelect && (
          <span className="text-xs text-steam-600 font-sans">
            (máx. {group.maxSelect})
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {group.modifiers.map((mod) => {
          const isSelected = selectedIds.includes(mod.id)
          const isDisabled = !mod.available

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => !isDisabled && handleSelect(mod.id)}
              disabled={isDisabled}
              role={group.multiSelect ? "checkbox" : "radio"}
              aria-checked={isSelected}
              className={cn(
                "px-4 py-2 rounded-full border text-sm font-sans font-500 transition-all duration-100",
                "focus:outline-none focus:ring-2 focus:ring-espresso-300 focus:ring-offset-2",
                isSelected
                  ? "bg-espresso-500 border-espresso-500 text-white scale-105 ring-2 ring-espresso-500 ring-offset-2"
                  : "bg-cream-100 border-cream-300 text-bark hover:bg-cream-200",
                isDisabled && "opacity-40 line-through cursor-not-allowed"
              )}
            >
              {mod.name}
              {Number(mod.priceAdjustment) !== 0 && (
                <span className={cn("ml-1.5", isSelected ? "text-cream-200" : "text-steam-600")}>
                  {Number(mod.priceAdjustment) > 0 ? "+" : ""}
                  {formatPrice(Number(mod.priceAdjustment))}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
