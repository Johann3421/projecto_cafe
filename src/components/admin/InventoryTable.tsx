"use client"

import { Package, AlertTriangle, Plus, Pencil } from "lucide-react"
import { cn, formatPrice } from "@/lib/utils"
import type { InventoryItemType } from "@/types"

interface InventoryTableProps {
  items: InventoryItemType[]
  onRestock?: (item: InventoryItemType) => void
  onEdit?: (item: InventoryItemType) => void
}

export default function InventoryTable({ items, onRestock, onEdit }: InventoryTableProps) {
  const getStockLevel = (stock: number, minStock: number) => {
    const ratio = stock / (minStock * 3)
    if (stock <= minStock) return "critical"
    if (ratio < 0.5) return "low"
    return "ok"
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-left text-xs text-stone-500 font-sans font-600 uppercase tracking-wider border-b border-stone-800">
            <th className="py-3 px-4">Insumo</th>
            <th className="py-3 px-4">Categoría</th>
            <th className="py-3 px-4">Stock</th>
            <th className="py-3 px-4">Nivel</th>
            <th className="py-3 px-4">Costo/Unidad</th>
            <th className="py-3 px-4 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const level = getStockLevel(Number(item.currentStock), Number(item.minStock))
            const stockPercent = Math.min(100, (Number(item.currentStock) / (Number(item.minStock) * 3)) * 100)

            return (
              <tr
                key={item.id}
                className={cn(
                  "border-b border-stone-800/50 hover:bg-stone-800/30 transition-colors",
                  level === "critical" && "bg-rose-950/30"
                )}
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    {level === "critical" && (
                      <AlertTriangle className="w-4 h-4 text-red-400 animate-pulse" />
                    )}
                    <span className="text-white text-sm font-sans font-500">{item.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-stone-400 text-xs font-sans">{item.category}</span>
                </td>
                <td className="py-3 px-4">
                  <span className={cn(
                    "text-sm font-sans font-600",
                    level === "critical" ? "text-red-400" : level === "low" ? "text-amber-400" : "text-white"
                  )}>
                    {Number(item.currentStock).toFixed(1)} {item.unit}
                  </span>
                  <span className="text-stone-600 text-xs block">
                    mín: {Number(item.minStock).toFixed(1)} {item.unit}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="w-24 h-2 rounded-full bg-stone-700 overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        level === "critical" ? "bg-red-500" : level === "low" ? "bg-amber-500" : "bg-emerald-500"
                      )}
                      style={{ width: `${stockPercent}%` }}
                    />
                  </div>
                </td>
                <td className="py-3 px-4 text-stone-300 text-sm font-sans">
                  {formatPrice(Number(item.costPerUnit))}/{item.unit}
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onRestock?.(item)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-sans font-600 hover:bg-emerald-500/30 transition-colors"
                    >
                      <Plus className="w-3 h-3 inline mr-1" />
                      Reponer
                    </button>
                    <button
                      onClick={() => onEdit?.(item)}
                      className="p-1.5 rounded-lg bg-stone-800 text-stone-400 hover:bg-stone-700 transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
