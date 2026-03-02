"use client"

import { useCartStore } from "@/store/cart"
import Button from "@/components/ui/Button"
import Stepper from "@/components/ui/Stepper"
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { formatPrice } from "@/lib/utils"

export default function OrderPage() {
  const { items, removeItem, updateQuantity, subtotal, igv, total, clearCart } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <ShoppingBag className="w-16 h-16 text-bark-300 mx-auto" />
          <h1 className="text-h2-portal text-bark-900">Tu pedido está vacío</h1>
          <p className="text-bark-600 font-sans">Agrega productos desde nuestro menú para comenzar tu pedido.</p>
          <Link href="/menu">
            <Button>Ver Menú</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <Link href="/menu" className="inline-flex items-center gap-1 text-espresso-600 font-sans text-sm mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Seguir comprando
        </Link>

        <h1 className="text-h1-portal text-bark-900 mb-8">Tu Pedido</h1>

        <div className="space-y-4 mb-8">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 p-4 bg-white rounded-2xl shadow-warm">
              <div className="w-16 h-16 rounded-xl bg-cream-100 flex items-center justify-center text-2xl flex-shrink-0">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full rounded-xl object-cover" />
                ) : (
                  "☕"
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-sans font-600 text-bark-900 truncate">{item.name}</h3>
                {item.selectedModifiers.length > 0 && (
                  <p className="text-xs text-bark-500 font-sans truncate">
                    {item.selectedModifiers.map((m) => m.name).join(", ")}
                  </p>
                )}
                <p className="text-espresso-600 font-600 font-sans text-sm mt-1">{formatPrice(item.unitPrice)}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <button onClick={() => removeItem(item.id)} className="p-1 text-bark-400 hover:text-red-500 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
                <Stepper
                  value={item.quantity}
                  onChange={(v) => updateQuantity(item.id, v)}
                  min={1}
                  max={20}
                  size="sm"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-warm space-y-3 mb-6">
          <div className="flex justify-between text-bark-600 font-sans text-sm">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal())}</span>
          </div>
          <div className="flex justify-between text-bark-600 font-sans text-sm">
            <span>IGV (18%)</span>
            <span>{formatPrice(igv())}</span>
          </div>
          <hr className="border-cream-200" />
          <div className="flex justify-between text-bark-900 font-sans font-700 text-lg">
            <span>Total</span>
            <span>{formatPrice(total())}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="ghost" onClick={clearCart} className="text-red-500 hover:bg-red-50">
            Vaciar
          </Button>
          <Link href="/checkout" className="flex-1">
            <Button size="lg" className="w-full">
              Continuar <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
