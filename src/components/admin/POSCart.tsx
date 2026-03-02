"use client"

import { usePOSStore } from "@/store/pos"
import { formatPrice } from "@/lib/utils"
import { Trash2, Minus, Plus, Store, ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"

interface POSCartProps {
  onCharge?: () => void
  onSendToKitchen?: () => void
}

export default function POSCart({ onCharge, onSendToKitchen }: POSCartProps) {
  const {
    items,
    ticketNumber,
    orderType,
    discountType,
    discountValue,
    removeItem,
    updateQuantity,
    setOrderType,
    setDiscount,
  } = usePOSStore()
  const subtotal = usePOSStore((s) => s.subtotal())
  const discountAmount = usePOSStore((s) => s.discountAmount())
  const igv = usePOSStore((s) => s.igv())
  const total = usePOSStore((s) => s.total())

  return (
    <div className="flex flex-col h-full bg-stone-900 rounded-2xl border border-stone-800">
      {/* Header */}
      <div className="px-4 py-3 border-b border-stone-800 flex items-center justify-between">
        <div>
          <span className="text-stone-500 text-xs font-sans">Ticket #</span>
          <span className="text-white text-lg font-sans font-700 ml-1">
            {ticketNumber.toString().padStart(3, "0")}
          </span>
        </div>
        <span className="text-xs text-stone-500 font-sans">
          {new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {items.length === 0 ? (
          <div className="text-center py-12 text-stone-600">
            <ShoppingBag className="w-10 h-10 mx-auto mb-2" />
            <p className="text-sm font-sans">Ticket vacío</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex items-start gap-2 p-2 rounded-xl bg-stone-800/50 group">
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-sans font-500 truncate">{item.name}</p>
                {item.selectedModifiers.length > 0 && (
                  <p className="text-stone-500 text-xs font-sans truncate">
                    {item.selectedModifiers.map((m) => m.name).join(" · ")}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-7 h-7 rounded-lg bg-stone-700 text-white flex items-center justify-center hover:bg-stone-600"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-white text-sm font-sans font-600 w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-7 h-7 rounded-lg bg-stone-700 text-white flex items-center justify-center hover:bg-stone-600"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <span className="text-white text-sm font-sans font-600 w-16 text-right">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
                <button
                  onClick={() => removeItem(item.id)}
                  className="p-1 rounded text-stone-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-stone-800 p-4 space-y-3">
        {/* Discount */}
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            value={discountValue || ""}
            onChange={(e) => setDiscount(discountType, Number(e.target.value))}
            placeholder="Descuento"
            className="flex-1 h-9 rounded-lg bg-stone-800 border border-stone-700 px-3 text-white text-sm font-sans focus:outline-none focus:ring-1 focus:ring-espresso-500"
          />
          <select
            value={discountType}
            onChange={(e) => setDiscount(e.target.value as "percent" | "fixed", discountValue)}
            className="h-9 rounded-lg bg-stone-800 border border-stone-700 px-2 text-white text-sm font-sans focus:outline-none"
          >
            <option value="fixed">S/</option>
            <option value="percent">%</option>
          </select>
        </div>

        {/* Order Type */}
        <div className="flex gap-2">
          <button
            onClick={() => setOrderType("DINE_IN")}
            className={cn(
              "flex-1 h-12 rounded-xl font-sans font-600 text-sm flex items-center justify-center gap-2 transition-colors",
              orderType === "DINE_IN"
                ? "bg-espresso-500 text-white"
                : "bg-stone-800 text-stone-400 hover:bg-stone-700"
            )}
          >
            <Store className="w-4 h-4" /> Aquí
          </button>
          <button
            onClick={() => setOrderType("PICKUP")}
            className={cn(
              "flex-1 h-12 rounded-xl font-sans font-600 text-sm flex items-center justify-center gap-2 transition-colors",
              orderType === "PICKUP"
                ? "bg-espresso-500 text-white"
                : "bg-stone-800 text-stone-400 hover:bg-stone-700"
            )}
          >
            <ShoppingBag className="w-4 h-4" /> Llevar
          </button>
        </div>

        {/* Totals */}
        <div className="space-y-1 font-sans text-sm text-stone-400">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-emerald-400">
              <span>Descuento</span>
              <span>-{formatPrice(discountAmount)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>IGV (18%)</span>
            <span>{formatPrice(igv)}</span>
          </div>
          <div className="flex justify-between text-white text-lg font-700 pt-1 border-t border-stone-700">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={onSendToKitchen}
            disabled={items.length === 0}
            className="flex-1 h-14 rounded-2xl bg-blue-600 text-white font-sans font-600 text-base hover:bg-blue-700 active:scale-95 transition-all duration-75 disabled:opacity-40 disabled:pointer-events-none"
          >
            Enviar a Cocina
          </button>
          <button
            onClick={onCharge}
            disabled={items.length === 0}
            className="flex-[2] h-14 rounded-2xl bg-emerald-500 text-white font-sans font-600 text-lg hover:bg-emerald-600 active:scale-95 transition-all duration-75 disabled:opacity-40 disabled:pointer-events-none"
          >
            Cobrar {formatPrice(total)}
          </button>
        </div>
      </div>
    </div>
  )
}
