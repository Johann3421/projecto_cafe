"use client"

import { useState, useEffect, useMemo } from "react"
import Badge from "@/components/ui/Badge"
import Button from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import type { BaristaTicket as BaristaTicketType, BaristaItem, ProductType } from "@/types"

interface BaristaTicketProps {
  ticket: BaristaTicketType
  onStartItem: (orderId: string, itemId: string) => void
  onCompleteItem: (orderId: string, itemId: string) => void
  onCompleteOrder: (orderId: string) => void
}

function getTypeIcon(type: ProductType) {
  switch (type) {
    case "HOT_DRINK": return "🔴"
    case "COLD_DRINK": return "🔵"
    case "FOOD": return "🟢"
    default: return "⚪"
  }
}

function getTypeColor(type: ProductType) {
  switch (type) {
    case "HOT_DRINK": return "border-l-orange-400"
    case "COLD_DRINK": return "border-l-sky-400"
    case "FOOD": return "border-l-emerald-400"
    default: return "border-l-stone-400"
  }
}

function getOrderStatus(items: BaristaItem[]) {
  if (items.every((i) => i.status === "READY" || i.status === "COMPLETED")) return "READY"
  if (items.some((i) => i.status === "PREPARING")) return "PREPARING"
  return "QUEUED"
}

export default function BaristaTicket({ ticket, onStartItem, onCompleteItem, onCompleteOrder }: BaristaTicketProps) {
  const [elapsed, setElapsed] = useState("")
  const [elapsedMin, setElapsedMin] = useState(0)

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const created = new Date(ticket.createdAt)
      const diffMs = now.getTime() - created.getTime()
      const mins = Math.floor(diffMs / 60000)
      const secs = Math.floor((diffMs % 60000) / 1000)
      setElapsed(`${mins}:${secs.toString().padStart(2, "0")}`)
      setElapsedMin(mins)
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [ticket.createdAt])

  const status = getOrderStatus(ticket.items)
  const allReady = ticket.items.every((i) => i.status === "READY")
  const primaryType = ticket.items[0]?.productType || "HOT_DRINK"

  return (
    <div
      className={cn(
        "rounded-xl border-l-4 bg-stone-800 p-4 space-y-3 animate-slide-in-from-top",
        getTypeColor(primaryType)
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-sans font-700 text-white">{ticket.code}</span>
          <span className="text-xs text-stone-500 font-sans">
            {ticket.type === "PICKUP" ? "📦 Recoger" : "🏠 Aquí"}
          </span>
        </div>
        <Badge
          variant={status === "READY" ? "ready" : status === "PREPARING" ? "preparing" : "queue"}
          dot={status === "PREPARING"}
        >
          {status === "READY" ? "Listo" : status === "PREPARING" ? "Preparando" : "En Cola"}
        </Badge>
      </div>

      {/* Timer */}
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "text-sm font-sans font-500",
            elapsedMin >= 6 ? "text-rose-400" : elapsedMin >= 3 ? "text-amber-400" : "text-stone-400"
          )}
        >
          Hace {elapsed} min
        </span>
      </div>

      {/* Items */}
      <div className="space-y-2">
        {ticket.items.map((item) => (
          <div key={item.itemId} className="flex items-start justify-between gap-2 py-1.5 border-t border-stone-700/50 first:border-0">
            <div className="flex-1">
              <div className="flex items-center gap-1.5">
                <span>{getTypeIcon(item.productType)}</span>
                <span className="text-white text-sm font-sans font-500">
                  {item.quantity}× {item.productName}
                </span>
              </div>
              {item.modifiers.length > 0 && (
                <p className="text-stone-500 text-xs font-sans ml-6">
                  + {item.modifiers.join(" · ")}
                </p>
              )}
              {item.notes && (
                <p className="text-stone-400 text-xs font-sans italic ml-6">
                  &quot;{item.notes}&quot;
                </p>
              )}
            </div>
            <div className="shrink-0">
              {item.status === "QUEUED" && (
                <button
                  onClick={() => onStartItem(ticket.orderId, item.itemId)}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-sans font-600 hover:bg-blue-700 active:scale-95 transition-all"
                >
                  Iniciar
                </button>
              )}
              {item.status === "PREPARING" && (
                <button
                  onClick={() => onCompleteItem(ticket.orderId, item.itemId)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-sans font-600 hover:bg-emerald-600 active:scale-95 transition-all"
                >
                  ✓ Listo
                </button>
              )}
              {item.status === "READY" && (
                <Badge variant="ready">✓</Badge>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Complete Order Button */}
      {allReady && (
        <button
          onClick={() => onCompleteOrder(ticket.orderId)}
          className="w-full h-12 rounded-xl bg-emerald-500 text-white font-sans font-700 text-sm hover:bg-emerald-600 active:scale-95 transition-all duration-75"
        >
          ✓ Pedido Completo — Entregar
        </button>
      )}
    </div>
  )
}
